from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


class CategoryCreate(BaseModel):
    name: str

class Category(CategoryCreate):
    id: int

    class Config:
        from_attributes = True


class ProductCreate(BaseModel):
    name: str
    description: str
    price: float = Field(gt=0)
    category_id: int
    stock: int = Field(default=0, ge=0)

class Product(ProductCreate):
    id: int

    class Config:
        from_attributes = True


class CartItem(BaseModel):
    product_id: int
    quantity: int = Field(default=1, ge=1)

class Cart(BaseModel):
    items: List[CartItem]
    total: float


class OrderItem(BaseModel):
    product_id: int
    quantity: int
    price_at_purchase: float

class Order(BaseModel):
    id: int
    items: List[OrderItem]
    total: float
    status: str = "pending"
    created_at: datetime