import type { ModelsGridProps } from "@/app/types";
import ModelCard from "@/app/components/ModelCard";
import SearchBox from "./SearchBox";

export default function ModelsGrid({title,models}: ModelsGridProps) {

    if (models.length === 0) {
        return (
            <main className="px-6 md:px-12 lg:px-20 min-h-[calc(100vh-105px)]">
                <section className="mb-4">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-gray-900 mb-4">
                        {title}
                    </h1>
                </section>   
                <p className="text-center text-gray-500">No models found.</p>
            </main>
        )
    }

  return (
    <main className="px-6 md:px-12 lg:px-20 min-h-[calc(100vh-105px)]">
        <section className="mb-4">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-gray-900 mb-4">
                {title}
            </h1>
        </section>   

        <SearchBox />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {models.map((model) => 
                <ModelCard key={model.id} model={model} />
            )}
        </div>
    </main>
  )
}
