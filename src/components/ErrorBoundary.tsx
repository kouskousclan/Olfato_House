'use client'

import { Component, type ReactNode } from 'react'

interface Props {
    children: ReactNode
    fallback?: ReactNode
}

interface State {
    hasError: boolean
    error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props)
        this.state = { hasError: false }
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error }
    }

    componentDidCatch(error: Error, errorInfo: any) {
        console.error('ErrorBoundary caught:', error, errorInfo)
        // TODO: Send to error tracking service (Sentry)
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback || (
                <div className="min-h-screen flex items-center justify-center bg-luxury-white px-6">
                    <div className="text-center max-w-md">
                        <div className="mb-8">
                            <div className="w-24 h-24 mx-auto mb-6 relative">
                                <div className="absolute inset-0 bg-luxury-gold/10 rounded-full animate-pulse"></div>
                                <div className="absolute inset-4 bg-luxury-gold/20 rounded-full animate-pulse delay-75"></div>
                                <div className="absolute inset-8 bg-luxury-gold/30 rounded-full animate-pulse delay-150"></div>
                            </div>
                        </div>

                        <h1 className="font-serif text-4xl text-luxury-black mb-4">
                            Oops...
                        </h1>
                        <p className="text-gray-600 mb-2 font-light">
                            Une erreur inattendue est survenue
                        </p>
                        <p className="text-gray-400 text-sm mb-8">
                            Nous nous excusons pour la gêne occasionnée.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => window.location.href = '/'}
                                className="bg-luxury-gold text-white px-6 py-3 text-sm uppercase tracking-wider hover:bg-luxury-gold/90 transition-colors"
                            >
                                Retour à l'accueil
                            </button>
                            <button
                                onClick={() => this.setState({ hasError: false })}
                                className="border border-luxury-gold text-luxury-gold px-6 py-3 text-sm uppercase tracking-wider hover:bg-luxury-gold hover:text-white transition-colors"
                            >
                                Réessayer
                            </button>
                        </div>

                        {process.env.NODE_ENV === 'development' && this.state.error && (
                            <details className="mt-8 text-left">
                                <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
                                    Détails techniques
                                </summary>
                                <pre className="mt-4 p-4 bg-gray-100 rounded text-xs overflow-auto">
                                    {this.state.error.stack}
                                </pre>
                            </details>
                        )}
                    </div>
                </div>
            )
        }

        return this.props.children
    }
}
