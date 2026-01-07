import type { CategoryModelsProps } from "@/app/types"
import { getModels } from "@/app/lib/models"
import { getCategoryDisplayName } from "@/app/lib/categories"
import ModelsGrid from "@/app/components/ModelsGrid"

export default async function CategoryModels({params}:CategoryModelsProps) {
    const { slug } = await params
    const models = await getModels(slug)
    const categoryName = getCategoryDisplayName(slug)
    return (
        <ModelsGrid title={`Results for "${categoryName}" Models`} models={models} />
    )
}