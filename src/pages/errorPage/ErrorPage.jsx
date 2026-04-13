// ErrorPage.jsx
import { FaExclamationTriangle } from "react-icons/fa";
import { Link } from "react-router";
import error from '../../assets/images/error-404.png'

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="text-center max-w-lg">

        {/* Icon */}
        <div className="mt-10">
          <img
            src={error}
            alt="Error illustration"
            className="w-72 mx-auto"
          />
        </div>
        <div className="flex justify-center mb-6">
        </div>


        {/* Message */}
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">
          Oops! Page Not Found
        </h2>
        <p className="text-gray-500 mb-8">
          The page you are looking for is not available.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-block bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white px-6 py-3 rounded-lg shadow-md hover:bg-indigo-700 transition"
        >
          Go Back!
        </Link>

        {/* Optional Image */}
        

      </div>
    </div>
  );
};

export default ErrorPage;