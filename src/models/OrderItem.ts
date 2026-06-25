interface OrderItem {
    coffeeId?: string,
    size?: string,
    price?: number,
    quantity?: number,
    deliveryAddress?: string,
    deliveryType?: 'home_delivery' | 'pickup',
    note?: string
}


export default OrderItem