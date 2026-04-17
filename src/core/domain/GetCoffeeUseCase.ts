import { CoffeeRepository } from "../data/repository/product/CoffeeRepository";

export class GetCoffeesUseCase {
  constructor(private repository: CoffeeRepository) {}

  async execute() {
    return this.repository.getCoffees()
  }
}