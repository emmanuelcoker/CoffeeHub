import { AuthRepository } from "../../data/repository/auth/AuthRepository";
import { Result } from "../../network/ApiResponse";
import { CreateUserRequest } from "@/src/models/auth/CreateUserRequest";
import { LoginResponse } from "@/src/models/auth/LoginResponse";

export class CreateProfileUseCase {
    constructor(private authRepository: AuthRepository) {}

    async execute(request: CreateUserRequest): Promise<Result<LoginResponse>> {
        const result = await this.authRepository.createProfile(request);

        if (result.kind === 'error') {
            return result;
        }

        if (!result.data.status) {
            return { kind: 'error', error: { message: result.data.message || 'Failed to create profile', title: 'Error' } };
        }

        return { kind: 'success', data: result.data.data };
    }
}
