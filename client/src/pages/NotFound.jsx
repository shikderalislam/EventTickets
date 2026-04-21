import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>404 - Not Found</title>
      </Helmet>
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-playfair text-6xl font-bold text-primary mb-4">404</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Oops! Page not found.
          </p>
          <Link
            to="/"
            className="px-6 py-3 bg-primary text-light rounded-lg hover:opacity-90 transition"
          >
            Go Home
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
