import type { RootLayoutProps } from "../types"

export default function ModelsLayout({children}: RootLayoutProps) {
  return (
    <div className="container mx-auto px-4">
        {children}   
    </div>
  )
}