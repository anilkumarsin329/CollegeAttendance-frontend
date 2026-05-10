import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50">
    <h1 className="text-3xl font-bold text-gray-900">404</h1>
    <p className="text-gray-600">Page not found</p>
    <Link to="/" className="rounded bg-blue-600 px-4 py-2 text-white">
      Go to login
    </Link>
  </div>
);

export default NotFound;
