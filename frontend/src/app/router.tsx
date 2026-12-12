import { Component, type ErrorInfo, type ReactNode, Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const LandingPage = lazy(() => import("../pages/LandingPage"));
const UniversePage = lazy(() => import("../pages/UniversePage"));
const ResumePage = lazy(() => import("../pages/ResumePage"));
const AdminPage = lazy(() => import("../pages/AdminPage"));

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("LIKHITHA.OS render error", error, info);
  }

  render() {
    if (this.state.failed) {
      return (
        <main className="fallback-screen" role="alert">
          <h1>LIKHITHA.OS</h1>
          <p>The interface could not be rendered. Please refresh and try again.</p>
        </main>
      );
    }

    return this.props.children;
  }
}

export function AppRouter() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={<main className="loading-screen">Loading LIKHITHA.OS…</main>}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/universe" element={<UniversePage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<LandingPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
