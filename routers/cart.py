from fastapi import APIRouter, HTTPException
from models import Cart, CartItem
from database import cart_db, products_db, calculate_cart_total

router = APIRouter(prefix="/cart", tags=["Cart"])


@router.get("/", response_model=Cart)
def get_cart():
    return Cart(items=list(cart_db.values()), total=calculate_cart_total())


@router.post("/add/{product_id}", response_model=Cart)
def add_to_cart(product_id: int, quantity: int = 1):
    if product_id not in products_db:
        raise HTTPException(status_code=404, detail="Product not found")
    if quantity < 1:
        raise HTTPException(status_code=400, detail="Quantity must be at least 1")
    if product_id in cart_db:
        cart_db[product_id].quantity += quantity
    else:
        cart_db[product_id] = CartItem(product_id=product_id, quantity=quantity)
    return Cart(items=list(cart_db.values()), total=calculate_cart_total())


@router.delete("/remove/{product_id}", response_model=Cart)
def remove_from_cart(product_id: int):
    if product_id not in cart_db:
        raise HTTPException(status_code=404, detail="Product not in cart")
    del cart_db[product_id]
    return Cart(items=list(cart_db.values()), total=calculate_cart_total())