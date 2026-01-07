import Link from "next/link";
import type { CategoriesLinksProps } from "../types";

export default function CategoriesDesktopLinks(
    {categories}: CategoriesLinksProps
) {
    return (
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
    )
}