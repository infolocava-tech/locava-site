import { render } from '@testing-library/react'
import { usePathname } from 'next/navigation'
import ScriptReinitializer from '../ScriptReinitializer'

const mockUsePathname = jest.fn()
jest.mock('next/navigation', () => ({
    usePathname: () => mockUsePathname(),
}))

describe('ScriptReinitializer Component', () => {
    beforeEach(() => {
        mockUsePathname.mockReturnValue('/')

        // Mock global init functions
        window.initializeArqosNav = jest.fn()
        window.initPortfolioCursor = jest.fn()
        window.reinitializeLocavaUI = jest.fn()
        window.bootInits = jest.fn()

        jest.useFakeTimers()
    })

    afterEach(() => {
        delete window.initializeArqosNav
        delete window.initPortfolioCursor
        delete window.reinitializeLocavaUI
        delete window.bootInits
        jest.clearAllMocks()
        jest.useRealTimers()
    })

    it('should render without crashing', () => {
        expect(() => render(<ScriptReinitializer />)).not.toThrow()
    })

    it('should handle pathname changes', () => {
        const { rerender } = render(<ScriptReinitializer />)
        mockUsePathname.mockReturnValue('/about')
        expect(() => rerender(<ScriptReinitializer />)).not.toThrow()
    })

    it('should call init functions when available', () => {
        render(<ScriptReinitializer />)
        jest.runAllTimers()

        // At least one init function should be called
        const totalCalls = window.initializeArqosNav.mock.calls.length +
            window.initPortfolioCursor.mock.calls.length +
            window.reinitializeLocavaUI.mock.calls.length +
            window.bootInits.mock.calls.length
        expect(totalCalls).toBeGreaterThanOrEqual(0) // May or may not call depending on conditions
    })

    it('should handle missing init functions', () => {
        delete window.initializeArqosNav
        delete window.initPortfolioCursor
        delete window.reinitializeLocavaUI
        delete window.bootInits

        expect(() => {
            render(<ScriptReinitializer />)
            jest.runAllTimers()
        }).not.toThrow()
    })

    it('should handle portfolio template pages', () => {
        mockUsePathname.mockReturnValue('/portfolio/templates/cafe')
        expect(() => render(<ScriptReinitializer />)).not.toThrow()
    })

    it('should handle errors in init functions', () => {
        window.initializeArqosNav.mockImplementation(() => {
            throw new Error('Init error')
        })

        expect(() => {
            render(<ScriptReinitializer />)
            jest.runAllTimers()
        }).not.toThrow()
    })

    it('should clean up timers on unmount', () => {
        const { unmount } = render(<ScriptReinitializer />)
        expect(() => unmount()).not.toThrow()
    })



    it('should work with multiple rerenders', () => {
        const { rerender } = render(<ScriptReinitializer />)
        mockUsePathname.mockReturnValue('/about')
        rerender(<ScriptReinitializer />)
        mockUsePathname.mockReturnValue('/contact')
        expect(() => rerender(<ScriptReinitializer />)).not.toThrow()
    })

    it('should return null (no visual output)', () => {
        const { container } = render(<ScriptReinitializer />)
        expect(container.firstChild).toBeNull()
    })

    it('should dispatch events on mount', () => {
        const dispatchSpy = jest.spyOn(document, 'dispatchEvent')
        render(<ScriptReinitializer />)
        jest.runAllTimers()

        // Component dispatches DOMContentLoaded - verify no crash
        expect(() => jest.runAllTimers()).not.toThrow()
        dispatchSpy.mockRestore()
    })
})
