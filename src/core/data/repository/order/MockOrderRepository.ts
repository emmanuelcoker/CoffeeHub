import { Order, OrderStatus, PlaceOrderRequest } from "@/src/models/Order"
import { OrderRepository } from "./OrderRepository"
import { ApiResponse, Result } from "@/src/core/network/ApiResponse"

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const mockOrders: Order[] = [
    // {
    //     id: '1',
    //     coffeeId: '1',
    //     coffeeTitle: 'Caffe Mocha',
    //     coffeeImage: require('../../../../../assets/img/mocha.png'),
    //     size: 'M',
    //     quantity: 2,
    //     price: 2.50,
    //     totalPrice: 5.00,
    //     deliveryType: 'home_delivery',
    //     deliveryAddress: '123 Main Street, Downtown',
    //     status: 'preparing',
    //     createdAt: '2026-05-11T10:30:00Z'
    // },
    // {
    //     id: '2',
    //     coffeeId: '2',
    //     coffeeTitle: 'Flat White',
    //     coffeeImage: require('../../../../../assets/img/flatwhite.png'),
    //     size: 'L',
    //     quantity: 1,
    //     price: 3.00,
    //     totalPrice: 3.00,
    //     deliveryType: 'pickup',
    //     pickupLocation: 'CoffeeHub Central Park',
    //     status: 'ready',
    //     createdAt: '2026-05-11T09:15:00Z'
    // },
    // {
    //     id: '3',
    //     coffeeId: '3',
    //     coffeeTitle: 'Cappuccino Classic',
    //     coffeeImage: require('../../../../../assets/img/caffee.png'),
    //     size: 'S',
    //     quantity: 1,
    //     price: 3.50,
    //     totalPrice: 3.50,
    //     deliveryType: 'home_delivery',
    //     deliveryAddress: '456 Park Avenue',
    //     status: 'delivered',
    //     createdAt: '2026-05-10T14:00:00Z'
    // },
    // {
    //     id: '4',
    //     coffeeId: '4',
    //     coffeeTitle: 'Americano',
    //     coffeeImage: require('../../../../../assets/img/americano.png'),
    //     size: 'M',
    //     quantity: 3,
    //     price: 2.00,
    //     totalPrice: 6.00,
    //     deliveryType: 'pickup',
    //     pickupLocation: 'CoffeeHub Downtown',
    //     status: 'pending',
    //     createdAt: '2026-05-11T11:00:00Z'
    // },
    // {
    //     id: '5',
    //     coffeeId: '5',
    //     coffeeTitle: 'Mocha',
    //     coffeeImage: require('../../../../../assets/img/mocha.png'),
    //     size: 'L',
    //     quantity: 1,
    //     price: 2.00,
    //     totalPrice: 2.00,
    //     deliveryType: 'home_delivery',
    //     deliveryAddress: '789 West Blvd',
    //     status: 'cancelled',
    //     createdAt: '2026-05-09T16:30:00Z'
    // }
]

let nextId = 6

class MockOrderRepository implements OrderRepository {
    private orders: Order[] = [...mockOrders]

    async getOrders(): Promise<Result<ApiResponse<Order[]>>> {
        await delay(1000)
        return { kind: 'success', data: { status: true, message: 'Success', data: this.orders } }
    }

    async placeOrder(request: PlaceOrderRequest): Promise<Result<ApiResponse<Order>>> {
        await delay(1500)
        const newOrder: Order = {
            id: String(nextId++),
            coffeeId: request.coffeeId,
            coffeeTitle: 'Coffee',
            coffeeImage: require('../../../../../assets/img/default.png'),
            size: request.size,
            quantity: request.quantity,
            price: 3.00,
            totalPrice: 3.00 * request.quantity,
            deliveryType: request.deliveryType,
            deliveryAddress: request.deliveryAddress,
            pickupLocation: request.pickupLocationId,
            note: request.note,
            status: 'pending',
            createdAt: new Date().toISOString()
        }
        this.orders.unshift(newOrder)
        return { kind: 'success', data: { status: true, message: 'Order placed successfully', data: newOrder } }
    }
}

export default MockOrderRepository
