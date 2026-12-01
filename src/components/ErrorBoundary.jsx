import { Component } from 'react';

/**
 * Safety net: if a part of the page (e.g. a popup) throws while rendering, only that part is
 * replaced — the rest of the landing page stays visible instead of the whole screen going blank.
 *  - `fallback`: what to show instead (default: nothing)
 *  - `resetKey`: change it to try rendering the children again
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error(`[Career 360°] ${this.props.name || 'Section'} crashed:`, error, info?.componentStack);
  }

  componentDidUpdate(prev) {
    if (this.state.error && prev.resetKey !== this.props.resetKey) this.setState({ error: null });
  }

  render() {
    if (this.state.error) return this.props.fallback ?? null;
    return this.props.children;
  }
}
