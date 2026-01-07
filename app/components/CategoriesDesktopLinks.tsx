'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CategoriesLinksProps } from "../types";

export default function CategoriesDesktopLinks(
    {categories}: CategoriesLinksProps
) {
    const pathname = usePathname()
    return (
        <ul className="hidden lg:block space-y-2">
            <li>
                <Link 
                    href={`/models`} 
                    className={
                        pathname === `/models` 
                            ? "block px-4 py-3 bg-indigo-50 text-indigo-600 font-medium rounded-lg border border-indigo-200"
                            : "block px-4 py-3 text-gray-900 font-medium rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-200 border border-transparent hover:border-indigo-200"
                    }
                >
                    All Models
                </Link>
            </li>
            {
                categories.map((category) => (
                    <li key={category.slug}>
                        <Link 
                            href={`/models/categories/${category.slug}`} 
                            className={
                                pathname === `/models/categories/${category.slug}` 
                                    ? "block px-4 py-3 bg-indigo-50 text-indigo-600 font-medium rounded-lg border border-indigo-200"
                                    : "block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-200 border border-transparent hover:border-indigo-200"
                            }
                        >
                            {category.displayName}
                        </Link>
                    </li>
                ))
            }
        </ul>
    )
}