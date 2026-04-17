import { Coffee, CoffeeCategory, CoffeeRepository } from './CoffeeRepository'

class MockCoffeeRepository implements CoffeeRepository {
  async getCoffees (): Promise<Coffee[]> {
    await new Promise(resolve => setTimeout(resolve, 3000)) // Simulate network delay
    const coffees: Coffee[] = [
      {
        id: '1',
        title: 'Caffe Mocha',
        description: 'Deep foam',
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
    return coffees
  }

  async getCoffeeCategories (): Promise<CoffeeCategory[]> {
    await new Promise(resolve => setTimeout(resolve, 3000)) // Simulate network delay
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
    return categories
  }

  async getCoffeeById (id: string): Promise<Coffee | null> {
    const coffees = await this.getCoffees()
    const coffee = coffees.find(coffee => coffee.id === id)
    return coffee || null
  }
}

export default MockCoffeeRepository
