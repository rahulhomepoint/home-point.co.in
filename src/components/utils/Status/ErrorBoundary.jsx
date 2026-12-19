import React from "react";
import ErrorFallback from "./ErrorFallback";

// Catches render errors so a broken section/page shows a fallback, not a blank screen.
export default class ErrorBoundary extends React.Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error(`UI error${this.props.name ? ` in ${this.props.name}` : ""}:`, error, info.componentStack);
  }

  reset = () => this.setState({ error: null });

  render() {
    if (!this.state.error) return this.props.children;
    if (this.props.fallback !== undefined) return this.props.fallback;
    return (
      <ErrorFallback
        title={this.props.title || "This section couldn't be displayed"}
        message="Something unexpected happened. Please try again."
        onRetry={this.reset}
      />
    );
  }
}
