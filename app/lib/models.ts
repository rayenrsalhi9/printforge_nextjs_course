import models from '@/app/data/models.json'
import type { Model } from '../types'

export async function getModels(category = '', search = ''): Promise<Model[]> {
    let modelsArr = models
    if (category) {
        modelsArr = models.filter((model) => model.category === category)
    }
    if (search) {
        modelsArr = modelsArr.filter((model) => 
            model.name.toLowerCase().includes(search.toLowerCase()) 
        || model.description.toLowerCase().includes(search.toLowerCase())
    )
    }
    return modelsArr
}

export async function getModelById(id: number) {
    const model = models.find((model) => model.id === id)
    if (!model) {
        throw new Error('Model not found')
    }
    return model
}