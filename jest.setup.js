// Learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom'

// Mock Next.js router
jest.mock('next/navigation', () => ({
    useRouter() {
        return {
            push: jest.fn(),
            replace: jest.fn(),
            prefetch: jest.fn(),
            back: jest.fn(),
            pathname: '/',
            query: {},
            asPath: '/',
        }
    },
    usePathname() {
        return '/'
    },
    useSearchParams() {
        return new URLSearchParams()
    },
    useParams() {
        return {}
    },
}))

// Mock window.matchMedia (only in jsdom environment)
if (typeof window !== 'undefined') {
    Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockImplementation(query => ({
            matches: false,
            media: query,
            onchange: null,
            addListener: jest.fn(), // deprecated
            removeListener: jest.fn(), // deprecated
            addEventListener: jest.fn(),
            removeEventListener: jest.fn(),
            dispatchEvent: jest.fn(),
        })),
    })

    // Mock window.scrollTo
    Object.defineProperty(window, 'scrollTo', {
        writable: true,
        value: jest.fn(),
    })
}

// Mock Lenis
global.lenis = {
    scrollTo: jest.fn(),
    on: jest.fn(),
    off: jest.fn(),
    destroy: jest.fn(),
}

// Mock sessionStorage (only in jsdom environment)
if (typeof window !== 'undefined') {
    const sessionStorageMock = (() => {
        let store = {}
        return {
            getItem: jest.fn((key) => store[key] || null),
            setItem: jest.fn((key, value) => {
                store[key] = value.toString()
            }),
            removeItem: jest.fn((key) => {
                delete store[key]
            }),
            clear: jest.fn(() => {
                store = {}
            }),
        }
    })()

    Object.defineProperty(window, 'sessionStorage', {
        value: sessionStorageMock,
    })

    // Mock localStorage
    const localStorageMock = (() => {
        let store = {}
        return {
            getItem: jest.fn((key) => store[key] || null),
            setItem: jest.fn((key, value) => {
                store[key] = value.toString()
            }),
            removeItem: jest.fn((key) => {
                delete store[key]
            }),
            clear: jest.fn(() => {
                store = {}
            }),
        }
    })()

    Object.defineProperty(window, 'localStorage', {
        value: localStorageMock,
    })

    // Mock IntersectionObserver
    global.IntersectionObserver = class IntersectionObserver {
        constructor() { }
        disconnect() { }
        observe() { }
        takeRecords() {
            return []
        }
        unobserve() { }
    }

    // Mock requestAnimationFrame
    global.requestAnimationFrame = (cb) => {
        return setTimeout(cb, 0)
    }

    global.cancelAnimationFrame = (id) => {
        clearTimeout(id)
    }
}

// Suppress console errors in tests (optional - remove if you want to see them)
const originalError = console.error
beforeAll(() => {
    console.error = (...args) => {
        if (
            typeof args[0] === 'string' &&
            (args[0].includes('Warning: ReactDOM.render') ||
                args[0].includes('Not implemented: HTMLFormElement.prototype.submit'))
        ) {
            return
        }
        originalError.call(console, ...args)
    }
})

afterAll(() => {
    console.error = originalError
})
