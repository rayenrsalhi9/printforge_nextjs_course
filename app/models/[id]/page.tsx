import { getModelById } from "@/app/lib/models"
import type { ModelDetailsProps } from "@/app/types"
import Link from "next/link"
import Image from "next/image"
import HeroImage from '@/public/hero.png'
import { FaHeart } from "react-icons/fa6"

export default async function ModelDetails({params}:ModelDetailsProps) {

    const {id} = await params
    const model = await getModelById(Number(id))

    return (
       <main className="px-6 py-12 md:px-12 lg:px-20 min-h-[calc(100vh-105px)]">
            <div className="max-w-6xl mx-auto">
                {/* Back Navigation */}
                <Link 
                    href="/models" 
                    className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium mb-8 transition-colors"
                >
                    ← Back to models
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image Section */}
                    <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-xl">
                        <Image 
                            src={HeroImage} 
                            alt={model.name} 
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            priority
                        />
                    </div>

                    {/* Content Section */}
                    <div className="flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                            <span className="px-4 py-2 bg-indigo-100 text-indigo-800 text-sm font-medium rounded-full">
                                {model.category}
                            </span>
                            <div className="flex items-center gap-2">
                                <FaHeart className="w-6 h-6 text-red-500" />
                                <span className="font-semibold text-gray-900">{model.likes} likes</span>
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                            {model.name}
                        </h1>

                        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                            {model.description}
                        </p>

                        <div className="bg-gray-50 rounded-xl p-6 mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Model Details</h2>
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Added on:</span>
                                    <span className="font-medium text-gray-900">{new Date(model.dateAdded).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button className="flex-1 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all">
                                Download Model
                            </button>
                            <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-indigo-600 hover:text-indigo-600 transition-all">
                                Share
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}