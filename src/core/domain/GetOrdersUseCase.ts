import { Order } from "@/src/models/Order"
import { Result } from "../network/ApiResponse"
import { OrderRepository } from "../data/repository/order/OrderRepository"

export class GetOrdersUseCase {
    constructor(private repository: OrderRepository) {}

    async execute(): Promise<Result<Order[]>> {
        const result = await this.repository.getOrders()
        if (result.kind === 'error') return result
        if (!result.data.status) {
            return { kind: 'error', error: { message: result.data.message || 'Failed to fetch orders', title: 'Error' } }
        }
        return { kind: 'success', data: result.data.data }
    }
}
