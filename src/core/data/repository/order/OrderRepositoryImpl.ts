import { Order, PlaceOrderRequest } from "@/src/models/Order"
import { OrderRepository } from "./OrderRepository"
import { ApiResponse, Result } from "@/src/core/network/ApiResponse"
import { ApiRequestFlow } from "@/src/core/network/ApiRequestFlow"
import { authApi } from "@/src/core/network/ApiClient"
import { OrderEndpoints } from "@/src/core/network/ApiEndpoints"

class OrderRepositoryImpl implements OrderRepository {
    async getOrders(): Promise<Result<ApiResponse<Order[]>>> {
        return ApiRequestFlow<Order[]>(() =>
            authApi.get(OrderEndpoints.GET_ALL)
        )
    }

    async placeOrder(request: PlaceOrderRequest): Promise<Result<ApiResponse<Order>>> {
        return ApiRequestFlow<Order>(() =>
            authApi.post(OrderEndpoints.PLACE, request)
        )
    }
}

export default OrderRepositoryImpl
