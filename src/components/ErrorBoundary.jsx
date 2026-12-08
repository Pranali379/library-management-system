
import React from "react";
import { logError } from "../utils/errorHandler";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    logError(error, "BookNest Error Boundary");
    console.error("Component error details:", errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Oops! Something went wrong.</h2>
          <p>
            We couldn't load this page. Please try again.
          </p>

          <button onClick={() => window.location.reload()}>
            Reload BookNest
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
