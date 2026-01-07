'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {

  const pathname = usePathname()

  return (
    <header className="px-6 py-6 flex justify-between items-center bg-white border-b border-gray-200">
      <h1 className="text-3xl font-bold text-gray-900">
        <Link href="/" className="text-indigo-600 hover:text-indigo-800 transition-colors">
          <span className="hidden sm:inline">PrintForge</span>
          <span className="sm:hidden">PF</span>
        </Link>
      </h1>
      <nav className="flex space-x-6">
        <Link 
          href="/models" 
          className={
            pathname.startsWith("/models") 
            ? "text-lg text-indigo-600 border-b-2 border-indigo-600 font-medium transition-colors"
            : "text-lg text-gray-700 border-b-2 border-transparent hover:text-indigo-600 hover:border-indigo-600 font-medium transition-colors"
          }
        >
          Models
        </Link>
        <Link 
          href="/about" 
          className={
            pathname === "/about" 
            ? "text-lg text-indigo-600 border-b-2 border-indigo-600 font-medium transition-colors"
            : "text-lg text-gray-700 border-b-2 border-transparent hover:text-indigo-600 hover:border-indigo-600 font-medium transition-colors"
          }
        >
          About
        </Link>
      </nav>
    </header>
  );
}