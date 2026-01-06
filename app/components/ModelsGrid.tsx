import type { ModelsGridProps } from "@/app/types";
import ModelCard from "@/app/components/ModelCard";

export default function ModelsGrid(
    { models, title, description }: ModelsGridProps
) {
  return (
    <>
        <section className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900 mb-4">
                {title}
            </h1>
            <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
                {description}
            </p>
        </section>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {models.map((model) => 
                <ModelCard key={model.id} model={model} />
            )}
        </div>
    </>
  )
}
