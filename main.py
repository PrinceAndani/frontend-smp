from fastapi import FastAPI
from routers import products, categories, cart, orders

app = FastAPI(
    title="MiniShop API",
    description="E-Commerce Backend built with FastAPI",
    version="1.0.0"
)

app.include_router(products.router)
app.include_router(categories.router)
app.include_router(cart.router)
app.include_router(orders.router)


@app.get("/", tags=["Health"])
def root():
    return {"status": "ok", "message": "MiniShop API is running"}