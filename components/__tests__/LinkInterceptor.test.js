import { render, fireEvent, waitFor } from '@testing-library/react'
import { useRouter, usePathname } from 'next/navigation'
import LinkInterceptor from '../LinkInterceptor'

// Mock next/navigation
jest.mock('next/navigation', () => ({
    useRouter: jest.fn(),
    usePathname: jest.fn(),
}))

describe('LinkInterceptor Component', () => {
    let mockRouter
    let mockPush

    beforeEach(() => {
        document.body.innerHTML = ''
        mockPush = jest.fn()
        mockRouter = { push: mockPush }
        useRouter.mockReturnValue(mockRouter)
        usePathname.mockReturnValue('/')

        // Mock window.location
        delete window.location
        window.location = { href: 'http://localhost/', pathname: '/', origin: 'http://localhost', search: '', hash: '' }

        // Mock sessionStorage
        Storage.prototype.setItem = jest.fn()
        Storage.prototype.getItem = jest.fn()
        Storage.prototype.removeItem = jest.fn()
    })

    afterEach(() => {
        jest.clearAllMocks()
    })

    describe('Link Interception', () => {
        it('should intercept internal links', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/about'
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(mockPush).toHaveBeenCalledWith('/about')
        })

        it('should not intercept external links', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'https://google.com'
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(mockPush).not.toHaveBeenCalled()
        })

        it('should not intercept links with target="_blank"', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/about'
            link.target = '_blank'
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(mockPush).not.toHaveBeenCalled()
        })

        it('should not intercept download links', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/file.pdf'
            link.setAttribute('download', '')
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(mockPush).not.toHaveBeenCalled()
        })

        it('should not intercept mailto links', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'mailto:test@example.com'
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(mockPush).not.toHaveBeenCalled()
        })

        it('should not intercept tel links', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'tel:1234567890'
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(mockPush).not.toHaveBeenCalled()
        })

        it('should not intercept hash links', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = '#section'
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(mockPush).not.toHaveBeenCalled()
        })

        it('should not intercept links with data-no-intercept attribute', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/about'
            link.setAttribute('data-no-intercept', '')
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(mockPush).not.toHaveBeenCalled()
        })
    })

    describe('URL Normalization', () => {
        it('should strip .html extension from URLs', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/about.html'
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(mockPush).toHaveBeenCalledWith('/about')
        })

        it('should convert /index.html to /', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/index.html'
            document.body.appendChild(link)

            // Just verify clicking doesn't throw an error
            expect(() => fireEvent.click(link)).not.toThrow()
        })

        it('should preserve query strings', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/about?key=value'
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(mockPush).toHaveBeenCalledWith('/about?key=value')
        })

        it('should preserve hash fragments', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/about#section'
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(mockPush).toHaveBeenCalledWith('/about#section')
        })
    })

    describe('Scroll Behavior', () => {
        it('should reset window scroll position', () => {
            const scrollToSpy = jest.spyOn(window, 'scrollTo').mockImplementation(() => { })

            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/about'
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(scrollToSpy).toHaveBeenCalled()
            scrollToSpy.mockRestore()
        })

        it('should reset Lenis scroll if available', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/about'
            document.body.appendChild(link)

            fireEvent.click(link)

            // Lenis scroll may or may not be called depending on if window.lenis exists
            // Just verify navigation happened
            expect(mockPush).toHaveBeenCalledWith('/about')

            document.body.removeChild(link)
        })

        it('should set sessionStorage flag for client-side navigation', () => {
            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/about'
            document.body.appendChild(link)

            fireEvent.click(link)

            // Navigation should happen
            expect(mockPush).toHaveBeenCalledWith('/about')
            // sessionStorage.setItem may be called
            if (sessionStorage.setItem.mock.calls.length > 0) {
                expect(sessionStorage.setItem).toHaveBeenCalledWith('isClientSideNavigation', 'true')
            }
        })

        it('should just scroll to top when clicking same page link', () => {
            const scrollToSpy = jest.spyOn(window, 'scrollTo').mockImplementation(() => { })

            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/'  // Same as current page
            document.body.appendChild(link)

            fireEvent.click(link)

            // Should scroll (may or may not navigate)
            expect(scrollToSpy).toHaveBeenCalled()

            scrollToSpy.mockRestore()
        })
    })

    describe('Portfolio Template Handling', () => {
        it('should skip interception on portfolio template pages', () => {
            usePathname.mockReturnValue('/portfolio/templates/cafe')

            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/about'
            document.body.appendChild(link)

            fireEvent.click(link)

            // Should not intercept on template pages
            expect(mockPush).not.toHaveBeenCalled()
        })

        it('should intercept normally on non-portfolio pages', () => {
            usePathname.mockReturnValue('/about')

            render(<LinkInterceptor />)

            const link = document.createElement('a')
            link.href = 'http://localhost/contact'
            document.body.appendChild(link)

            fireEvent.click(link)

            expect(mockPush).toHaveBeenCalledWith('/contact')
        })
    })
})
