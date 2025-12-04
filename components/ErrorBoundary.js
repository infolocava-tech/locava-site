"use client";

import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    
    // Optional: Send to error tracking service in production
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'exception', {
        description: error.toString(),
        fatal: false
      });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          textAlign: 'center',
          backgroundColor: '#000',
          color: '#fff'
        }}>
          <div style={{ maxWidth: '600px' }}>
            <h1 style={{ 
              fontSize: '2.5rem', 
              marginBottom: '1rem',
              fontWeight: '600'
            }}>
              Something went wrong
            </h1>
            <p style={{ 
              marginBottom: '2rem', 
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: '1.125rem',
              lineHeight: '1.6'
            }}>
              We're sorry for the inconvenience. Please try refreshing the page or contact us if the problem persists.
            </p>
            <div style={{ 
              display: 'flex', 
              gap: '1rem', 
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={() => window.location.reload()}
                style={{
                  padding: '14px 28px',
                  background: '#fff',
                  color: '#000',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: '500',
                  transition: 'transform 0.2s ease',
                }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              >
                Refresh Page
              </button>
              <a
                href="/"
                style={{
                  padding: '14px 28px',
                  background: 'transparent',
                  color: '#fff',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: '500',
                  textDecoration: 'none',
                  display: 'inline-block',
                  transition: 'border-color 0.2s ease',
                }}
                onMouseOver={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.6)'}
                onMouseOut={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'}
              >
                Go Home
              </a>
            </div>
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details style={{ 
                marginTop: '2rem', 
                textAlign: 'left',
                background: 'rgba(255, 255, 255, 0.1)',
                padding: '1rem',
                borderRadius: '8px',
                fontSize: '0.875rem'
              }}>
                <summary style={{ cursor: 'pointer', marginBottom: '0.5rem' }}>
                  Error Details (Development Only)
                </summary>
                <pre style={{ 
                  overflow: 'auto',
                  color: '#ff6b6b',
                  fontFamily: 'monospace'
                }}>
                  {this.state.error.toString()}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

