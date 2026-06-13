from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
from contextlib import asynccontextmanager

from .database import engine, Base, get_db
from .models import Category as CategoryModel, Product as ProductModel, Order as OrderModel, OrderItem as OrderItemModel
from .schemas import (
    Category as CategorySchema,
    Product as ProductSchema,
    ProductCreate,
    ProductUpdate,
    Order as OrderSchema,
    OrderCreate,
    OrderUpdateStatus
)
from .seed import seed_db

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create database tables if they do not exist
    Base.metadata.create_all(bind=engine)
    # Seed the database
    seed_db()
    yield

app = FastAPI(
    title="FreshCart Grocery API",
    description="Backend API for the FreshCart Grocery Store",
    version="1.0.0",
    lifespan=lifespan
)

# Enable CORS for frontend communications
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- CATEGORY ENDPOINTS ---

@app.get("/api/categories", response_model=List[CategorySchema])
def get_categories(db: Session = Depends(get_db)):
    return db.query(CategoryModel).all()


# --- PRODUCT ENDPOINTS ---

@app.get("/api/products", response_model=List[ProductSchema])
def get_products(
    category_id: Optional[int] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(ProductModel)
    
    if category_id is not None:
        query = query.filter(ProductModel.category_id == category_id)
        
    if search:
        query = query.filter(ProductModel.name.ilike(f"%{search}%") | ProductModel.description.ilike(f"%{search}%"))
        
    return query.all()

@app.get("/api/products/{product_id}", response_model=ProductSchema)
def get_product(product_id: int, db: Session = Depends(get_db)):
    db_product = db.query(ProductModel).filter(ProductModel.id == product_id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")
    return db_product

@app.post("/api/products", response_model=ProductSchema, status_code=status.HTTP_201_CREATED)
def create_product(product: ProductCreate, db: Session = Depends(get_db)):
    # Verify category exists
    category = db.query(CategoryModel).filter(CategoryModel.id == product.category_id).first()
    if not category:
        raise HTTPException(status_code=400, detail="Invalid category ID")
    
    db_product = ProductModel(**product.model_dump())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

@app.put("/api/products/{product_id}", response_model=ProductSchema)
def update_product(product_id: int, product_update: ProductUpdate, db: Session = Depends(get_db)):
    db_product = db.query(ProductModel).filter(ProductModel.id == product_id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    update_data = product_update.model_dump(exclude_unset=True)
    
    if "category_id" in update_data:
        category = db.query(CategoryModel).filter(CategoryModel.id == update_data["category_id"]).first()
        if not category:
            raise HTTPException(status_code=400, detail="Invalid category ID")
            
    for key, value in update_data.items():
        setattr(db_product, key, value)
        
    db.commit()
    db.refresh(db_product)
    return db_product

@app.delete("/api/products/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_product(product_id: int, db: Session = Depends(get_db)):
    db_product = db.query(ProductModel).filter(ProductModel.id == product_id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    db.delete(db_product)
    db.commit()
    return None


# --- ORDER ENDPOINTS ---

@app.get("/api/orders", response_model=List[OrderSchema])
def get_orders(db: Session = Depends(get_db)):
    # Return newest orders first
    return db.query(OrderModel).order_by(OrderModel.created_at.desc()).all()

@app.post("/api/orders", response_model=OrderSchema, status_code=status.HTTP_201_CREATED)
def create_order(order_data: OrderCreate, db: Session = Depends(get_db)):
    if not order_data.items:
        raise HTTPException(status_code=400, detail="Order must contain at least one item")
        
    # Start a transaction block
    try:
        total_price = 0.0
        order_items = []
        
        # Verify inventory and calculate total price
        for item in order_data.items:
            product = db.query(ProductModel).filter(ProductModel.id == item.product_id).with_for_update().first()
            if not product:
                raise HTTPException(status_code=404, detail=f"Product with ID {item.product_id} not found")
                
            if product.stock < item.quantity:
                raise HTTPException(
                    status_code=400, 
                    detail=f"Insufficient stock for {product.name}. Available: {product.stock}, Requested: {item.quantity}"
                )
                
            # Decrement stock
            product.stock -= item.quantity
            item_total_price = product.price * item.quantity
            total_price += item_total_price
            
            # Create OrderItem object
            order_items.append(
                OrderItemModel(
                    product_id=product.id,
                    quantity=item.quantity,
                    price=product.price
                )
            )
            
        # Create Order
        db_order = OrderModel(
            customer_name=order_data.customer_name,
            customer_email=order_data.customer_email,
            customer_address=order_data.customer_address,
            total_price=round(total_price, 2),
            status="pending"
        )
        db.add(db_order)
        db.flush()  # Generate order ID
        
        # Link items and commit
        for item in order_items:
            item.order_id = db_order.id
            db.add(item)
            
        db.commit()
        db.refresh(db_order)
        return db_order
        
    except HTTPException as e:
        db.rollback()
        raise e
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred during order creation: {str(e)}")

@app.put("/api/orders/{order_id}/status", response_model=OrderSchema)
def update_order_status(order_id: int, status_update: OrderUpdateStatus, db: Session = Depends(get_db)):
    db_order = db.query(OrderModel).filter(OrderModel.id == order_id).first()
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")
        
    db_order.status = status_update.status
    db.commit()
    db.refresh(db_order)
    return db_order
