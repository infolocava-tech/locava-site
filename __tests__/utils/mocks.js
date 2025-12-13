/**
 * Mock implementations for external dependencies
 */

/**
 * Mock Resend API client
 */
export class MockResend {
    constructor(apiKey) {
        this.apiKey = apiKey
        this.emails = {
            send: jest.fn(),
        }
    }
}

/**
 * Create a successful Resend response
 */
export function createResendSuccess(emailId = 'test-email-id') {
    return {
        data: { id: emailId },
        error: null,
    }
}

/**
 * Create a failed Resend response
 */
export function createResendError(message = 'Failed to send email') {
    return {
        data: null,
        error: { message },
    }
}

/**
 * Mock Next.js request object
 */
export function createMockRequest(body = {}, options = {}) {
    return {
        json: jest.fn().mockResolvedValue(body),
        headers: new Headers(options.headers || {}),
        method: options.method || 'POST',
        url: options.url || 'http://localhost:3000',
    }
}

/**
 * Mock Next.js response helpers
 */
export const NextResponse = {
    json: jest.fn((data, init) => ({
        data,
        status: init?.status || 200,
        headers: new Headers(init?.headers || {}),
    })),
}

/**
 * Mock fs module for testing loadHtml
 */
export const mockFs = {
    readFileSync: jest.fn(),
    existsSync: jest.fn(),
}

/**
 * Mock path module
 */
export const mockPath = {
    join: jest.fn((...args) => args.join('/')),
}

/**
 * Setup environment variables for tests
 */
export function setupEnvVars(vars = {}) {
    const original = { ...process.env }

    Object.keys(vars).forEach(key => {
        process.env[key] = vars[key]
    })

    return () => {
        process.env = original
    }
}

/**
 * Mock sessionStorage for tests
 */
export function mockSessionStorage(initialData = {}) {
    const storage = { ...initialData }

    return {
        getItem: jest.fn((key) => storage[key] || null),
        setItem: jest.fn((key, value) => {
            storage[key] = String(value)
        }),
        removeItem: jest.fn((key) => {
            delete storage[key]
        }),
        clear: jest.fn(() => {
            Object.keys(storage).forEach(key => delete storage[key])
        }),
        get data() {
            return storage
        },
    }
}

/**
 * Mock GSAP ScrollTrigger
 */
export const mockScrollTrigger = {
    refresh: jest.fn(),
    update: jest.fn(),
    create: jest.fn(),
    getAll: jest.fn(() => []),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
}

/**
 * Mock GSAP
 */
export const mockGSAP = {
    to: jest.fn(),
    from: jest.fn(),
    fromTo: jest.fn(),
    set: jest.fn(),
    timeline: jest.fn(() => ({
        to: jest.fn(),
        from: jest.fn(),
        fromTo: jest.fn(),
    })),
    ScrollTrigger: mockScrollTrigger,
}

/**
 * Mock Image preloading
 */
export function mockImageLoad() {
    // Override Image constructor
    const originalImage = window.Image

    window.Image = class MockImage {
        constructor() {
            setTimeout(() => {
                if (this.onload) this.onload()
            }, 100)
        }
    }

    return () => {
        window.Image = originalImage
    }
}

/**
 * Mock Framer Motion
 */
export const mockFramerMotion = {
    motion: {
        div: 'div',
        section: 'section',
        article: 'article',
    },
    AnimatePresence: ({ children }) => children,
}
