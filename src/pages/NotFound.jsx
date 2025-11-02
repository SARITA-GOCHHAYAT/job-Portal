export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center">
      <div>
        <h1 className="text-4xl font-bold mb-3">404</h1>
        <p className="text-lg mb-6">Oops! Page not found.</p>
        <a
          href="/"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500"
        >
          Go Back Home
        </a>
      </div>
    </div>
  );
}
