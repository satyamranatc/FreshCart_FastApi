from sqlalchemy.orm import Session
from .database import SessionLocal, engine, Base
from .models import Category, Product

# Ensure tables are created
Base.metadata.create_all(bind=engine)

def seed_db():
    db = SessionLocal()
    try:
        # Check if database is already seeded
        if db.query(Category).count() > 0:
            print("Database already seeded. Skipping...")
            return

        print("Seeding database...")

        # 1. Create Categories
        categories_data = [
            {"name": "Fruits & Vegetables", "icon": "🍎"},
            {"name": "Dairy & Eggs", "icon": "🥛"},
            {"name": "Bakery & Bread", "icon": "🍞"},
            {"name": "Beverages", "icon": "🧃"},
            {"name": "Snacks & Sweets", "icon": "🍪"},
            {"name": "Meat & Seafood", "icon": "🥩"}
        ]

        categories_map = {}
        for cat_info in categories_data:
            cat = Category(name=cat_info["name"], icon=cat_info["icon"])
            db.add(cat)
            db.flush()  # Populate ID
            categories_map[cat.name] = cat.id

        # 2. Create Products
        products_data = [
            # Fruits & Vegetables
            {
                "name": "Organic Red Apples",
                "description": "Sweet, crisp and delicious organic red gala apples. Grown locally without pesticides.",
                "price": 2.99,
                "unit": "1 kg",
                "image_url": "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop",
                "stock": 50,
                "category_id": categories_map["Fruits & Vegetables"]
            },
            {
                "name": "Fresh Organic Bananas",
                "description": "Rich in potassium, sweet and perfectly ripe organic bananas. Ideal for healthy snacking.",
                "price": 1.49,
                "unit": "1 bunch",
                "image_url": "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop",
                "stock": 75,
                "category_id": categories_map["Fruits & Vegetables"]
            },
            {
                "name": "Fresh Broccoli Crowns",
                "description": "Vibrant green organic broccoli crowns. Rich in fiber, vitamin C, and nutrients.",
                "price": 1.99,
                "unit": "500g",
                "image_url": "https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=600&auto=format&fit=crop",
                "stock": 40,
                "category_id": categories_map["Fruits & Vegetables"]
            },
            {
                "name": "Organic Baby Spinach",
                "description": "Pre-washed, tender organic baby spinach leaves. Perfect for salads and smoothies.",
                "price": 3.49,
                "unit": "250g pack",
                "image_url": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop",
                "stock": 30,
                "category_id": categories_map["Fruits & Vegetables"]
            },

            # Dairy & Eggs
            {
                "name": "Organic Whole Milk",
                "description": "Grade A organic pasteurized whole milk, rich in calcium and fortified with vitamin D.",
                "price": 3.99,
                "unit": "1 Gallon",
                "image_url": "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&auto=format&fit=crop",
                "stock": 25,
                "category_id": categories_map["Dairy & Eggs"]
            },
            {
                "name": "Free-Range Large Brown Eggs",
                "description": "One dozen free-range farm fresh large brown eggs, packed with high-quality protein.",
                "price": 4.49,
                "unit": "12 pcs",
                "image_url": "https://images.unsplash.com/photo-1516448424440-9dbca97779c1?w=600&auto=format&fit=crop",
                "stock": 35,
                "category_id": categories_map["Dairy & Eggs"]
            },
            {
                "name": "Organic Greek Yogurt",
                "description": "Thick, creamy, plain and unsweetened traditional strained Greek yogurt. High in protein.",
                "price": 4.99,
                "unit": "500g",
                "image_url": "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&auto=format&fit=crop",
                "stock": 20,
                "category_id": categories_map["Dairy & Eggs"]
            },
            {
                "name": "Salted Creamery Butter",
                "description": "Rich creamery butter made from sweet cream, lightly salted. Great for baking.",
                "price": 3.29,
                "unit": "250g pack",
                "image_url": "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop",
                "stock": 45,
                "category_id": categories_map["Dairy & Eggs"]
            },

            # Bakery & Bread
            {
                "name": "Artisanal Sourdough Bread",
                "description": "Traditional naturally fermented sourdough bread with a crispy crust and soft, airy crumb.",
                "price": 4.99,
                "unit": "1 loaf",
                "image_url": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop",
                "stock": 15,
                "category_id": categories_map["Bakery & Bread"]
            },
            {
                "name": "All-Butter Croissants",
                "description": "Flaky, golden, and layered French-style pastries made with real creamery butter.",
                "price": 3.79,
                "unit": "4 pack",
                "image_url": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop",
                "stock": 20,
                "category_id": categories_map["Bakery & Bread"]
            },

            # Beverages
            {
                "name": "100% Pure Orange Juice",
                "description": "Never from concentrate orange juice, freshly squeezed with pulp. No added sugar.",
                "price": 4.29,
                "unit": "1.5L bottle",
                "image_url": "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&auto=format&fit=crop",
                "stock": 30,
                "category_id": categories_map["Beverages"]
            },
            {
                "name": "Organic Medium Roast Coffee",
                "description": "Whole bean organic Arabica coffee beans, sourced sustainably. Notes of chocolate and caramel.",
                "price": 9.99,
                "unit": "500g bag",
                "image_url": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop",
                "stock": 25,
                "category_id": categories_map["Beverages"]
            },
            {
                "name": "Premium Green Tea Leaves",
                "description": "Hand-picked pure green tea leaves, rich in antioxidants. Rejuvenating and calming.",
                "price": 5.49,
                "unit": "100g pack",
                "image_url": "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=600&auto=format&fit=crop",
                "stock": 40,
                "category_id": categories_map["Beverages"]
            },

            # Snacks & Sweets
            {
                "name": "Sea Salt Potato Chips",
                "description": "Kettle-cooked thick-cut potato chips dusted with fine sea salt. Crunchy and satisfying.",
                "price": 2.49,
                "unit": "150g bag",
                "image_url": "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop",
                "stock": 60,
                "category_id": categories_map["Snacks & Sweets"]
            },
            {
                "name": "Soft-Baked Chocolate Chip Cookies",
                "description": "Chewy, soft-baked cookies loaded with rich semi-sweet Belgian chocolate chips.",
                "price": 3.99,
                "unit": "200g box",
                "image_url": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&auto=format&fit=crop",
                "stock": 35,
                "category_id": categories_map["Snacks & Sweets"]
            },

            # Meat & Seafood
            {
                "name": "Fresh Atlantic Salmon Fillet",
                "description": "Wild-caught skin-on fresh Atlantic salmon fillet. High in Omega-3 fatty acids.",
                "price": 14.99,
                "unit": "500g",
                "image_url": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop",
                "stock": 15,
                "category_id": categories_map["Meat & Seafood"]
            },
            {
                "name": "Boneless Chicken Breasts",
                "description": "All-natural, skinless, boneless chicken breasts. High protein and ready for grilling.",
                "price": 7.99,
                "unit": "1 kg",
                "image_url": "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&auto=format&fit=crop",
                "stock": 20,
                "category_id": categories_map["Meat & Seafood"]
            }
        ]

        for prod_info in products_data:
            prod = Product(**prod_info)
            db.add(prod)

        db.commit()
        print("Database seeding completed successfully!")
    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_db()
