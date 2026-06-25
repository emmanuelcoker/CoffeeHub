import { PickupLocation } from "@/src/models/PickupLocation"
import { ApiResponse, Result } from "@/src/core/network/ApiResponse"

export interface PickupRepository {
    getPickupLocations(): Promise<Result<ApiResponse<PickupLocation[]>>>
}
