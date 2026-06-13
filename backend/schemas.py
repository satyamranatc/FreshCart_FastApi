from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import List, Optional
from datetime import datetime

# --- CATEGORY SCHEMAS ---
class CategoryBase(BaseModel):
    name: str
    icon: str

class CategoryCreate(CategoryBase):
    pass

class Category(CategoryBase):
    id: int

    model_config = ConfigDict(from_attributes=True)


# --- PRODUCT SCHEMAS ---
class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float = Field(..., gt=0)
    unit: str
    image_url: Optional[str] = None
    stock: int = Field(default=0, ge=0)
    category_id: int

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = Field(None, gt=0)
    unit: Optional[str] = None
    image_url: Optional[str] = None
    stock: Optional[int] = Field(None, ge=0)
    category_id: Optional[int] = None

class Product(ProductBase):
    id: int

    model_config = ConfigDict(from_attributes=True)


# --- ORDER ITEM SCHEMAS ---
class OrderItemBase(BaseModel):
    product_id: int
    quantity: int = Field(..., gt=0)

class OrderItemCreate(OrderItemBase):
    pass

class OrderItem(OrderItemBase):
    id: int
    price: float
    product: Product

    model_config = ConfigDict(from_attributes=True)


# --- ORDER SCHEMAS ---
class OrderBase(BaseModel):
    customer_name: str
    customer_email: str
    customer_address: str

class OrderCreate(OrderBase):
    items: List[OrderItemCreate]

class OrderUpdateStatus(BaseModel):
    status: str = Field(..., pattern="^(pending|processing|completed|cancelled)$")

class Order(OrderBase):
    id: int
    total_price: float
    status: str
    created_at: datetime
    items: List[OrderItem]

    model_config = ConfigDict(from_attributes=True)
