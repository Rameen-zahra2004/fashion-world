import { Link } from "react-router-dom";

export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      {/* Image Section */}
      <div className="w-full max-w-md">
        <img
          className="w-full h-auto object-cover rounded-lg shadow-lg"
          src="https://img.freepik.com/free-vector/glitch-error-404-page-background_23-2148090410.jpg?semt=ais_hybrid&w=740&q=80"
          alt="404 Error"
        />
      </div>

      {/* Button Section */}
      <div className="mt-6">
        <Link to="/home">
          <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition">
            Go To Home Page
          </button>
        </Link>
      </div>
    </div>
  );
}
