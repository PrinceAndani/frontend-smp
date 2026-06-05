from fastapi import APIRouter, HTTPException
from models import Category, CategoryCreate
from database import categories_db, get_next_id

router = APIRouter(prefix="/categories", tags=["Categories"])


@router.get("/", response_model=list[Category])
def get_categories():
    return list(categories_db.values())


@router.post("/", response_model=Category, status_code=201)
def create_category(data: CategoryCreate):
    for cat in categories_db.values():
        if cat.name.lower() == data.name.lower():
            raise HTTPException(status_code=400, detail="Category already exists")
    category_id = get_next_id("category")
    category = Category(id=category_id, **data.model_dump())
    categories_db[category_id] = category
    return category