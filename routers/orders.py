from fastapi import APIRouter, HTTPException
from models import Order
from database import orders_db, cart_db, cart_to_order_items, calculate_cart_total, get_next_id
from datetime import datetime

router = APIRouter(prefix="/orders", tags=["Orders"])


@router.post("/", response_model=Order, status_code=201)
def create_order():
    if not cart_db:
        raise HTTPException(status_code=400, detail="Cart is empty")
    order_id = get_next_id("order")
    items = cart_to_order_items()
    order = Order(
        id=order_id,
        items=items,
        total=calculate_cart_total(),
        status="pending",
        created_at=datetime.now()
    )
    orders_db[order_id] = order
    cart_db.clear()
    return order


@router.get("/", response_model=list[Order])
def get_orders():
    return list(orders_db.values())


@router.get("/{order_id}", response_model=Order)
def get_order(order_id: int):
    order = orders_db.get(order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order