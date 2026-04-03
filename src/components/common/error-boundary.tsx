"use client"
import { Component, ReactNode } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
}

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return <ErrorFallback onRetry={this.handleRetry} error={this.state.error} />
    }

    return this.props.children
  }
}

interface ErrorFallbackProps {
  onRetry: () => void
  error?: Error
}

function ErrorFallback({ onRetry, error }: ErrorFallbackProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="glass-card p-8">
          <div className="space-y-4">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>

            {/* Content */}
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-primary">
                Oops! Something went wrong
              </h2>
              <p className="text-sm text-secondary">
                We encountered an unexpected error. Please try refreshing the page.
              </p>
            </div>

            {/* Error details (only in development) */}
            {process.env.NODE_ENV === 'development' && error && (
              <details className="text-left">
                <summary className="text-xs text-secondary cursor-pointer hover:text-primary">
                  Error details
                </summary>
                <pre className="mt-2 text-xs text-red-600 bg-red-50 dark:bg-red-900/20 p-2 rounded border border-red-200 dark:border-red-800 overflow-auto max-h-32">
                  {error.stack || error.message}
                </pre>
              </details>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={onRetry} className="flex items-center space-x-2">
                <RefreshCw className="w-4 h-4" />
                <span>Try Again</span>
              </Button>

              <Button
                variant="outline"
                onClick={() => window.location.href = '/dashboard'}
              >
                Go Home
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}