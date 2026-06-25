import { Coffee } from "@/src/models/Coffee";
import { Result } from "../network/ApiResponse";
import { CoffeeRepository } from "../data/repository/product/CoffeeRepository";

export class GetCoffeeByIdUseCase {
    constructor(private coffeeRepository: CoffeeRepository) {}

    async execute(id: string): Promise<Result<Coffee>> {
        const result = await this.coffeeRepository.getCoffeeById(id)
        if (result.kind === 'error') return result
        if (!result.data.status) {
            return { kind: 'error', error: { message: result.data.message || 'Coffee not found', title: 'Error' } }
        }
        return { kind: 'success', data: result.data.data }
    }
}