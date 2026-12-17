import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface StudioErrorBoundaryProps {
  children: ReactNode;
  fallback?:
    | ReactNode
    | ((args: { errorMessage: string; onRetry: () => void }) => ReactNode);
  resetKey?: string | number;
  label?: string;
}

interface StudioErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class StudioErrorBoundary extends Component<
  StudioErrorBoundaryProps,
  StudioErrorBoundaryState
> {
  state: StudioErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: unknown): StudioErrorBoundaryState {
    const message =
      error instanceof Error && error.message
        ? error.message
        : 'Không thể tải hoặc dựng thành phần giao diện.';
    return {
      hasError: true,
      errorMessage: message,
    };
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // State already updated via getDerivedStateFromError
  }

  componentDidUpdate(prevProps: StudioErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, errorMessage: '' });
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { fallback, label } = this.props;
    if (typeof fallback === 'function') {
      return fallback({
        errorMessage: this.state.errorMessage,
        onRetry: this.handleRetry,
      });
    }
    if (fallback !== undefined) {
      return fallback;
    }

    return (
      <div
        role="alert"
        className="mx-auto my-8 max-w-2xl rounded-2xl border border-rose-400/35 bg-[#160B12]/90 p-5 text-xs text-rose-100"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-sm font-bold text-rose-100">
              {label ? `Sự cố ở ${label}` : 'Không thể tải phân hệ giao diện'}
            </h3>
            <p className="mt-1 break-words text-rose-200/80">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={this.handleRetry}
              className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-rose-400/45 bg-rose-500/20 px-3 py-1.5 font-semibold text-rose-100 transition hover:bg-rose-500/30"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Thử tải lại</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
