import { CoffeeCategory } from "@/src/models/CoffeeCategory";
import { Result } from "../network/ApiResponse";
import { CoffeeRepository } from "../data/repository/product/CoffeeRepository";

export class GetCoffeeCategoriesUseCase {
    constructor(private repository: CoffeeRepository) {}

    async execute(): Promise<Result<CoffeeCategory[]>> {
        const result = await this.repository.getCoffeeCategories()
        if (result.kind === 'error') return result
        if (!result.data.status) {
            return { kind: 'error', error: { message: result.data.message || 'Failed to fetch categories', title: 'Error' } }
        }
        return { kind: 'success', data: result.data.data }
    }
}