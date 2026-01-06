import type { CategoryModelsProps } from "@/app/types"

export default async function CategoryModels({params}:CategoryModelsProps) {
    const { slug } = await params
    return (
        <h1>Matching category models will appear here for {slug}</h1>
    )
}