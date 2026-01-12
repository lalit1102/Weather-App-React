import React from "react";
import Weather from "./components/Weather";
import ErrorBoundary from "./components/ErrorBoundary";

const App = () => {
  return (
    <div
      className="app-bg container py-5 d-flex justify-content-center align-items-center min-vh-100"
      style={{
        background: "linear-gradient(135deg, #fceabb, #f8b500)",
      }}
    >
      <ErrorBoundary>
        <Weather />
      </ErrorBoundary>
    </div>
  );
};

export default App;
