import Link from "next/link";

export default function Header() {
  return (
    <header className="px-6 py-6 flex justify-between items-center bg-white border-b border-gray-200">
      <h1 className="text-3xl font-bold text-gray-900">
        <Link href="/" className="md:hover:text-indigo-600 transition-colors">
          <span className="hidden sm:inline">PrintForge</span>
          <span className="sm:hidden">PF</span>
        </Link>
      </h1>
      <nav className="flex space-x-6">
        <Link 
          href="/models" 
          className="text-lg text-gray-700 hover:text-indigo-600 font-medium transition-colors"
        >
          Models
        </Link>
        <Link 
          href="/about" 
          className="text-lg text-gray-700 hover:text-indigo-600 font-medium transition-colors"
        >
          About
        </Link>
      </nav>
    </header>
  );
}