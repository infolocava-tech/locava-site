/**
 * @jest-environment node
 */

// Mock Resend BEFORE importing the route
jest.mock('resend')

import { POST } from './route'
import { Resend } from 'resend'

describe('/api/contact POST endpoint', () => {
    let mockResendInstance
    let originalEnv

    beforeEach(() => {
        // Save original env
        originalEnv = { ...process.env }

        // Setup mock Resend instance
        mockResendInstance = {
            emails: {
                send: jest.fn(),
            },
        }

        // Mock the Resend constructor
        Resend.mockImplementation(() => mockResendInstance)

        // Set default env vars BEFORE requiring the route
        process.env.RESEND_API_KEY = 'test-api-key'
        process.env.EMAIL_TO = 'test@locava.com'
        process.env.EMAIL_FROM = 'noreply@test.com'
    })

    afterEach(() => {
        // Restore original env
        process.env = originalEnv
        jest.clearAllMocks()
    })

    describe('Valid Submissions', () => {
        it('should send email with all form fields', async () => {
            // Mock successful email send
            mockResendInstance.emails.send.mockResolvedValue({
                data: { id: 'email-123' },
                error: null,
            })

            const formData = {
                name: 'John Doe',
                email: 'john@example.com',
                phone: '(236) 555-1234',
                company: 'Test Company',
                budget: '2500-4000',
                message: 'I need a website',
            }

            const request = {
                json: jest.fn().mockResolvedValue(formData),
            }

            const response = await POST(request)
            const responseData = await response.json()

            expect(response.status).toBe(200)
            expect(responseData.success).toBe(true)
            expect(responseData.data.id).toBe('email-123')

            expect(mockResendInstance.emails.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    from: 'noreply@test.com',
                    to: 'test@locava.com',
                    subject: 'New Contact Form Submission from John Doe',
                    replyTo: 'john@example.com',
                })
            )
        })

        it('should send email with only required fields', async () => {
            mockResendInstance.emails.send.mockResolvedValue({
                data: { id: 'email-456' },
                error: null,
            })

            const formData = {
                name: 'Jane Smith',
                email: 'jane@example.com',
                message: 'Quick question about pricing',
            }

            const request = {
                json: jest.fn().mockResolvedValue(formData),
            }

            const response = await POST(request)
            const responseData = await response.json()

            expect(response.status).toBe(200)
            expect(responseData.success).toBe(true)

            const callArgs = mockResendInstance.emails.send.mock.calls[0][0]
            expect(callArgs.html).toContain('Jane Smith')
            expect(callArgs.html).toContain('jane@example.com')
            expect(callArgs.html).toContain('Not provided')
        })

        it('should use default email addresses when env vars not set', async () => {
            delete process.env.EMAIL_TO
            delete process.env.EMAIL_FROM

            mockResendInstance.emails.send.mockResolvedValue({
                data: { id: 'email-789' },
                error: null,
            })

            const formData = {
                name: 'Test User',
                email: 'test@example.com',
                message: 'Test message',
            }

            const request = {
                json: jest.fn().mockResolvedValue(formData),
            }

            await POST(request)

            expect(mockResendInstance.emails.send).toHaveBeenCalledWith(
                expect.objectContaining({
                    from: 'onboarding@resend.dev',
                    to: 'info.locava@gmail.com',
                })
            )
        })
    })

    describe('Validation Errors', () => {
        it('should return 400 when name is missing', async () => {
            const response = await POST(createMockRequest({
                email: 'test@example.com',
                message: 'Test message'
            }))

            expect(response.status).toBe(400)
            const json = await response.json()
            expect(json.error).toBe('Name, email, and message are required fields')
            expect(mockResendInstance.emails.send).not.toHaveBeenCalled()
        })

        it('should return 500 when RESEND_API_KEY is missing', async () => {
            const originalKey = process.env.RESEND_API_KEY
            delete process.env.RESEND_API_KEY

            const response = await POST(createMockRequest({
                name: 'Test User',
                email: 'test@example.com',
                message: 'Test message'
            }))

            expect(response.status).toBe(500)
            const json = await response.json()
            expect(json.error).toContain('Email service is not configured')

            process.env.RESEND_API_KEY = originalKey
        })

        it('should return 400 when email is missing', async () => {
            const response = await POST(createMockRequest({
                name: 'Test User',
                message: 'Test message'
            }))

            expect(response.status).toBe(400)
            const json = await response.json()
            expect(json.error).toBe('Name, email, and message are required fields')
        })

        it('should return 400 when message is missing', async () => {
            const response = await POST(createMockRequest({
                name: 'Test User',
                email: 'test@example.com'
            }))

            expect(response.status).toBe(400)
            const json = await response.json()
            expect(json.error).toBe('Name, email, and message are required fields')
        })

        it('should return 400 when all required fields are empty strings', async () => {
            const formData = {
                name: '',
                email: '',
                message: '',
            }

            const request = {
                json: jest.fn().mockResolvedValue(formData),
            }

            const response = await POST(request)
            const responseData = await response.json()

            expect(response.status).toBe(400)
        })
    })

    describe('API Errors', () => {
        it('should return 500 when Resend API fails', async () => {
            mockResendInstance.emails.send.mockResolvedValue({
                data: null,
                error: { message: 'API rate limit exceeded' },
            })

            const formData = {
                name: 'Test User',
                email: 'test@example.com',
                message: 'Test message',
            }

            const request = {
                json: jest.fn().mockResolvedValue(formData),
            }

            const response = await POST(request)
            const responseData = await response.json()

            expect(response.status).toBe(500)
            expect(responseData.error).toBe('API rate limit exceeded')
        })
    })

    describe('Server Errors', () => {
        it('should handle malformed JSON request', async () => {
            const request = {
                json: jest.fn().mockRejectedValue(new Error('Invalid JSON')),
            }

            const response = await POST(request)
            const responseData = await response.json()

            expect(response.status).toBe(500)
            expect(responseData.error).toBe('Internal server error')
        })

        it('should handle unexpected errors during email send', async () => {
            mockResendInstance.emails.send.mockRejectedValue(new Error('Network error'))

            const formData = {
                name: 'Test User',
                email: 'test@example.com',
                message: 'Test message',
            }

            const request = {
                json: jest.fn().mockResolvedValue(formData),
            }

            const response = await POST(request)
            const responseData = await response.json()

            expect(response.status).toBe(500)
            expect(responseData.error).toBe('Internal server error')
        })
    })

    describe('Email Content', () => {
        it('should properly format HTML email with all fields', async () => {
            mockResendInstance.emails.send.mockResolvedValue({
                data: { id: 'email-content-test' },
                error: null,
            })

            const formData = {
                name: 'John Doe',
                email: 'john@example.com',
                phone: '(236) 555-1234',
                company: 'Acme Corp',
                budget: '4000-plus',
                message: 'Line 1\nLine 2\nLine 3',
            }

            const request = {
                json: jest.fn().mockResolvedValue(formData),
            }

            await POST(request)

            const callArgs = mockResendInstance.emails.send.mock.calls[0][0]

            expect(callArgs.html).toContain('John Doe')
            expect(callArgs.html).toContain('john@example.com')
            expect(callArgs.html).toContain('(236) 555-1234')
            expect(callArgs.html).toContain('Acme Corp')
            expect(callArgs.html).toContain('4000-plus')
            expect(callArgs.html).toContain('Line 1<br>Line 2<br>Line 3')
        })

        it('should handle optional fields with "Not provided" text', async () => {
            mockResendInstance.emails.send.mockResolvedValue({
                data: { id: 'email-optional-test' },
                error: null,
            })

            const formData = {
                name: 'Jane Doe',
                email: 'jane@example.com',
                message: 'Just a message',
            }

            const request = {
                json: jest.fn().mockResolvedValue(formData),
            }

            await POST(request)

            const callArgs = mockResendInstance.emails.send.mock.calls[0][0]

            expect(callArgs.html).toContain('Not provided')
            const notProvidedCount = (callArgs.html.match(/Not provided/g) || []).length
            expect(notProvidedCount).toBe(3) // phone, company, budget
        })
    })
})
