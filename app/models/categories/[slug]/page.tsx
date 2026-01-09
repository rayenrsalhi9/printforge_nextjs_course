import type { CategoryModelsProps } from "@/app/types"
import { getModels } from "@/app/lib/models"
import { getCategoryDisplayName } from "@/app/lib/categories"
import ModelsGrid from "@/app/components/ModelsGrid"

export default async function CategoryModels(
    {params, searchParams}:CategoryModelsProps
) {
    const { slug } = await params
    const {search} = await searchParams
    const models = await getModels(slug, search)
    const categoryName = getCategoryDisplayName(slug)
    return (
        <ModelsGrid title={`Results for "${categoryName}" Models`} models={models} />
    )
}