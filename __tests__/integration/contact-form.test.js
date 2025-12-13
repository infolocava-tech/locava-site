import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useRouter } from 'next/navigation'
import ContactForm from '../../components/ContactForm'
import { setupFetchMock, createMockFetchResponse, fixtures } from '../utils/test-utils'

jest.mock('next/navigation')

describe('Contact Form Integration', () => {
    let mockRouter

    beforeEach(() => {
        mockRouter = {
            push: jest.fn(),
            replace: jest.fn(),
            prefetch: jest.fn(),
            back: jest.fn(),
        }
        useRouter.mockReturnValue(mockRouter)
        jest.clearAllMocks()
    })

    describe('End-to-End Form Submission', () => {
        it('should complete full submission flow successfully', async () => {
            const user = userEvent.setup()

            // Mock successful API response
            setupFetchMock(createMockFetchResponse(fixtures.apiSuccessResponse))

            render(<ContactForm />)

            // 1. User fills out the form
            await user.type(screen.getByPlaceholderText("Jane Smith"), 'Jane Smith')
            await user.type(screen.getByLabelText(/email/i), 'jane@example.com')
            await user.type(screen.getByLabelText(/phone/i), '(236) 555-1234')
            await user.type(screen.getByLabelText(/company/i), 'Smith Enterprises')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '4000-plus')
            await user.type(screen.getByLabelText(/project details/i), 'Need a complete website redesign with e-commerce features')

            // 2. User submits the form
            const submitButton = screen.getByRole('button', { name: /get free quote/i })
            await user.click(submitButton)

            // 3. Form shows loading state
            await waitFor(() => {
                expect(screen.getByText(/sending\.\.\./i)).toBeInTheDocument()
            })

            // 4. API is called with correct data
            expect(global.fetch).toHaveBeenCalledWith(
                '/api/contact',
                expect.objectContaining({
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: expect.stringContaining('jane@example.com'),
                })
            )

            // 5. Success message is displayed
            await waitFor(() => {
                expect(screen.getByText(/thank you for reaching out/i)).toBeInTheDocument()
                expect(screen.getByText(/your message has been sent successfully/i)).toBeInTheDocument()
            })

            // 6. Form is hidden
            expect(screen.queryByLabelText(/name/i)).not.toBeInTheDocument()

            // 7. User can send another message
            const sendAnotherButton = screen.getByRole('button', { name: /send another message/i })
            expect(sendAnotherButton).toBeInTheDocument()

            await user.click(sendAnotherButton)

            // 8. Form is shown again
            expect(screen.getByPlaceholderText("Jane Smith")).toBeInTheDocument()
        })

        it('should handle API error and allow retry', async () => {
            const user = userEvent.setup()

            // Mock failed API response
            setupFetchMock(createMockFetchResponse(fixtures.apiErrorResponse, false, 500))

            render(<ContactForm />)

            // Fill and submit form
            await user.type(screen.getByPlaceholderText("Jane Smith"), 'John Doe')
            await user.type(screen.getByLabelText(/email/i), 'john@example.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Quick test')

            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            // Error message shown
            await waitFor(() => {
                expect(screen.getByText(/oops! something went wrong/i)).toBeInTheDocument()
            })

            // Try again button available
            const tryAgainButton = screen.getByRole('button', { name: /try again/i })
            expect(tryAgainButton).toBeInTheDocument()

            // Setup successful response for retry
            setupFetchMock(createMockFetchResponse(fixtures.apiSuccessResponse))

            // Click try again
            await user.click(tryAgainButton)

            // Form shown again
            expect(screen.getByPlaceholderText("Jane Smith")).toBeInTheDocument()

            // Refill and resubmit
            await user.type(screen.getByPlaceholderText("Jane Smith"), 'John Doe')
            await user.type(screen.getByLabelText(/email/i), 'john@example.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Quick test')
            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            // Success this time
            await waitFor(() => {
                expect(screen.getByText(/thank you for reaching out/i)).toBeInTheDocument()
            })
        })

        it('should validate required fields before submission', async () => {
            const user = userEvent.setup()

            render(<ContactForm />)

            // Try to submit without filling required fields
            const submitButton = screen.getByRole('button', { name: /get free quote/i })
            await user.click(submitButton)

            // HTML5 validation should prevent submission
            // (exact behavior depends on implementation)
            // API should not be called
            expect(global.fetch).not.toHaveBeenCalled()
        })

        it('should preserve form data during submission', async () => {
            const user = userEvent.setup()

            // Delayed response to test loading state
            global.fetch = jest.fn(() =>
                new Promise(resolve =>
                    setTimeout(() => resolve(createMockFetchResponse(fixtures.apiSuccessResponse)), 500)
                )
            )

            render(<ContactForm />)

            const testData = {
                name: 'Test User',
                email: 'test@example.com',
                phone: '(236) 555-0000',
                company: 'Test Co',
                message: 'Test message',
            }

            await user.type(screen.getByPlaceholderText("Jane Smith"), testData.name)
            await user.type(screen.getByLabelText(/email/i), testData.email)
            await user.type(screen.getByLabelText(/phone/i), testData.phone)
            await user.type(screen.getByLabelText(/company/i), testData.company)
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), testData.message)

            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            // During loading, verify data was sent correctly
            await waitFor(() => {
                expect(global.fetch).toHaveBeenCalled()
            })

            const fetchCall = global.fetch.mock.calls[0]
            const sentData = JSON.parse(fetchCall[1].body)

            expect(sentData.name).toBe(testData.name)
            expect(sentData.email).toBe(testData.email)
            expect(sentData.phone).toBe(testData.phone)
            expect(sentData.company).toBe(testData.company)
            expect(sentData.message).toBe(testData.message)
        })
    })

    describe('User Experience Flow', () => {
        it('should provide clear feedback at each step', async () => {
            const user = userEvent.setup()

            setupFetchMock(createMockFetchResponse(fixtures.apiSuccessResponse))

            render(<ContactForm />)

            // Step 1: Form is visible and ready
            expect(screen.getByRole('button', { name: /get free quote/i })).not.toBeDisabled()

            // Step 2: Fill form
            await user.type(screen.getByPlaceholderText("Jane Smith"), 'User')
            await user.type(screen.getByLabelText(/email/i), 'user@test.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '1500-2500')
            await user.type(screen.getByLabelText(/project details/i), 'Test')

            // Step 3: Submit
            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            // Step 4: Loading state with disabled button
            await waitFor(() => {
                const loadingText = screen.getByText(/sending\.\.\./i)
                const loadingButton = loadingText.closest('button')
                expect(loadingButton).toBeDisabled()
            })

            // Step 5: Success confirmation
            await waitFor(() => {
                expect(screen.getByText(/thank you for reaching out/i)).toBeInTheDocument()
                expect(screen.getByText(/one business day/i)).toBeInTheDocument()
            })
        })

        it('should handle slow network gracefully', async () => {
            jest.setTimeout(10000)
            const user = userEvent.setup()

            // Very slow response (2 seconds)
            global.fetch = jest.fn(() =>
                new Promise(resolve =>
                    setTimeout(() => resolve(createMockFetchResponse(fixtures.apiSuccessResponse)), 2000)
                )
            )

            render(<ContactForm />)

            await user.type(screen.getByPlaceholderText("Jane Smith"), 'User')
            await user.type(screen.getByLabelText(/email/i), 'user@test.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')

            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            // Should keep showing loading state
            expect(screen.getByText(/sending\.\.\./i)).toBeInTheDocument()

            // Eventually succeeds
            await waitFor(
                () => {
                    expect(screen.getByText(/thank you for reaching out/i)).toBeInTheDocument()
                },
                { timeout: 3000 }
            )
        })
    })

    describe('Error Recovery', () => {
        it('should allow multiple retry attempts', async () => {
            const user = userEvent.setup()

            render(<ContactForm />)

            // First attempt - fail
            setupFetchMock(createMockFetchResponse(fixtures.apiErrorResponse, false, 500))

            await user.type(screen.getByPlaceholderText("Jane Smith"), 'User')
            await user.type(screen.getByLabelText(/email/i), 'user@test.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')
            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            await waitFor(() => {
                expect(screen.getByText(/oops! something went wrong/i)).toBeInTheDocument()
            })

            // Second attempt - fail again
            await user.click(screen.getByRole('button', { name: /try again/i }))
            await user.type(screen.getByPlaceholderText("Jane Smith"), 'User')
            await user.type(screen.getByLabelText(/email/i), 'user@test.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')
            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            await waitFor(() => {
                expect(screen.getByText(/oops! something went wrong/i)).toBeInTheDocument()
            })

            // Third attempt - success
            setupFetchMock(createMockFetchResponse(fixtures.apiSuccessResponse))

            await user.click(screen.getByRole('button', { name: /try again/i }))
            await user.type(screen.getByPlaceholderText("Jane Smith"), 'User')
            await user.type(screen.getByLabelText(/email/i), 'user@test.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')
            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            await waitFor(() => {
                expect(screen.getByText(/thank you for reaching out/i)).toBeInTheDocument()
            })
        })

        it('should provide phone number for manual contact on error', async () => {
            const user = userEvent.setup()

            setupFetchMock(createMockFetchResponse(fixtures.apiErrorResponse, false, 500))

            render(<ContactForm />)

            await user.type(screen.getByPlaceholderText("Jane Smith"), 'User')
            await user.type(screen.getByLabelText(/email/i), 'user@test.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')
            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            await waitFor(() => {
                const phoneLink = screen.getByText("(236) 995-0243")
                expect(phoneLink).toBeInTheDocument()
                expect(phoneLink).toHaveAttribute('href', 'tel:+12369950243')
            })
        })
    })
})
