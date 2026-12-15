import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="text-center py-16 space-y-4">
      <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">
        404 Error
      </p>
      <h1 className="text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="text-slate-600 max-w-md mx-auto">
        Sorry, we couldn't find the page you're looking for.
      </p>
      <div className="pt-2">
        <Link
          to="/communities"
          className="inline-block px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
        >
          Go to Communities
        </Link>
      </div>
    </div>
  );
};
