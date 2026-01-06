export type RootLayoutProps = Readonly<{children: React.ReactNode}>

export type ModelDetailsProps = { 
  params: { id: string } 
}

export type ModelsGridProps = { 
  models: Model[], 
  title: string, 
  description: string 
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