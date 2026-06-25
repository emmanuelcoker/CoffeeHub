import { Coffee } from "@/src/models/Coffee";
import { CoffeeRepository } from "./CoffeeRepository";
import { CoffeeCategory } from "@/src/models/CoffeeCategory";
import { ApiResponse, Result } from "@/src/core/network/ApiResponse";
import { ApiRequestFlow } from "@/src/core/network/ApiRequestFlow";
import { authApi } from "@/src/core/network/ApiClient";
import { CoffeeEndpoints } from "@/src/core/network/ApiEndpoints";

class CoffeeRepositoryImpl implements CoffeeRepository {
  async getCoffees(): Promise<Result<ApiResponse<Coffee[]>>> {
    return ApiRequestFlow<Coffee[]>(() =>
      authApi.get(CoffeeEndpoints.GET_ALL)
    );
  }

  async getCoffeeCategories(): Promise<Result<ApiResponse<CoffeeCategory[]>>> {
    return ApiRequestFlow<CoffeeCategory[]>(() =>
      authApi.get(CoffeeEndpoints.GET_CATEGORIES)
    );
  }

  async getCoffeeById(id: string): Promise<Result<ApiResponse<Coffee>>> {
    return ApiRequestFlow<Coffee>(() =>
      authApi.get(CoffeeEndpoints.GET_BY_ID(id))
    );
  }
}

export default CoffeeRepositoryImpl