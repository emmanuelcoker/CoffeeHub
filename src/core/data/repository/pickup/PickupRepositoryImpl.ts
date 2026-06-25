import { PickupLocation } from "@/src/models/PickupLocation"
import { PickupRepository } from "./PickupRepository"
import { ApiResponse, Result } from "@/src/core/network/ApiResponse"
import { ApiRequestFlow } from "@/src/core/network/ApiRequestFlow"
import { authApi } from "@/src/core/network/ApiClient"
import { PickupEndpoints } from "@/src/core/network/ApiEndpoints"

class PickupRepositoryImpl implements PickupRepository {
    async getPickupLocations(): Promise<Result<ApiResponse<PickupLocation[]>>> {
        return ApiRequestFlow<PickupLocation[]>(() =>
            authApi.get(PickupEndpoints.GET_LOCATIONS)
        )
    }
}

export default PickupRepositoryImpl
