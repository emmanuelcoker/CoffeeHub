export interface Coffee {
    id: string,
    title: string,
    description: string,
    price: number,
    image: string,
    category: CoffeeCategory,
    stars: number,
}

export interface CoffeeCategory {
    id: string,
    title: string,
}

export interface CoffeeRepository {
    getCoffees(): Promise<Coffee[]>;

    getCoffeeCategories(): Promise<CoffeeCategory[]>;

    getCoffeeById(id: string): Promise<Coffee | null>;
}