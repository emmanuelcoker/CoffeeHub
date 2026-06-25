import { useMutation } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { container } from "../core/di/container"
import { LoginRequest } from "../models/auth/LoginRequest"
import { CreateUserRequest } from "../models/auth/CreateUserRequest"

const AUTH_TOKEN_KEY = 'auth_token'

export const useLogin = () => {
    return useMutation({
        mutationFn: async (request: LoginRequest) => {
            const result = await container.loginUseCase.execute(request)
            if (result.kind === 'error') {
                throw new Error(result.error.message)
            }
            await AsyncStorage.setItem(AUTH_TOKEN_KEY, result.data.token)
            return result.data
        },
    })
}

export const useCreateProfile = () => {
    return useMutation({
        mutationFn: async (request: CreateUserRequest) => {
            const result = await container.createProfileUseCase.execute(request)
            if (result.kind === 'error') {
                throw new Error(result.error.message)
            }
            await AsyncStorage.setItem(AUTH_TOKEN_KEY, result.data.token)
            return result.data
        },
    })
}

export const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

    useEffect(() => {
        AsyncStorage.getItem(AUTH_TOKEN_KEY).then((token) => {
            setIsAuthenticated(!!token)
        })
    }, [])

    const logout = async () => {
        await AsyncStorage.removeItem(AUTH_TOKEN_KEY)
        setIsAuthenticated(false)
    }

    return { isAuthenticated, logout }
}
