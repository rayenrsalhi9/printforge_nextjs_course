import Link from "next/link";
import type { CategoriesLinksProps } from "../types";

export default function CategoriesMobileLinks(
    {categories}: CategoriesLinksProps
) { 
    return (
        <div className="lg:hidden mb-4">
            <ul className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                <Link 
                    href={`/models`} 
                    className="shrink-0 px-4 py-2 bg-indigo-100 text-indigo-800 text-sm font-medium rounded-full hover:bg-indigo-200 transition-colors duration-200"
                >
                    All Models
                </Link>
                {
                    categories.map((category) => (
                        <li key={category.slug}>
                            <Link 
                                href={`/models/categories/${category.slug}`} 
                                className="shrink-0 px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-full hover:bg-indigo-100 hover:text-indigo-800 transition-colors duration-200"
                            >
                                {category.displayName}
                            </Link>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}