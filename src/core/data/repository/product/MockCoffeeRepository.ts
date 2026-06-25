import { Coffee } from '@/src/models/Coffee'
import { CoffeeRepository } from './CoffeeRepository'
import { CoffeeCategory } from '@/src/models/CoffeeCategory'
import { ApiResponse, Result } from '@/src/core/network/ApiResponse'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

class MockCoffeeRepository implements CoffeeRepository {
  async getCoffees (): Promise<Result<ApiResponse<Coffee[]>>> {
    await delay(1500)
    const coffees: Coffee[] = [
      {
        id: '1',
        title: 'Caffe Mocha',
        description: 'Deep foam Lorem',
        price: 2.5,
        image: require('../../../../../assets/img/mocha.png'),
        category: {
          id: '1',
          title: 'All Coffee'
        },
        stars: 5
      },
      {
        id: '2',
        title: 'Flat White',
        description: 'steamed milk',
        price: 3.0,
        image: require('../../../../../assets/img/flatwhite.png'),
        category: {
          id: '2',
          title: 'Latte'
        },
        stars: 4
      },
      {
        id: '3',
        title: 'Cappuccino Classic',
        description: 'steamed milk and foam',
        price: 3.5,
        image: require('../../../../../assets/img/caffee.png'),
        category: { id: '3', title: 'Cappuccino' },
        stars: 4.5
      },
      {
        id: '4',
        title: 'Americano',
        description: 'Espresso',
        price: 2.0,
        image: require('../../../../../assets/img/americano.png'),
        category: { id: '4', title: 'Americano' },
        stars: 4
      },
       {
        id: '5',
        title: 'Mocha',
        description: 'Espresso',
        price: 2.0,
        image: require('../../../../../assets/img/mocha.png'),
        category: { id: '5', title: 'Mocha' },
        stars: 4
      },
       {
        id: '6',
        title: 'Espresso',
        description: 'Espresso',
        price: 2.0,
        image: require('../../../../../assets/img/caffee.png'),
        category: { id: '6', title: 'Espresso' },
        stars: 4
      }
    ]
    return { kind: 'success', data: { status: true, message: 'Success', data: coffees } }
  }

  async getCoffeeCategories (): Promise<Result<ApiResponse<CoffeeCategory[]>>> {
    await delay(3000)
    const categories: CoffeeCategory[] = [
      { id: '1', title: 'All Coffee' },
      {
        id: '6',
        title: 'Espresso'
      },
      {
        id: '2',
        title: 'Latte'
      },
      {
        id: '3',
        title: 'Cappuccino'
      },
      {
        id: '4',
        title: 'Americano'
      },
      {
        id: '5',
        title: 'Mocha'
      }
    ]
    return { kind: 'success', data: { status: true, message: 'Success', data: categories } }
  }

  async getCoffeeById (id: string): Promise<Result<ApiResponse<Coffee>>> {
    const result = await this.getCoffees()
    if (result.kind === 'error') return result
    const coffee = result.data.data.find(c => c.id === id)
    if (!coffee) {
      return { kind: 'error', error: { message: 'Coffee not found', title: 'Error' } }
    }
    return { kind: 'success', data: { status: true, message: 'Success', data: coffee } }
  }
}

export default MockCoffeeRepository
