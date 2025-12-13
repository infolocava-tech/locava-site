import { render } from '@testing-library/react'
import { useRouter, usePathname } from 'next/navigation'

/**
 * Custom render function that wraps components with necessary providers
 * and returns testing utilities
 */
export function renderWithProviders(ui, options = {}) {
    const { initialRouterState = {}, ...renderOptions } = options

    // Set up router mock state
    const mockRouter = {
        push: jest.fn(),
        replace: jest.fn(),
        prefetch: jest.fn(),
        back: jest.fn(),
        pathname: initialRouterState.pathname || '/',
        query: initialRouterState.query || {},
        asPath: initialRouterState.asPath || '/',
        ...initialRouterState,
    }

    // Override the router mock if custom state provided
    if (Object.keys(initialRouterState).length > 0) {
        useRouter.mockReturnValue(mockRouter)
        if (initialRouterState.pathname) {
            usePathname.mockReturnValue(initialRouterState.pathname)
        }
    }

    return {
        ...render(ui, renderOptions),
        router: mockRouter,
    }
}

/**
 * Mock Lenis smooth scroll instance
 */
export function createMockLenis() {
    return {
        scrollTo: jest.fn(),
        on: jest.fn(),
        off: jest.fn(),
        destroy: jest.fn(),
        raf: jest.fn(),
        start: jest.fn(),
        stop: jest.fn(),
    }
}

/**
 * Setup mock Lenis on window
 */
export function setupMockLenis() {
    const mockLenis = createMockLenis()
    window.lenis = mockLenis
    window.appleAnimations = { lenis: mockLenis }
    return mockLenis
}

/**
 * Clean up mock Lenis
 */
export function cleanupMockLenis() {
    delete window.lenis
    delete window.appleAnimations
}

/**
 * Mock fetch response helper
 */
export function createMockFetchResponse(data, ok = true, status = 200) {
    return {
        ok,
        status,
        json: async () => data,
        text: async () => JSON.stringify(data),
        headers: new Headers(),
    }
}

/**
 * Setup fetch mock
 */
export function setupFetchMock(response) {
    global.fetch = jest.fn(() => Promise.resolve(response))
    return global.fetch
}

/**
 * Common test data fixtures
 */
export const fixtures = {
    validContactForm: {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '(236) 555-1234',
        company: 'Test Company',
        budget: '2500-4000',
        message: 'I need a website for my business',
    },

    invalidContactForm: {
        name: '',
        email: 'invalid-email',
        phone: '',
        company: '',
        budget: '',
        message: '',
    },

    apiSuccessResponse: {
        success: true,
        data: { id: 'test-email-id' },
    },

    apiErrorResponse: {
        error: 'Internal server error',
    },

    validationErrorResponse: {
        error: 'Name, email, and message are required fields.',
    },

    htmlMetadata: {
        title: 'Test Page Title',
        description: 'Test page description for SEO',
        canonical: 'https://locava.ca/test',
    },
}

/**
 * Wait for async updates
 */
export function waitForAsync() {
    return new Promise((resolve) => {
        setTimeout(resolve, 0)
        process.nextTick(resolve)
    })
}

/**
 * Trigger a click event on an element
 */
export function clickElement(element) {
    const event = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        view: window,
    })
    element.dispatchEvent(event)
}

/**
 * Create a mock anchor element with href
 */
export function createMockAnchor(href, options = {}) {
    const anchor = document.createElement('a')
    anchor.href = href

    if (options.target) anchor.target = options.target
    if (options.download) anchor.setAttribute('download', options.download)
    if (options.rel) anchor.rel = options.rel
    if (options.dataNoIntercept) anchor.setAttribute('data-no-intercept', 'true')
    if (options.text) anchor.textContent = options.text

    return anchor
}

/**
 * Mock HTML content for loadHtml tests
 */
export const mockHtmlContent = `
<!DOCTYPE html>
<html>
<head>
  <title>Test Page</title>
  <meta name="description" content="Test description">
  <link rel="canonical" href="https://locava.ca/test">
  <link rel="stylesheet" href="./styles.css">
  <script src="./scripts.js"></script>
  <script src="./apple-animations.js"></script>
</head>
<body>
  <header class="test-header">
    <nav>Navigation</nav>
  </header>
  <main>
    <h1>Test Content</h1>
    <p>This is test content.</p>
    <img src="./images/test.jpg" alt="Test">
    <a href="./about.html">About</a>
  </main>
  <footer class="test-footer">
    <p>Footer content</p>
  </footer>
</body>
</html>
`

/**
 * Reset all mocks
 */
export function resetAllMocks() {
    jest.clearAllMocks()
    window.sessionStorage.clear()
    window.localStorage.clear()
    window.scrollTo.mockClear()
    if (window.lenis) {
        window.lenis.scrollTo.mockClear()
    }
}
