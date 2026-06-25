import { Order, PlaceOrderRequest } from "@/src/models/Order"
import { Result } from "../network/ApiResponse"
import { OrderRepository } from "../data/repository/order/OrderRepository"

export class PlaceOrderUseCase {
    constructor(private repository: OrderRepository) {}

    async execute(request: PlaceOrderRequest): Promise<Result<Order>> {
        const result = await this.repository.placeOrder(request)
        if (result.kind === 'error') return result
        if (!result.data.status) {
            return { kind: 'error', error: { message: result.data.message || 'Failed to place order', title: 'Error' } }
        }
        return { kind: 'success', data: result.data.data }
    }
}
