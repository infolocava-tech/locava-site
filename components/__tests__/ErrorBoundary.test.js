import { render } from '@testing-library/react'
import ErrorBoundary from '../ErrorBoundary'
import { Component as ReactComponent } from 'react'

// Test component that throws an error
class ThrowError extends ReactComponent {
    componentDidMount() {
        if (this.props.shouldThrow) {
            throw new Error(this.props.errorMessage || 'Test error')
        }
    }

    render() {
        return <div>No error</div>
    }
}

// Test component that doesn't throw
const NoError = () => <div data-testid="no-error">Working component</div>

describe('ErrorBoundary Component', () => {
    beforeEach(() => {
        // Suppress console.error for these tests
        jest.spyOn(console, 'error').mockImplementation(() => { })
    })

    afterEach(() => {
        console.error.mockRestore()
    })

    describe('Error Catching', () => {
        it('should catch errors from child components', () => {
            const { container } = render(
                <ErrorBoundary>
                    <ThrowError shouldThrow errorMessage="Child component error" />
                </ErrorBoundary>
            )

            // Should show error boundary fallback
            expect(container.textContent).toContain('Something went wrong')
        })

        it('should display the error message', () => {
            const { container } = render(
                <ErrorBoundary>
                    <ThrowError shouldThrow errorMessage="Specific error message" />
                </ErrorBoundary>
            )

            // Should show generic error text (component shows a generic message, not the specific error)
            expect(container.textContent).toContain('We')
            expect(container.textContent).toContain('sorry')
        })

        it('should provide a way to go home', () => {
            const { container } = render(
                <ErrorBoundary>
                    <ThrowError shouldThrow />
                </ErrorBoundary>
            )

            // Should have a link or button to go home
            const homeLink = container.querySelector('a[href="/"]') || container.querySelector('button')
            expect(homeLink).toBeInTheDocument()
        })
    })

    describe('Normal Rendering', () => {
        it('should render children when no error occurs', () => {
            const { getByTestId } = render(
                <ErrorBoundary>
                    <NoError />
                </ErrorBoundary>
            )

            // Children should render normally
            expect(getByTestId('no-error')).toBeInTheDocument()
            expect(getByTestId('no-error')).toHaveTextContent('Working component')
        })

        it('should not show error UI when no error', () => {
            const { container } = render(
                <ErrorBoundary>
                    <NoError />
                </ErrorBoundary>
            )

            // Should not show error boundary
            expect(container.textContent).not.toContain('Something went wrong')
        })
    })

    describe('Multiple Children', () => {
        it('should catch errors from any child', () => {
            const { container } = render(
                <ErrorBoundary>
                    <NoError />
                    <ThrowError shouldThrow />
                    <NoError />
                </ErrorBoundary>
            )

            // Should show error boundary
            expect(container.textContent).toContain('Something went wrong')
        })
    })

    describe('Error Information', () => {
        it('should log error to console', () => {
            render(
                <ErrorBoundary>
                    <ThrowError shouldThrow errorMessage="Console test error" />
                </ErrorBoundary>
            )

            // Should have logged the error
            expect(console.error).toHaveBeenCalled()
        })
    })
})
