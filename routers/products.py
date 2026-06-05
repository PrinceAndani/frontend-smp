from fastapi import APIRouter, HTTPException
from models import Product, ProductCreate
from database import products_db, categories_db, get_next_id

router = APIRouter(prefix="/products", tags=["Products"])


@router.get("/", response_model=list[Product])
def get_products():
    return list(products_db.values())


@router.get("/{product_id}", response_model=Product)
def get_product(product_id: int):
    product = products_db.get(product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product


@router.post("/", response_model=Product, status_code=201)
def create_product(data: ProductCreate):
    if data.category_id not in categories_db:
        raise HTTPException(status_code=404, detail="Category not found")
    product_id = get_next_id("product")
    product = Product(id=product_id, **data.model_dump())
    products_db[product_id] = product
    return product


@router.put("/{product_id}", response_model=Product)
def update_product(product_id: int, data: ProductCreate):
    if product_id not in products_db:
        raise HTTPException(status_code=404, detail="Product not found")
    if data.category_id not in categories_db:
        raise HTTPException(status_code=404, detail="Category not found")
    updated = Product(id=product_id, **data.model_dump())
    products_db[product_id] = updated
    return updated


@router.delete("/{product_id}", status_code=204)
def delete_product(product_id: int):
    if product_id not in products_db:
        raise HTTPException(status_code=404, detail="Product not found")
    del products_db[product_id]