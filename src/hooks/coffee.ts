import { useQuery } from "@tanstack/react-query"
import { container } from "../core/di/container"

export const useCoffeeCategories = () => {
    return useQuery({
        queryKey: ['coffeeCategories'],
        queryFn: async () => {
            const result = await container.getCoffeeCategoriesUseCase.execute()
            if (result.kind === 'error') {
                throw new Error(result.error.message)
            }
            return result.data
        }
    })
}

export const useCoffees = () => {
    return useQuery({
        queryKey: ['coffees'],
        queryFn: async () => {
            const result = await container.getCoffeesUseCase.execute()
            if (result.kind === 'error') {
                throw new Error(result.error.message)
            }
            return result.data
        }
    })
}

export const useCoffeeById = (id: string) => {
    return useQuery({
        queryKey: ['coffee', id],
        queryFn: async () => {
            const result = await container.getCoffeeByIdUseCase.execute(id)
            if (result.kind === 'error') {
                throw new Error(result.error.message)
            }
            return result.data
        }
    })
}