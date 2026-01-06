import { getAllModels } from '@/app/lib/models'
import ModelsGrid from '../components/ModelsGrid'

export default async function Models() {
  const models = await getAllModels()
  return <ModelsGrid title="Our Models" models={models} />
}
