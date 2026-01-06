import categories from "@/app/data/categories.json";
import type { Category } from '../types'

export function getAllCategories(): Category[] {
    return categories
}

export function getCategoryBySlug(slug: string): Category | undefined {
    const category = categories.find((category) => category.slug === slug)
    if (!category) {
        throw new Error('Category not found')
    }
    return category
}

export function getCategoryDisplayName(slug: string): string {
    const category = getCategoryBySlug(slug)
    if (!category) {
        throw new Error('Category not found')
    }
    return category.displayName
}