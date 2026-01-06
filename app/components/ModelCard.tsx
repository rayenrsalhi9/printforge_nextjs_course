import type { Model } from "../types";
import Image from "next/image";
import Link from "next/link";
import HeroImage from "@/public/hero.png"
import { FaHeart } from "react-icons/fa6"

export default function ModelCard({ model }: { model: Model }) {
  return (
    <div key={model.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <Link href={`/models/${model.id}`} prefetch={false}>
            <div className="relative w-full h-64">
                <Image 
                src={HeroImage} 
                alt={model.name} 
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
            <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">{model.name}</h2>
                <p className="text-lg text-gray-700 mb-4 line-clamp-3">{model.description}</p>
                <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm font-medium rounded-full">
                    {model.category}
                </span>
                <span className="text-sm text-gray-500">
                    {new Date(model.dateAdded).toLocaleDateString()}
                </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                <FaHeart className="w-5 h-5 text-red-500" />
                <span className="font-medium">{model.likes} likes</span>
                </div>
            </div>
        </Link>
    </div>
  );
}