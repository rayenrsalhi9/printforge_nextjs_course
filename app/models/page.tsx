import { getAllModels } from '@/app/lib/models'
import ModelsGrid from '@/app/components/ModelsGrid'

export default async function Models() {

  const models = await getAllModels()

  return (
    <main className="px-6 py-12 md:px-12 lg:px-20 min-h-[calc(100vh-105px)]">
      <ModelsGrid 
        models={models}  
        title="Discover Amazing Models"
        description="Explore our collection of high-quality 3D printable models created by talented designers from around the world."
      />
    </main>
  );
}
