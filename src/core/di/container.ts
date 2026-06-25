// di/container.ts
import MockCoffeeRepository from '@/src/core/data/repository/product/MockCoffeeRepository'
import CoffeeRepositoryImpl from '@/src/core/data/repository/product/CoffeeRepositoryImpl'
import { MockAuthRepository } from '@/src/core/data/repository/auth/MockAuthRepository'
import { AuthRepositoryImpl } from '@/src/core/data/repository/auth/AuthRepositoryImpl'
import MockPickupRepository from '@/src/core/data/repository/pickup/MockPickupRepository'
import PickupRepositoryImpl from '@/src/core/data/repository/pickup/PickupRepositoryImpl'
import MockOrderRepository from '@/src/core/data/repository/order/MockOrderRepository'
import OrderRepositoryImpl from '@/src/core/data/repository/order/OrderRepositoryImpl'
import { GetCoffeesUseCase } from '../domain/GetCoffeeUseCase'
import { GetCoffeeCategoriesUseCase } from '../domain/GetCoffeeCategoryUseCase'
import { GetCoffeeByIdUseCase } from '../domain/GetCoffeeByIdUseCase'
import { LoginUseCase } from '../domain/auth/LoginUseCase'
import { CreateProfileUseCase } from '../domain/auth/CreateProfileUseCase'
import { GetPickupLocationsUseCase } from '../domain/GetPickupLocationsUseCase'
import { GetOrdersUseCase } from '../domain/GetOrdersUseCase'
import { PlaceOrderUseCase } from '../domain/PlaceOrderUseCase'

const USE_MOCK = true

const coffeeRepository = USE_MOCK
    ? new MockCoffeeRepository()
    : new CoffeeRepositoryImpl()

const authRepository = USE_MOCK
    ? new MockAuthRepository()
    : new AuthRepositoryImpl()

const pickupRepository = USE_MOCK
    ? new MockPickupRepository()
    : new PickupRepositoryImpl()

const orderRepository = USE_MOCK
    ? new MockOrderRepository()
    : new OrderRepositoryImpl()

export const container = {

  getCoffeesUseCase: new GetCoffeesUseCase(coffeeRepository),

  getCoffeeCategoriesUseCase: new GetCoffeeCategoriesUseCase(coffeeRepository),

  getCoffeeByIdUseCase: new GetCoffeeByIdUseCase(coffeeRepository),

  loginUseCase: new LoginUseCase(authRepository),

  createProfileUseCase: new CreateProfileUseCase(authRepository),

  getPickupLocationsUseCase: new GetPickupLocationsUseCase(pickupRepository),

  getOrdersUseCase: new GetOrdersUseCase(orderRepository),

  placeOrderUseCase: new PlaceOrderUseCase(orderRepository)
}
