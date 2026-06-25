import { Coffee } from "@/src/models/Coffee";
import { CoffeeCategory } from "@/src/models/CoffeeCategory";
import { ApiResponse, Result } from "@/src/core/network/ApiResponse";


export interface CoffeeRepository {
    getCoffees(): Promise<Result<ApiResponse<Coffee[]>>>;

    getCoffeeCategories(): Promise<Result<ApiResponse<CoffeeCategory[]>>>;

    getCoffeeById(id: string): Promise<Result<ApiResponse<Coffee>>>;
}