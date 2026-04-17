import { useQuery } from "@tanstack/react-query"
import { container } from "../core/di/container"

export const useCoffeeCategories = () => {
    return useQuery({
        queryKey: ['coffeeCategories'],
        queryFn: async () => container.getCoffeeCategoriesUseCase.execute()
    })
}

export const useCoffees = () => {
    return useQuery({
        queryKey: ['coffees'],
        queryFn: async () => container.getCoffeesUseCase.execute()
    })
}

export const useCoffeeById = (id: string) => {
    return useQuery({
        queryKey: ['coffee', id],
        queryFn: async () => container.getCoffeeByIdUseCase.execute(id)
    })
}