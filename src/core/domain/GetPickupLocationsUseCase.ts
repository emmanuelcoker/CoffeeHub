import { PickupLocation } from "@/src/models/PickupLocation"
import { Result } from "../network/ApiResponse"
import { PickupRepository } from "../data/repository/pickup/PickupRepository"

export class GetPickupLocationsUseCase {
    constructor(private repository: PickupRepository) {}

    async execute(): Promise<Result<PickupLocation[]>> {
        const result = await this.repository.getPickupLocations()
        if (result.kind === 'error') return result
        if (!result.data.status) {
            return { kind: 'error', error: { message: result.data.message || 'Failed to fetch pickup locations', title: 'Error' } }
        }
        return { kind: 'success', data: result.data.data }
    }
}
