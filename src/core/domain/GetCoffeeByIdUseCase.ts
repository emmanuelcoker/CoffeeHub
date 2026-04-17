import { Coffee, CoffeeRepository } from "../data/repository/product/CoffeeRepository";

export class GetCoffeeByIdUseCase {
    constructor(private coffeeRepository: CoffeeRepository) {}

    async execute(id: string): Promise<Coffee | null> {
        return await this.coffeeRepository.getCoffeeById(id)
    }
}