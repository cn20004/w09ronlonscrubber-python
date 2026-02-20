"""
初始化产品数据
"""

import json
from models import db, Product

# 产品数据
PRODUCTS_DATA = [
    {
        "id": 1,
        "name": "RONLON S750 Industrial Vacuum Sweepers",
        "slug": "ronlon-s750",
        "category": "sweeper",
        "type": "ride-on",
        "description": "Professional industrial vacuum sweeper with excellent cleaning performance for large facilities.",
        "long_description": "The RONLON S750 Industrial Vacuum Sweepers are designed for heavy-duty industrial cleaning applications. With powerful suction and efficient dust control, this machine delivers outstanding cleaning results on various floor surfaces.",
        "image": "/static/products/RONLON S750 Industrial Vacuum Sweepers.webp",
        "badge": "Popular",
        "specs": {"Sweeping Width": "750mm", "Working Efficiency": "3000㎡/h", "Hopper Capacity": "80L", "Power": "Electric (Battery)", "Battery Life": "4-5 hours"},
        "features": ["Powerful vacuum suction system", "Dust-free operation", "Easy to operate", "Low maintenance cost", "Compact design for tight spaces"],
        "applications": ["Warehouses", "Factories", "Parking lots", "Workshops"],
        "is_featured": True
    },
    {
        "id": 2,
        "name": "RONLON S210 Automatic Industrial Ride On Electric Street Road Floor Sweeper Machine",
        "slug": "ronlon-s210",
        "category": "sweeper",
        "type": "ride-on",
        "description": "Automatic ride-on electric sweeper for streets and large outdoor areas.",
        "long_description": "The RONLON S210 is an automatic industrial ride-on electric sweeper designed for street and road cleaning. Perfect for municipalities, industrial parks, and large outdoor facilities.",
        "image": "/static/products/RONLON S210 Automatic Industrial Ride On Electric Street Road Floor Sweeper Machine.webp",
        "badge": "Best Seller",
        "specs": {"Sweeping Width": "2100mm", "Working Efficiency": "15000㎡/h", "Hopper Capacity": "300L", "Power": "Electric", "Max Speed": "12km/h"},
        "features": ["Large sweeping width", "High efficiency cleaning", "Zero emissions", "Low noise operation", "Comfortable operator seat"],
        "applications": ["Streets", "Roads", "Industrial parks", "Parking lots"],
        "is_featured": True
    },
    {
        "id": 3,
        "name": "RONLON S770 Industrial Ride-On Floor Sweeper Machine",
        "slug": "ronlon-s770",
        "category": "sweeper",
        "type": "ride-on",
        "description": "Industrial ride-on floor sweeper with excellent maneuverability.",
        "long_description": "The RONLON S770 Industrial Ride-On Floor Sweeper combines power and precision for effective cleaning in industrial environments.",
        "image": "/static/products/RONLON S770 Industrial Ride-On Floor Sweeper Machine.webp",
        "badge": "Compact",
        "specs": {"Sweeping Width": "770mm", "Working Efficiency": "3500㎡/h", "Hopper Capacity": "90L", "Power": "Electric (Battery)"},
        "features": ["Compact ride-on design", "Excellent maneuverability", "Dust control system"],
        "applications": ["Warehouses", "Factories", "Shopping malls"],
        "is_featured": True
    },
    {
        "id": 4,
        "name": "RONLON V20 Ride On Road Sweeper",
        "slug": "ronlon-v20",
        "category": "sweeper",
        "type": "ride-on",
        "description": "Double-brush road sweeper with 1300mm sweeping width, compact and flexible.",
        "long_description": "The RONLON V20 Ride On Road Sweeper features double-brush design with 1300mm sweeping width. Small and flexible with good passability.",
        "image": "/static/products/RONLON V20 Ride On Road Sweeper.webp",
        "badge": "Versatile",
        "specs": {"Sweeping Width": "1300mm", "Working Efficiency": "8000㎡/h", "Hopper Capacity": "150L"},
        "features": ["Double-brush design", "Can enter standard elevators", "Multi-floor cleaning capable"],
        "applications": ["Multi-story buildings", "Shopping malls", "Hotels"],
        "is_featured": True
    },
    {
        "id": 5,
        "name": "RONLON X2000 Industrial Floor Sweepers",
        "slug": "ronlon-x2000",
        "category": "sweeper",
        "type": "ride-on",
        "description": "Multi-functional deep cleaning equipment with optional attachments.",
        "long_description": "The RONLON X2000 is a multi-functional deep cleaning machine with optional attachments like snow brushes and fog cannons.",
        "image": "/static/products/RONLON X2000 Industrial Floor Sweepers.webp",
        "badge": "Heavy Duty",
        "specs": {"Sweeping Width": "2000mm", "Working Efficiency": "20000㎡/h", "Hopper Capacity": "500L"},
        "features": ["Multi-functional attachments", "Wider driving vision", "IoT connectivity option"],
        "applications": ["Airports", "Highways", "Industrial zones"],
        "is_featured": True
    },
    {
        "id": 6,
        "name": "RONLON S2000 Ride-On Outdoor Road Street Floor Sweeping Machine",
        "slug": "ronlon-s2000",
        "category": "sweeper",
        "type": "ride-on",
        "description": "Large capacity outdoor sweeper with multiple attachment options.",
        "long_description": "The RONLON S2000 is designed for large outdoor areas with options for various attachments.",
        "image": "/static/products/RONLON S2000 Ride-On Outdoor Road Street Floor Sweeping Machine.webp",
        "badge": "Professional",
        "specs": {"Sweeping Width": "2000mm", "Working Efficiency": "18000㎡/h", "Hopper Capacity": "450L"},
        "features": ["Multi-functional equipment", "Wide driving vision", "IoT Ready"],
        "applications": ["Streets", "Highways", "Industrial parks"],
        "is_featured": False
    },
    {
        "id": 7,
        "name": "RONLON S1550 Driving Type Road Sweeper Street Cleaning Machine",
        "slug": "ronlon-s1550",
        "category": "sweeper",
        "type": "ride-on",
        "description": "Double-brush road sweeper perfect for street and indoor cleaning.",
        "long_description": "The RONLON S1550 Driving Type Road Sweeper features double-brush design with excellent passability.",
        "image": "/static/products/RONLON S1550 Driving Type Road Sweeper Street Cleaning Machine.webp",
        "badge": "Versatile",
        "specs": {"Sweeping Width": "1550mm", "Working Efficiency": "10000㎡/h", "Hopper Capacity": "200L"},
        "features": ["Double-brush system", "Compact and flexible", "Elevator compatible"],
        "applications": ["Streets", "Shopping malls", "Office buildings"],
        "is_featured": False
    },
    {
        "id": 8,
        "name": "RONLON S1300 Ride On Road Sweeper Driving Floor Sweeper",
        "slug": "ronlon-s1300",
        "category": "sweeper",
        "type": "ride-on",
        "description": "Quick battery replacement, easy maintenance, strong climbing ability.",
        "long_description": "The RONLON S1300 features quick battery replacement and energy-saving motor.",
        "image": "/static/products/RONLON S1300 Ride On Road Sweeper Driving Floor Sweeper.webp",
        "badge": "Efficient",
        "specs": {"Sweeping Width": "1300mm", "Working Efficiency": "8000㎡/h", "Hopper Capacity": "150L"},
        "features": ["Quick battery replacement", "Easy maintenance", "Strong climbing ability"],
        "applications": ["Factories", "Warehouses", "Parking garages"],
        "is_featured": False
    },
    {
        "id": 9,
        "name": "RONLON S700LS Best Quality Hot Selling Driving Type Electric Street Road Floor Sweeper",
        "slug": "ronlon-s700ls",
        "category": "sweeper",
        "type": "ride-on",
        "description": "Best selling electric street sweeper with excellent quality.",
        "long_description": "The RONLON S700LS is a best-selling driving type electric sweeper.",
        "image": "/static/products/RONLON S700LS Best Quality Hot Selling Driving Type Electric Street Road Floor Sweeper.webp",
        "badge": "Best Seller",
        "specs": {"Sweeping Width": "700mm", "Working Efficiency": "3500㎡/h", "Hopper Capacity": "80L"},
        "features": ["Best selling model", "Excellent quality", "Reliable performance"],
        "applications": ["Streets", "Sidewalks", "Small parking lots"],
        "is_featured": True
    },
    {
        "id": 10,
        "name": "RONLON S1300P Industrial Street Cleaning Machine",
        "slug": "ronlon-s1300p",
        "category": "sweeper",
        "type": "ride-on",
        "description": "Industrial street cleaner with quick battery swap and strong climbing ability.",
        "long_description": "The RONLON S1300P Industrial Street Cleaning Machine offers quick battery replacement.",
        "image": "/static/products/RONLON S1300P Industrial Street Cleaning Machine.webp",
        "badge": "Professional",
        "specs": {"Sweeping Width": "1300mm", "Working Efficiency": "8000㎡/h", "Hopper Capacity": "150L"},
        "features": ["Quick battery replacement", "Complete functions", "Low noise operation"],
        "applications": ["Industrial streets", "Factory yards", "Warehouses"],
        "is_featured": False
    },
    {
        "id": 11,
        "name": "RONLON S1800 Ride On Road Sweeper Floor Cleaning Machine",
        "slug": "ronlon-s1800",
        "category": "sweeper",
        "type": "ride-on",
        "description": "Large capacity ride-on sweeper for extensive outdoor areas.",
        "long_description": "The RONLON S1800 Ride On Road Sweeper is designed for large outdoor cleaning operations.",
        "image": "/static/products/RONLON S1800 Ride On Road Sweeper Floor Cleaning Machine.webp",
        "badge": "Heavy Duty",
        "specs": {"Sweeping Width": "1800mm", "Working Efficiency": "15000㎡/h", "Hopper Capacity": "350L"},
        "features": ["Large sweeping width", "High efficiency", "Comfortable cabin"],
        "applications": ["Highways", "Airports", "Industrial parks"],
        "is_featured": False
    },
    {
        "id": 12,
        "name": "RONLON S1550P Industrial Automatic Floor Sweeper",
        "slug": "ronlon-s1550p",
        "category": "sweeper",
        "type": "ride-on",
        "description": "Automatic floor sweeper with double-brush, 1550mm sweeping width.",
        "long_description": "The RONLON S1550P Industrial Automatic Floor Sweeper features double-brush design.",
        "image": "/static/products/RONLON S1550P Industrial Automatic Floor Sweeper.webp",
        "badge": "Automatic",
        "specs": {"Sweeping Width": "1550mm", "Working Efficiency": "12000㎡/h", "Hopper Capacity": "200L"},
        "features": ["Double-brush system", "Automatic operation", "Elevator compatible"],
        "applications": ["Shopping malls", "Factories", "Warehouses"],
        "is_featured": False
    },
    {
        "id": 13,
        "name": "RONLON RLA580 Industrial Ride-On Floor Scrubber Machine",
        "slug": "ronlon-rla580",
        "category": "scrubber",
        "type": "ride-on",
        "description": "Professional ride-on floor scrubber for industrial cleaning applications.",
        "long_description": "The RONLON RLA580 Industrial Ride-On Floor Scrubber is designed for professional industrial cleaning.",
        "image": "/static/products/RONLON-94.webp",
        "badge": "Professional",
        "specs": {"Cleaning Width": "580mm", "Squeegee Width": "920mm", "Solution Tank": "85L", "Recovery Tank": "95L"},
        "features": ["Large water tanks", "Efficient scrubbing", "Comfortable ride"],
        "applications": ["Warehouses", "Factories", "Shopping malls"],
        "is_featured": True
    },
    {
        "id": 14,
        "name": "RONLON RLA580 Industrial Vacuum Scrubbers",
        "slug": "ronlon-rla580-vacuum",
        "category": "scrubber",
        "type": "ride-on",
        "description": "Industrial vacuum scrubber with powerful suction for deep cleaning.",
        "long_description": "The RONLON RLA580 Industrial Vacuum Scrubbers combine scrubbing and vacuuming.",
        "image": "/static/products/RONLON-95.webp",
        "badge": "Deep Clean",
        "specs": {"Cleaning Width": "580mm", "Working Efficiency": "2800㎡/h", "Solution Tank": "85L"},
        "features": ["Powerful vacuum system", "Deep cleaning capability", "Large tank capacity"],
        "applications": ["Industrial floors", "Commercial buildings", "Healthcare facilities"],
        "is_featured": False
    },
    {
        "id": 15,
        "name": "RONLON RLA580 Tile Floor Cleaning Machine",
        "slug": "ronlon-rla580-tile",
        "category": "scrubber",
        "type": "ride-on",
        "description": "Specialized floor scrubber for tile and hard surface cleaning.",
        "long_description": "The RONLON RLA580 Tile Floor Cleaning Machine is specifically designed for tile and hard surface cleaning.",
        "image": "/static/products/RONLON-96.webp",
        "badge": "Tile Specialist",
        "specs": {"Cleaning Width": "580mm", "Squeegee Width": "920mm", "Brush Speed": "180-220rpm"},
        "features": ["Adjustable brush pressure", "Suitable for tiles", "Excellent water recovery"],
        "applications": ["Tile floors", "Restaurants", "Kitchens"],
        "is_featured": False
    },
    {
        "id": 16,
        "name": "RONLON RLA860 Industrial Floor Scrubbers",
        "slug": "ronlon-rla860",
        "category": "scrubber",
        "type": "ride-on",
        "description": "Large capacity floor scrubber with premium components.",
        "long_description": "The RONLON RLA860 features Tianneng lead-acid maintenance-free battery with 4-4.5 hours runtime.",
        "image": "/static/products/RONLON-93.webp",
        "badge": "Premium",
        "specs": {"Cleaning Width": "860mm", "Solution Tank": "145L", "Recovery Tank": "155L"},
        "features": ["Maintenance-free battery", "Imported Amer motor", "Super large water tanks"],
        "applications": ["Large warehouses", "Manufacturing plants", "Distribution centers"],
        "is_featured": True
    },
    {
        "id": 17,
        "name": "Ronlon RLA430 Floor Scrubbing Machine",
        "slug": "ronlon-rla430",
        "category": "scrubber",
        "type": "walk-behind",
        "description": "Compact walk-behind floor scrubber for small to medium areas.",
        "long_description": "The Ronlon RLA430 Floor Scrubbing Machine is a compact walk-behind scrubber.",
        "image": "/static/products/RONLON-86.webp",
        "badge": "Compact",
        "specs": {"Suction Width": "450mm", "Working Width": "430mm", "Wastewater Tank": "6.5L"},
        "features": ["Compact design", "Lightweight", "Easy to operate"],
        "applications": ["Small shops", "Offices", "Restaurants"],
        "is_featured": False
    },
    {
        "id": 18,
        "name": "Mini Floor Cleaning Machine",
        "slug": "mini-floor-cleaning",
        "category": "scrubber",
        "type": "mini",
        "description": "Ultra-compact floor cleaning machine for tight spaces.",
        "long_description": "The Mini Floor Cleaning Machine is perfect for tight spaces and small areas.",
        "image": "/static/products/RONLON-87.webp",
        "badge": "Mini",
        "specs": {"Battery": "36V 10Ah", "Working Efficiency": "1000㎡/h", "Brush Motor": "120W"},
        "features": ["Ultra-compact design", "Stepless speed regulation", "Lightweight"],
        "applications": ["Narrow aisles", "Small rooms", "Bathrooms"],
        "is_featured": False
    },
    {
        "id": 19,
        "name": "RONLON Mini Floor Scrubber",
        "slug": "ronlon-mini-scrubber",
        "category": "scrubber",
        "type": "mini",
        "description": "Battery-powered mini floor scrubber for small area cleaning.",
        "long_description": "The RONLON Mini Floor Scrubber is a battery-powered cleaning solution for small areas.",
        "image": "/static/products/RONLON-88.webp",
        "badge": "Mini",
        "specs": {"Battery": "36V 10Ah", "Working Efficiency": "1000㎡/h", "Brush Motor": "120W"},
        "features": ["Battery operated", "Adjustable brush pressure", "Efficient water recovery"],
        "applications": ["Retail stores", "Small offices", "Cafes"],
        "is_featured": False
    },
    {
        "id": 20,
        "name": "RONLON RLA860 Industrial Automatic Floor Scrubber",
        "slug": "ronlon-rla860-auto",
        "category": "scrubber",
        "type": "ride-on",
        "description": "Automatic floor scrubber with 860mm cleaning width.",
        "long_description": "The RONLON RLA860 Industrial Automatic Floor Scrubber features single-brush design.",
        "image": "/static/products/RONLON-89.webp",
        "badge": "Automatic",
        "specs": {"Cleaning Width": "860mm", "Working Efficiency": "4500㎡/h", "Solution Tank": "145L"},
        "features": ["Automatic operation", "Single-brush design", "Elevator compatible"],
        "applications": ["Multi-story buildings", "Shopping malls", "Hotels"],
        "is_featured": False
    },
]


def init_products():
    """初始化产品数据"""
    for data in PRODUCTS_DATA:
        product = Product(
            id=data['id'],
            name=data['name'],
            slug=data['slug'],
            category=data['category'],
            type=data['type'],
            description=data['description'],
            long_description=data['long_description'],
            image=data['image'],
            badge=data.get('badge'),
            specs=json.dumps(data.get('specs', {})),
            features=json.dumps(data.get('features', [])),
            applications=json.dumps(data.get('applications', [])),
            is_featured=data.get('is_featured', False)
        )
        db.session.add(product)
    
    db.session.commit()
    print(f"✓ 已导入 {len(PRODUCTS_DATA)} 个产品")


if __name__ == '__main__':
    # 单独运行初始化
    from app import app
    with app.app_context():
        init_products()
