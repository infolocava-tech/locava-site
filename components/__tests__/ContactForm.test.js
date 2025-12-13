import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from '../ContactForm'
import { setupFetchMock, createMockFetchResponse, fixtures } from '../../__tests__/utils/test-utils'

describe('ContactForm Component', () => {
    beforeEach(() => {
        jest.clearAllMocks()
    })

    describe('Form Rendering', () => {
        it('should render all form fields', () => {
            render(<ContactForm />)

            expect(screen.getByLabelText('Name')).toBeInTheDocument()
            expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
            expect(screen.getByLabelText(/phone/i)).toBeInTheDocument()
            expect(screen.getByLabelText(/company/i)).toBeInTheDocument()
            expect(screen.getByLabelText(/budget range/i)).toBeInTheDocument()
            expect(screen.getByLabelText(/project details/i)).toBeInTheDocument()
        })

        it('should render submit button with correct initial text', () => {
            render(<ContactForm />)

            const submitButton = screen.getByRole('button', { name: /get free quote/i })
            expect(submitButton).toBeInTheDocument()
            expect(submitButton).not.toBeDisabled()
        })

        it('should have correct placeholders', () => {
            render(<ContactForm />)

            expect(screen.getByPlaceholderText('Jane Smith')).toBeInTheDocument()
            expect(screen.getByPlaceholderText('you@company.ca')).toBeInTheDocument()
            expect(screen.getByPlaceholderText('+1 (236) 555-1234')).toBeInTheDocument()
            expect(screen.getByPlaceholderText('Company Name')).toBeInTheDocument()
        })

        it('should render privacy disclaimer', () => {
            render(<ContactForm />)

            expect(screen.getByText(/by submitting this form you agree to our privacy policy/i)).toBeInTheDocument()
        })

        it('should mark required fields with required attribute', () => {
            render(<ContactForm />)

            expect(screen.getByLabelText('Name')).toBeRequired()
            expect(screen.getByLabelText(/email/i)).toBeRequired()
            expect(screen.getByLabelText(/budget range/i)).toBeRequired()
            expect(screen.getByLabelText(/project details/i)).toBeRequired()
        })
    })

    describe('Form Submission', () => {
        it('should submit form with valid data and show success message', async () => {
            const user = userEvent.setup()

            setupFetchMock(createMockFetchResponse(fixtures.apiSuccessResponse))

            render(<ContactForm />)

            // Fill in required fields
            await user.type(screen.getByLabelText('Name'), 'John Doe')
            await user.type(screen.getByLabelText(/email/i), 'john@example.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'I need a website')

            // Submit form
            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            // Wait for success message
            await waitFor(() => {
                expect(screen.getByText(/thank you for reaching out/i)).toBeInTheDocument()
            })

            // Verify form is hidden
            expect(screen.queryByLabelText(/name/i)).not.toBeInTheDocument()

            // Verify fetch was called correctly
            expect(global.fetch).toHaveBeenCalledWith('/api/contact', expect.objectContaining({
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
            }))
        })

        it('should show loading state while submitting', async () => {
            const user = userEvent.setup()

            // Create a delayed response
            global.fetch = jest.fn(() =>
                new Promise(resolve =>
                    setTimeout(() => resolve(createMockFetchResponse(fixtures.apiSuccessResponse)), 1000)
                )
            )

            render(<ContactForm />)

            await user.type(screen.getByPlaceholderText("Jane Smith"), 'John Doe')
            await user.type(screen.getByLabelText(/email/i), 'john@example.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test message')

            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            // Check loading state
            await waitFor(() => {
                expect(screen.getByText(/sending\.\.\./i)).toBeInTheDocument()
            })

            // Button should be disabled during submission
            const sendingButton = screen.getByText(/sending\.\.\./i).closest('button')
            expect(sendingButton).toBeDisabled()
        })

        it('should submit form with all fields filled', async () => {
            const user = userEvent.setup()

            setupFetchMock(createMockFetchResponse(fixtures.apiSuccessResponse))

            render(<ContactForm />)

            await user.type(screen.getByPlaceholderText("Jane Smith"), fixtures.validContactForm.name)
            await user.type(screen.getByLabelText(/email/i), fixtures.validContactForm.email)
            await user.type(screen.getByLabelText(/phone/i), fixtures.validContactForm.phone)
            await user.type(screen.getByLabelText(/company/i), fixtures.validContactForm.company)
            await user.selectOptions(screen.getByLabelText(/budget range/i), fixtures.validContactForm.budget)
            await user.type(screen.getByLabelText(/project details/i), fixtures.validContactForm.message)

            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            await waitFor(() => {
                expect(screen.getByText(/thank you for reaching out/i)).toBeInTheDocument()
            })

            // Verify all data was sent
            const fetchCall = global.fetch.mock.calls[0]
            const sentData = JSON.parse(fetchCall[1].body)

            expect(sentData.name).toBe(fixtures.validContactForm.name)
            expect(sentData.email).toBe(fixtures.validContactForm.email)
            expect(sentData.phone).toBe(fixtures.validContactForm.phone)
            expect(sentData.company).toBe(fixtures.validContactForm.company)
            expect(sentData.budget).toBe(fixtures.validContactForm.budget)
            expect(sentData.message).toBe(fixtures.validContactForm.message)
        })
    })

    describe('Success State', () => {
        it('should display success message with correct content', async () => {
            const user = userEvent.setup()

            setupFetchMock(createMockFetchResponse(fixtures.apiSuccessResponse))

            render(<ContactForm />)

            await user.type(screen.getByPlaceholderText("Jane Smith"), 'John Doe')
            await user.type(screen.getByLabelText(/email/i), 'john@example.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')

            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            await waitFor(() => {
                expect(screen.getByText(/thank you for reaching out/i)).toBeInTheDocument()
                expect(screen.getByText(/your message has been sent successfully/i)).toBeInTheDocument()
                expect(screen.getByText(/we'll get back to you within one business day/i)).toBeInTheDocument()
            })
        })

        it('should show "Send Another Message" button in success state', async () => {
            const user = userEvent.setup()

            setupFetchMock(createMockFetchResponse(fixtures.apiSuccessResponse))

            render(<ContactForm />)

            await user.type(screen.getByPlaceholderText("Jane Smith"), 'John Doe')
            await user.type(screen.getByLabelText(/email/i), 'john@example.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')

            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            await waitFor(() => {
                expect(screen.getByRole('button', { name: /send another message/i })).toBeInTheDocument()
            })
        })
    })

    describe('Error Handling', () => {
        it('should show error message when API returns error', async () => {
            const user = userEvent.setup()

            setupFetchMock(createMockFetchResponse(fixtures.apiErrorResponse, false, 500))

            render(<ContactForm />)

            await user.type(screen.getByPlaceholderText("Jane Smith"), 'John Doe')
            await user.type(screen.getByLabelText(/email/i), 'john@example.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')

            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            await waitFor(() => {
                expect(screen.getByText(/oops! something went wrong/i)).toBeInTheDocument()
            })
        })

        it('should display phone number in error state', async () => {
            const user = userEvent.setup()

            setupFetchMock(createMockFetchResponse(fixtures.apiErrorResponse, false, 500))

            render(<ContactForm />)

            await user.type(screen.getByPlaceholderText("Jane Smith"), 'John Doe')
            await user.type(screen.getByLabelText(/email/i), 'john@example.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')

            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            await waitFor(() => {
                const phoneLink = screen.getByText('(236) 995-0243')
                expect(phoneLink).toBeInTheDocument()
                expect(phoneLink).toHaveAttribute('href', 'tel:+12369950243')
            })
        })

        it('should show "Try Again" button in error state', async () => {
            const user = userEvent.setup()

            setupFetchMock(createMockFetchResponse(fixtures.apiErrorResponse, false, 500))

            render(<ContactForm />)

            await user.type(screen.getByPlaceholderText("Jane Smith"), 'John Doe')
            await user.type(screen.getByLabelText(/email/i), 'john@example.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')

            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            await waitFor(() => {
                expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument()
            })
        })

        it('should handle network errors', async () => {
            const user = userEvent.setup()

            global.fetch = jest.fn(() => Promise.reject(new Error('Network error')))

            render(<ContactForm />)

            await user.type(screen.getByPlaceholderText("Jane Smith"), 'John Doe')
            await user.type(screen.getByLabelText(/email/i), 'john@example.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')

            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            await waitFor(() => {
                expect(screen.getByText(/oops! something went wrong/i)).toBeInTheDocument()
            })
        })
    })

    describe('Form Reset', () => {
        it('should reset to form when "Send Another Message" is clicked', async () => {
            const user = userEvent.setup()

            setupFetchMock(createMockFetchResponse(fixtures.apiSuccessResponse))

            render(<ContactForm />)

            // Submit form
            await user.type(screen.getByPlaceholderText("Jane Smith"), 'John Doe')
            await user.type(screen.getByLabelText(/email/i), 'john@example.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')
            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            // Wait for success
            await waitFor(() => {
                expect(screen.getByText(/thank you for reaching out/i)).toBeInTheDocument()
            })

            // Click reset
            await user.click(screen.getByRole('button', { name: /send another message/i }))

            // Form should be visible again
            expect(screen.getByPlaceholderText("Jane Smith")).toBeInTheDocument()
            expect(screen.queryByText(/thank you for reaching out/i)).not.toBeInTheDocument()
        })

        it('should reset to form when "Try Again" is clicked', async () => {
            const user = userEvent.setup()

            setupFetchMock(createMockFetchResponse(fixtures.apiErrorResponse, false, 500))

            render(<ContactForm />)

            // Submit form
            await user.type(screen.getByPlaceholderText("Jane Smith"), 'John Doe')
            await user.type(screen.getByLabelText(/email/i), 'john@example.com')
            await user.selectOptions(screen.getByLabelText(/budget range/i), '2500-4000')
            await user.type(screen.getByLabelText(/project details/i), 'Test')
            await user.click(screen.getByRole('button', { name: /get free quote/i }))

            // Wait for error
            await waitFor(() => {
                expect(screen.getByText(/oops! something went wrong/i)).toBeInTheDocument()
            })

            // Click try again
            await user.click(screen.getByRole('button', { name: /try again/i }))

            // Form should be visible again
            expect(screen.getByPlaceholderText("Jane Smith")).toBeInTheDocument()
            expect(screen.queryByText(/oops! something went wrong/i)).not.toBeInTheDocument()
        })
    })
})
