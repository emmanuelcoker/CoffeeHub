import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryClient } from "../app/_layout";
import OrderItem from "../models/OrderItem";
import { PlaceOrderRequest } from "../models/Order";
import { container } from "../core/di/container";


export const saveSelectedItemToStorage = (item: OrderItem) => {
    return queryClient.setQueryData(['selectedItem'], item)
}


export const getSelectedItemFromStorage = (): OrderItem | undefined => {
    return queryClient.getQueryData(['selectedItem'])
}

export const useOrders = () => {
    return useQuery({
        queryKey: ['orders'],
        queryFn: async () => {
            const result = await container.getOrdersUseCase.execute()
            if (result.kind === 'error') {
                throw new Error(result.error.message)
            }
            return result.data
        }
    })
}

export const usePlaceOrder = () => {
    const client = useQueryClient()
    return useMutation({
        mutationFn: async (request: PlaceOrderRequest) => {
            const result = await container.placeOrderUseCase.execute(request)
            if (result.kind === 'error') {
                throw new Error(result.error.message)
            }
            return result.data
        },
        onSuccess: () => {
            client.invalidateQueries({ queryKey: ['orders'] })
        }
    })
}