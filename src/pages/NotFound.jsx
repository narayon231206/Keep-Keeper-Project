import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="h-screen flex flex-col items-center justify-center text-center px-4">
    <h1 className="text-9xl font-black text-green-700 mb-10">404</h1>
    <h2 className="text-3xl font-bold   mb-4">Page Not Found</h2>
    <p className="text-gray-500 mb-8">Oops! The page you are looking for doesn't exist.</p>
    <Link to="/" className="px-8 py-3 bg-green-700 text-white rounded-xl font-bold shadow-lg shadow-emerald-900/20">
      Back to Home
    </Link>
  </div>
);

export default NotFound;
