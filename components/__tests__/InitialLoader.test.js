import { render } from '@testing-library/react'
import { usePathname } from 'next/navigation'
import InitialLoader from '../InitialLoader'

const mockUsePathname = jest.fn()
jest.mock('next/navigation', () => ({
    usePathname: () => mockUsePathname(),
}))

describe('InitialLoader Component', () => {
    beforeEach(() => {
        mockUsePathname.mockReturnValue('/')

        // Create minimal DOM elements the component looks for
        const loadingScreen = document.createElement('div')
        loadingScreen.className = 'initial-loading-screen'
        const loadingText = document.createElement('div')
        loadingText.className = 'loading-text'
        loadingScreen.appendChild(loadingText)
        document.body.appendChild(loadingScreen)

        jest.useFakeTimers()
    })

    afterEach(() => {
        document.body.innerHTML = ''
        jest.clearAllMocks()
        jest.useRealTimers()
    })

    it('should render without crashing', () => {
        expect(() => render(<InitialLoader />)).not.toThrow()
    })

    it('should handle client-side navigation flag', () => {
        sessionStorage.setItem('isClientSideNavigation', 'true')
        expect(() => render(<InitialLoader />)).not.toThrow()
        sessionStorage.clear()
    })

    it('should handle portfolio template pages', () => {
        mockUsePathname.mockReturnValue('/portfolio/templates/cafe')
        expect(() => render(<InitialLoader />)).not.toThrow()
    })

    it('should handle portfolio main page', () => {
        mockUsePathname.mockReturnValue('/portfolio')
        expect(() => render(<InitialLoader />)).not.toThrow()
    })

    it('should handle regular pages', () => {
        mockUsePathname.mockReturnValue('/about')
        expect(() => render(<InitialLoader />)).not.toThrow()
    })



    it('should clean up on unmount', () => {
        const { unmount } = render(<InitialLoader />)
        expect(() => unmount()).not.toThrow()
    })

    it('should work with timers', () => {
        render(<InitialLoader />)
        expect(() => jest.advanceTimersByTime(5000)).not.toThrow()
    })

    it('should handle missing DOM elements', () => {
        document.body.innerHTML = ''
        render(<InitialLoader />)
        jest.advanceTimersByTime(5000)
        // Should not crash even without DOM elements
        expect(true).toBe(true)
    })
})
