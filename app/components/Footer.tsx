

export default function Footer() {
  return (
    <footer className="px-6 py-8 bg-gray-900 text-gray-300 text-center">
      <div className="max-w-6xl mx-auto">
        <p className="text-lg">
          &copy; {new Date().getFullYear()} PrintForge. All rights reserved.
        </p>
        <p className="text-sm mt-2 text-gray-400">
          Discover and share amazing 3D printable models
        </p>
      </div>
    </footer>
  );
}
