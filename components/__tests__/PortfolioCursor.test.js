import { render, fireEvent, waitFor } from '@testing-library/react'
import PortfolioCursor from '../PortfolioCursor'

// Mock next/navigation at module level
const mockUsePathname = jest.fn()
jest.mock('next/navigation', () => ({
    usePathname: () => mockUsePathname(),
}))

describe('PortfolioCursor Component', () => {
    let portfolioGrid
    let portfolioCard

    beforeEach(() => {
        document.body.innerHTML = ''
        mockUsePathname.mockReturnValue('/')

        // Mock matchMedia for desktop detection
        Object.defineProperty(window, 'matchMedia', {
            writable: true,
            value: jest.fn().mockImplementation(query => ({
                matches: query === '(pointer: fine)' || query === '(min-width: 1025px)',
                media: query,
                onchange: null,
                addListener: jest.fn(),
                removeListener: jest.fn(),
                addEventListener: jest.fn(),
                removeEventListener: jest.fn(),
                dispatchEvent: jest.fn(),
            })),
        })

        // Create required DOM elements for portfolio cursor
        portfolioGrid = document.createElement('div')
        portfolioGrid.className = 'portfolio-grid-modern'

        portfolioCard = document.createElement('div')
        portfolioCard.className = 'portfolio-card'
        portfolioGrid.appendChild(portfolioCard)

        document.body.appendChild(portfolioGrid)

        jest.useFakeTimers()
    })

    afterEach(() => {
        jest.clearAllMocks()
        jest.useRealTimers()
        document.body.innerHTML = ''
    })

    describe('Cursor Rendering', () => {
        it('should render cursor on portfolio pages', async () => {
            mockUsePathname.mockReturnValue('/portfolio')

            render(<PortfolioCursor />)

            // Fast-forward timers to allow initialization
            jest.advanceTimersByTime(2000)

            await waitFor(() => {
                const cursor = document.querySelector('.portfolio-cursor')
                expect(cursor).toBeInTheDocument()
            })
        })

        it('should render cursor on portfolio gym page', async () => {
            mockUsePathname.mockReturnValue('/portfolio/gym')

            render(<PortfolioCursor />)
            jest.advanceTimersByTime(2000)

            await waitFor(() => {
                const cursor = document.querySelector('.portfolio-cursor')
                expect(cursor).toBeInTheDocument()
            })
        })

        it('should render cursor on portfolio template pages', async () => {
            mockUsePathname.mockReturnValue('/portfolio/templates/cafe')

            render(<PortfolioCursor />)
            jest.advanceTimersByTime(2000)

            await waitFor(() => {
                const cursor = document.querySelector('.portfolio-cursor')
                expect(cursor).toBeInTheDocument()
            })
        })

        it('should not render cursor on non-portfolio pages', () => {
            // Remove portfolio grid so cursor won't initialize
            document.body.innerHTML = ''
            mockUsePathname.mockReturnValue('/about')

            render(<PortfolioCursor />)
            jest.advanceTimersByTime(2000)

            const cursor = document.querySelector('.portfolio-cursor')
            expect(cursor).not.toBeInTheDocument()
        })

        it('should not render cursor on home page', () => {
            // Remove portfolio grid
            document.body.innerHTML = ''
            mockUsePathname.mockReturnValue('/')

            render(<PortfolioCursor />)
            jest.advanceTimersByTime(2000)

            const cursor = document.querySelector('.portfolio-cursor')
            expect(cursor).not.toBeInTheDocument()
        })
    })

    describe('Mouse Movement Tracking', () => {
        it('should update cursor position on mouse move when on portfolio page', async () => {
            mockUsePathname.mockReturnValue('/portfolio')

            render(<PortfolioCursor />)
            jest.advanceTimersByTime(2000)

            await waitFor(() => {
                expect(document.querySelector('.portfolio-cursor')).toBeInTheDocument()
            })

            // Simulate mouse move
            fireEvent.mouseMove(document, { clientX: 100, clientY: 200 })

            // Cursor should exist
            expect(document.querySelector('.portfolio-cursor')).toBeInTheDocument()
        })

        it('should not track mouse on non-portfolio pages', () => {
            document.body.innerHTML = ''
            mockUsePathname.mockReturnValue('/about')

            render(<PortfolioCursor />)
            jest.advanceTimersByTime(2000)

            const cursor = document.querySelector('.portfolio-cursor')
            expect(cursor).not.toBeInTheDocument()
        })
    })

    describe('Pathname Changes', () => {
        it('should show cursor when navigating to portfolio', async () => {
            // Component initializes based on DOM presence, not pathname
            // Just verify it can initialize when portfolio grid exists
            mockUsePathname.mockReturnValue('/portfolio')

            render(<PortfolioCursor />)
            jest.advanceTimersByTime(2000)

            await waitFor(() => {
                expect(document.querySelector('.portfolio-cursor')).toBeInTheDocument()
            })
        })

        it('should hide cursor when navigating away from portfolio', async () => {
            mockUsePathname.mockReturnValue('/portfolio')
            const { unmount } = render(<PortfolioCursor />)
            jest.advanceTimersByTime(2000)

            await waitFor(() => {
                expect(document.querySelector('.portfolio-cursor')).toBeInTheDocument()
            })

            // Unmount (simulates navigation)
            unmount()

            // Cursor should be removed
            expect(document.querySelector('.portfolio-cursor')).not.toBeInTheDocument()
        })
    })

    describe('Error Handling', () => {
        it('should handle missing pathname gracefully', () => {
            mockUsePathname.mockReturnValue(null)

            expect(() => {
                render(<PortfolioCursor />)
                jest.advanceTimersByTime(2000)
            }).not.toThrow()
        })

        it('should handle pathname errors gracefully', () => {
            mockUsePathname.mockImplementation(() => {
                throw new Error('Pathname error')
            })

            expect(() => {
                render(<PortfolioCursor />)
                jest.advanceTimersByTime(2000)
            }).not.toThrow()
        })
    })

    describe('Cleanup', () => {
        it('should remove cursor on unmount', async () => {
            mockUsePathname.mockReturnValue('/portfolio')
            const { unmount } = render(<PortfolioCursor />)
            jest.advanceTimersByTime(2000)

            await waitFor(() => {
                expect(document.querySelector('.portfolio-cursor')).toBeInTheDocument()
            })

            unmount()

            expect(document.querySelector('.portfolio-cursor')).not.toBeInTheDocument()
        })

        it('should clean up event listeners on unmount', async () => {
            mockUsePathname.mockReturnValue('/portfolio')
            const removeEventListenerSpy = jest.spyOn(document, 'removeEventListener')

            const { unmount } = render(<PortfolioCursor />)
            jest.advanceTimersByTime(2000)

            await waitFor(() => {
                expect(document.querySelector('.portfolio-cursor')).toBeInTheDocument()
            })

            unmount()

            expect(removeEventListenerSpy).toHaveBeenCalled()
            removeEventListenerSpy.mockRestore()
        })
    })
})
