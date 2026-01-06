import type { ModelsGridProps } from "@/app/types";
import ModelCard from "@/app/components/ModelCard";

export default function ModelsGrid({title,models}: ModelsGridProps) {
  return (
    <main className="px-6 py-12 md:px-12 lg:px-20 min-h-[calc(100vh-105px)]">
        <section className="mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-gray-900 mb-4">
                {title}
            </h1>
        </section>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {models.map((model) => 
                <ModelCard key={model.id} model={model} />
            )}
        </div>
    </main>
  )
}
