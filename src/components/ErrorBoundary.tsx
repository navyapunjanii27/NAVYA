import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#E9E4DF] text-[#34343A] flex items-center justify-center px-6">
          <div className="max-w-lg w-full bg-[#F4F1ED] border border-[#233653]/15 rounded-xl p-8">
            <p className="text-xs font-medium text-[#BA7E53] mb-2">Application Notice</p>
            <h1 className="font-display text-2xl font-semibold text-[#233653] mb-3">
              Something needs attention
            </h1>
            <p className="text-sm text-[#34343A]/85 leading-relaxed mb-6">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium rounded-lg bg-[#233653] text-[#E9E4DF] hover:bg-[#192840] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
