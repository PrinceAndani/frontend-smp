from typing import Dict, List
from models import Product, Category, CartItem, OrderItem, Order
from datetime import datetime

products_db: Dict[int, Product] = {}
categories_db: Dict[int, Category] = {}
cart_db: Dict[int, CartItem] = {}
orders_db: Dict[int, Order] = {}

counters = {
    "product": 1,
    "category": 1,
    "order": 1
}


def get_next_id(entity: str) -> int:
    id = counters[entity]
    counters[entity] += 1
    return id


def calculate_cart_total() -> float:
    total = 0.0
    for item in cart_db.values():
        product = products_db.get(item.product_id)
        if product:
            total += product.price * item.quantity
    return round(total, 2)


def cart_to_order_items() -> List[OrderItem]:
    items = []
    for item in cart_db.values():
        product = products_db.get(item.product_id)
        if product:
            items.append(OrderItem(
                product_id=item.product_id,
                quantity=item.quantity,
                price_at_purchase=product.price
            ))
    return items