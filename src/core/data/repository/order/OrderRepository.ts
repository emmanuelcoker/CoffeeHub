import { Order, PlaceOrderRequest } from "@/src/models/Order"
import { ApiResponse, Result } from "@/src/core/network/ApiResponse"

export interface OrderRepository {
    getOrders(): Promise<Result<ApiResponse<Order[]>>>
    placeOrder(request: PlaceOrderRequest): Promise<Result<ApiResponse<Order>>>
}
