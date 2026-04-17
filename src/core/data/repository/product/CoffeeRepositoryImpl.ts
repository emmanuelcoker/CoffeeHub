import { Coffee, CoffeeCategory, CoffeeRepository } from "./CoffeeRepository";

class CoffeeRepositoryImpl implements CoffeeRepository {
  async getCoffees (): Promise<Coffee[]> {
    // Real API call
    return []
  }

  async getCoffeeCategories (): Promise<CoffeeCategory[]> {
    // Real API call
    return []
  }

  async getCoffeeById (id: string): Promise<Coffee | null> {
    // Real API call
    return null
  }
}


export default CoffeeRepositoryImpl