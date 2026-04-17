import { CoffeeRepository } from "../data/repository/product/CoffeeRepository";

export class GetCoffeeCategoriesUseCase {
    constructor(private repository: CoffeeRepository) {}

    async execute() {
        return this.repository.getCoffeeCategories()
    }
}