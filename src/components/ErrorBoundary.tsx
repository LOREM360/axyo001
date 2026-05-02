import { Component, ReactNode } from 'react'

interface State {
  error: Error | null
}

export class ErrorBoundary extends Component<{ children: ReactNode; label?: string }, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    // eslint-disable-next-line no-console
    console.error('[ErrorBoundary]', this.props.label || '', error, info)
  }

  reset = () => this.setState({ error: null })

  render() {
    if (this.state.error) {
      return (
        <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-2xl m-4 text-red-300 text-sm">
          <div className="font-bold mb-2">⚠️ Erreur de rendu {this.props.label ? `(${this.props.label})` : ''}</div>
          <pre className="text-xs whitespace-pre-wrap text-red-300/80 overflow-auto max-h-48">
            {this.state.error.message}
          </pre>
          <button
            onClick={this.reset}
            className="mt-3 px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-xs font-bold"
          >
            Réessayer
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
