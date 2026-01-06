import { getAllCategories } from "../lib/categories";
import Link from "next/link";

export default async function CategoriesNavbar() {
    const categories = await getAllCategories()
    return (
        <nav className="bg-white rounded-2xl shadow-lg p-6 mb-6 lg:mb-0">
            <h3 className="text-xl font-bold text-gray-900 mb-6 hidden lg:block border-b border-gray-200 pb-4">
                Categories
            </h3>
            
            {/* Mobile/Tablet: Horizontal scrollable categories */}
            <div className="lg:hidden mb-4">
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    <Link 
                        href={`/models`} 
                        className="shrink-0 px-4 py-2 bg-indigo-100 text-indigo-800 text-sm font-medium rounded-full hover:bg-indigo-200 transition-colors duration-200"
                    >
                        All Models
                    </Link>
                    {categories.map((category) => (
                        <Link 
                            key={category.slug}
                            href={`/models/categories/${category.slug}`} 
                            className="shrink-0 px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-full hover:bg-indigo-100 hover:text-indigo-800 transition-colors duration-200"
                        >
                            {category.displayName}
                        </Link>
                    ))}
                </div>
            </div>
            
            {/* Desktop: Vertical list */}
            <ul className="hidden lg:block space-y-2">
                <li>
                    <Link 
                        href={`/models`} 
                        className="block px-4 py-3 text-gray-900 font-medium rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-200 border border-transparent hover:border-indigo-200"
                    >
                        All Models
                    </Link>
                </li>
                {
                    categories.map((category) => (
                        <li key={category.slug}>
                            <Link 
                                href={`/models/categories/${category.slug}`} 
                                className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-200 border border-transparent hover:border-indigo-200"
                            >
                                {category.displayName}
                            </Link>
                        </li>
                    ))
                }
            </ul>
        </nav>
    )
}