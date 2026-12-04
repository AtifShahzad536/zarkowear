import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught error:', error, errorInfo);
    const msg = String(error?.message || error || '');
    if (
      msg.includes('dynamically imported module') ||
      msg.includes('Failed to fetch') ||
      msg.includes('Loading chunk')
    ) {
      const hasReloaded = window.sessionStorage.getItem('chunk_error_reload');
      if (!hasReloaded) {
        window.sessionStorage.setItem('chunk_error_reload', 'true');
        window.location.reload();
      }
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex items-center justify-center p-6 bg-white">
          <div className="max-w-md w-full bg-white border border-black p-8 rounded-[6px] text-center space-y-4">
            <div className="w-12 h-12 mx-auto bg-black text-white flex items-center justify-center font-sans text-lg">
              !
            </div>
            <h2 className="font-display text-2xl font-bold uppercase text-black">
              New Version Available
            </h2>
            <p className="text-xs text-[#525252] leading-relaxed">
              We released a fresh update to Zarko Sportswear. Refresh below to load the latest catalog.
            </p>
            <button
              type="button"
              onClick={() => {
                window.sessionStorage.removeItem('chunk_error_reload');
                window.location.reload();
              }}
              className="w-full py-3 px-4 rounded-[6px] bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
            >
              Refresh Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
