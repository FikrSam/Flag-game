import { Component, type ErrorInfo, type ReactNode } from 'react';
import { IconRotateClockwise } from './TablerIcons';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="h-[100dvh] w-screen bg-[#0a0a0a] text-[#f8fafc] flex flex-col items-center justify-center p-6 text-center select-none">
          <div className="bg-[#141414] border border-[#222222] rounded-lg p-6 max-w-sm w-full shadow-2xl flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-rose-950/60 border border-rose-500/40 flex items-center justify-center text-rose-400">
              <span className="text-xl font-bold">!</span>
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#e5e7eb] mb-1">Something went wrong</h2>
              <p className="text-xs text-[#777777] leading-relaxed">
                An unexpected error occurred. Tap below to reload the game.
              </p>
            </div>
            <button
              onClick={this.handleReset}
              className="w-full h-10 rounded-lg bg-[#e5e7eb] hover:bg-white text-[#101010] font-semibold text-xs flex items-center justify-center gap-2 transition-colors duration-150 active:scale-[0.98]"
            >
              <IconRotateClockwise size={15} strokeWidth={2} />
              <span>Reload Game</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
