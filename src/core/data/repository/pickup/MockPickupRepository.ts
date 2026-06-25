import { PickupLocation } from "@/src/models/PickupLocation"
import { PickupRepository } from "./PickupRepository"
import { ApiResponse, Result } from "@/src/core/network/ApiResponse"

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

class MockPickupRepository implements PickupRepository {
    async getPickupLocations(): Promise<Result<ApiResponse<PickupLocation[]>>> {
        await delay(1000)
        const locations: PickupLocation[] = [
            {
                id: '1',
                name: 'CoffeeHub Downtown',
                address: '123 Main Street, Downtown',
                distance: '0.5 km'
            },
            {
                id: '2',
                name: 'CoffeeHub Central Park',
                address: '456 Park Avenue, Central',
                distance: '1.2 km'
            },
            {
                id: '3',
                name: 'CoffeeHub Westside',
                address: '789 West Blvd, Westside',
                distance: '2.0 km'
            },
            {
                id: '4',
                name: 'CoffeeHub University',
                address: '321 Campus Road, University District',
                distance: '3.1 km'
            },
            {
                id: '5',
                name: 'CoffeeHub Airport',
                address: '555 Terminal Drive, Airport',
                distance: '5.4 km'
            },
            {
                id: '6',
                name: 'CoffeeHub Riverside',
                address: '88 River Walk, Riverside',
                distance: '6.0 km'
            },
            {
                id: '7',
                name: 'CoffeeHub Mall Plaza',
                address: '200 Shopping Lane, Mall Plaza',
                distance: '7.3 km'
            },
            {
                id: '8',
                name: 'CoffeeHub Seaside',
                address: '12 Ocean Drive, Seaside',
                distance: '8.5 km'
            },
            {
                id: '9',
                name: 'CoffeeHub Hilltop',
                address: '900 Summit Road, Hilltop',
                distance: '9.2 km'
            },
            {
                id: '10',
                name: 'CoffeeHub Industrial',
                address: '45 Factory Street, Industrial Park',
                distance: '10.0 km'
            }
        ]
        return { kind: 'success', data: { status: true, message: 'Success', data: locations } }
    }
}

export default MockPickupRepository
