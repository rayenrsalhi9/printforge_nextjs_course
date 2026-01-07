import { getAllCategories } from "../lib/categories";
import CategoriesDesktopLinks from "./CategoriesDesktopLinks";
import CategoriesMobileLinks from "./CategoriesMobileLinks";

export default async function CategoriesNavbar() {
    const categories = await getAllCategories()
    return (
        <nav className="bg-white rounded-2xl shadow-lg p-6 mb-6 lg:mb-0">

            <h3 className="text-xl font-bold text-gray-900 mb-6 hidden lg:block border-b border-gray-200 pb-4">
                Categories
            </h3>
            
            <CategoriesMobileLinks categories={categories} />
            <CategoriesDesktopLinks categories={categories} />
            
        </nav>
    )
}