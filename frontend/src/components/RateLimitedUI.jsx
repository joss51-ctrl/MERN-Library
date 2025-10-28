import { AlertTriangle } from "lucide-react";

const RateLimitedUI = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-base-200 text-center">
      <div className="bg-base-100 border border-error/30 rounded-2xl shadow-lg p-8 max-w-md">
        <div className="flex justify-center mb-4">
          <AlertTriangle className="w-12 h-12 text-error animate-pulse" />
        </div>
        <h2 className="text-2xl font-bold text-error mb-2">
          Too Many Requests
        </h2>
        <p className="text-base-content/80 mb-4">
          You’ve hit the request limit. Please wait a few moments before trying again.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="btn btn-error text-error-content"
        >
          Retry
        </button>
      </div>
    </div>
  );
};

export default RateLimitedUI;
