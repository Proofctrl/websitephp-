import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-dark">
      <div className="text-center text-white max-w-md px-4">
        <h1 className="text-6xl font-bold mb-6">404</h1>
        <p className="text-2xl mb-6">Oops! Page not found</p>
        <a
          href="/"
          className="text-blue-400 hover:text-blue-600 underline transition-colors duration-300"
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
