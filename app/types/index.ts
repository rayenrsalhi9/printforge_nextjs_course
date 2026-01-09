export type RootLayoutProps = Readonly<{children: React.ReactNode}>

export type ModelDetailsProps = { 
  params: { id: string } 
}

export type CategoryProps = {
  searchParams: Promise<{ search?: string | undefined }>
}

export type CategoryModelsProps = {
  params: { slug: string }
  searchParams: Promise<{ search?: string | undefined }>
}

export type ModelsGridProps = { 
  title: string
  models: Model[] 
}

export type CategoriesLinksProps = {
  categories: Category[]
}

export type Model = {
  id: number
  name: string
  description: string
  likes: number
  category: string
  dateAdded: string
  image: string
}

export type Category = {
  displayName: string
  slug: string
}