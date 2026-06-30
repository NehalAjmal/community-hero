import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import Navbar from '../components/layout/Navbar';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 text-center">
          <div>
            <h1 className="text-9xl font-extrabold text-blue-600">404</h1>
            <h2 className="mt-6 text-3xl font-bold text-gray-900">Page not found</h2>
            <p className="mt-2 text-sm text-gray-500">
              Sorry, we couldn't find the page you're looking for.
            </p>
          </div>
          <div className="mt-8">
            <Link to="/home">
              <Button className="w-full">Go back home</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
