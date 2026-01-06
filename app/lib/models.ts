import models from '@/app/data/models.json'

export async function getAllModels() {
    return models
}

export async function getModelById(id: number) {
    const model = models.find((model) => model.id === id)
    if (!model) {
        throw new Error('Model not found')
    }
    return model
}