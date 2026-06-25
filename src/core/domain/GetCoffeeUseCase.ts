import { Coffee } from "@/src/models/Coffee";
import { Result } from "../network/ApiResponse";
import { CoffeeRepository } from "../data/repository/product/CoffeeRepository";

export class GetCoffeesUseCase {
  constructor(private repository: CoffeeRepository) {}

  async execute(): Promise<Result<Coffee[]>> {
    const result = await this.repository.getCoffees()
    if (result.kind === 'error') return result
    if (!result.data.status) {
      return { kind: 'error', error: { message: result.data.message || 'Failed to fetch coffees', title: 'Error' } }
    }
    return { kind: 'success', data: result.data.data }
  }
}