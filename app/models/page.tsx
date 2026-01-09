import { getModels } from '@/app/lib/models'
import type { CategoryProps } from '../types'
import ModelsGrid from '../components/ModelsGrid'

export default async function Models({searchParams}:CategoryProps) {
    const {search} = await searchParams
    const models = await getModels('', search)
  return <ModelsGrid title="Our Models" models={models} />
}