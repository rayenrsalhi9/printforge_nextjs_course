import { getAllModels } from '@/app/lib/models'
import ModelCard from '@/app/components/ModelCard'

export default async function Models() {

  const models = await getAllModels()

  return (
    <main className="px-6 py-12 md:px-12 lg:px-20 min-h-[calc(100vh-105px)]">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900 mb-4">
          Discover Amazing Models
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
          Explore our collection of high-quality 3D printable models created by talented designers from around the world.
        </p>
      </section>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {models.map((model) => (
          <ModelCard key={model.id} model={model} />
        ))}
      </div>
    </main>
  );
}
