// di/container.ts
import { CoffeeRepository } from '@/src/core/data/repository/product/CoffeeRepository'
import MockCoffeeRepository from '@/src/core/data/repository/product/MockCoffeeRepository'
import CoffeeRepositoryImpl from '@/src/core/data/repository/product/CoffeeRepositoryImpl'
import { GetCoffeesUseCase } from '../domain/GetCoffeeUseCase'
import { GetCoffeeCategoriesUseCase } from '../domain/GetCoffeeCategoryUseCase'
import { GetCoffeeByIdUseCase } from '../domain/GetCoffeeByIdUseCase'

const USE_MOCK = true

export const container = {
  coffeeRepository: USE_MOCK
    ? new MockCoffeeRepository()
    : new CoffeeRepositoryImpl(),

  getCoffeesUseCase: new GetCoffeesUseCase(USE_MOCK ? new MockCoffeeRepository() : new CoffeeRepositoryImpl()),

  getCoffeeCategoriesUseCase: new GetCoffeeCategoriesUseCase(USE_MOCK ? new MockCoffeeRepository() : new CoffeeRepositoryImpl()),

  getCoffeeByIdUseCase: new GetCoffeeByIdUseCase(USE_MOCK ? new MockCoffeeRepository() : new CoffeeRepositoryImpl())
}
