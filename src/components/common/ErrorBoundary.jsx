import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import Button from './Button';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Unhandled Application Error caught by ErrorBoundary:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[70vh] flex items-center justify-center py-16 px-margin-mobile md:px-margin-desktop">
          <div className="glass-card rounded-3xl p-8 sm:p-12 max-w-xl w-full text-center border border-outline-variant/30 shadow-2xl space-y-6">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-error/10 text-error flex items-center justify-center border border-error/20">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-on-surface">
                Something went wrong
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
                An unexpected interface error occurred. The system has prevented a blank screen and logged the diagnostic details.
              </p>
            </div>

            {this.state.error?.message && (
              <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-left text-xs text-error font-mono overflow-x-auto max-h-32">
                {this.state.error.message}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={this.handleReset}
                icon={RefreshCw}
                className="w-full sm:w-auto"
              >
                Reload Page
              </Button>
              <a href="/" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="md"
                  icon={Home}
                  className="w-full"
                >
                  Return to Home
                </Button>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
