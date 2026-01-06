import type { RootLayoutProps } from "../types"
import CategoriesNavbar from "@/app/components/CategoriesNavbar"

export default function ModelsLayout({children}: RootLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <CategoriesNavbar />
          </aside>
          <main className="flex-1">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}