import { CoffeeCategory } from "./CoffeeCategory";

export interface Coffee {
    id: string,
    title: string,
    description: string,
    price: number,
    image: string,
    category: CoffeeCategory,
    stars: number,
}
