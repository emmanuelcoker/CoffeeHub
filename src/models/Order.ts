export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled'

export interface Order {
    id: string
    coffeeId: string
    coffeeTitle: string
    coffeeImage: any
    size: string
    quantity: number
    price: number
    totalPrice: number
    deliveryType: 'home_delivery' | 'pickup'
    deliveryAddress?: string
    pickupLocation?: string
    note?: string
    status: OrderStatus
    createdAt: string
}

export interface PlaceOrderRequest {
    coffeeId: string
    size: string
    quantity: number
    deliveryType: 'home_delivery' | 'pickup'
    deliveryAddress?: string
    pickupLocationId?: string
    note?: string
}
