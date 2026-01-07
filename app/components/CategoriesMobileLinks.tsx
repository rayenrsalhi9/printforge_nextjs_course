'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CategoriesLinksProps } from "../types";

export default function CategoriesMobileLinks({ categories }: CategoriesLinksProps) {
  const pathname = usePathname();

  return (
    <div className="lg:hidden mb-4">
      <ul className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <Link
          href="/models"
          className={
            `shrink-0 px-4 py-2 bg-gray-100 ` +
            (
                pathname === "/models"
                ? "text-indigo-800 bg-indigo-100 text-sm font-medium rounded-full "
                : "text-gray-500 text-sm font-medium rounded-full hover:bg-indigo-100 hover:text-indigo-800 transition-colors duration-200"
            )
          }
        >
          All Models
        </Link>
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/models/categories/${category.slug}`}
              className={
                `shrink-0 px-4 py-2 bg-gray-100 ` +
                (
                    pathname === `/models/categories/${category.slug}`
                    ? "text-indigo-800 bg-indigo-100 text-sm font-medium rounded-full "
                    : "text-gray-500 text-sm font-medium rounded-full hover:bg-indigo-100 hover:text-indigo-800 transition-colors duration-200"
                )
              }
            >
              {category.displayName}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}