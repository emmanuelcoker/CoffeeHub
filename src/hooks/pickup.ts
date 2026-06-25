import { useQuery } from "@tanstack/react-query"
import { container } from "../core/di/container"

export const usePickupLocations = () => {
    return useQuery({
        queryKey: ['pickupLocations'],
        queryFn: async () => {
            const result = await container.getPickupLocationsUseCase.execute()
            if (result.kind === 'error') {
                throw new Error(result.error.message)
            }
            return result.data
        }
    })
}
