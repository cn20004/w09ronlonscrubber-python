export interface Product {
  id: number;
  name: string;
  slug: string;
  category: 'sweeper' | 'scrubber';
  type: 'ride-on' | 'walk-behind' | 'mini';
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  specs: Record<string, string>;
  features: string[];
  applications: string[];
  badge?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "RONLON S750 Industrial Vacuum Sweepers",
    slug: "ronlon-s750",
    category: "sweeper",
    type: "ride-on",
    description: "Professional industrial vacuum sweeper with excellent cleaning performance for large facilities.",
    longDescription: "The RONLON S750 Industrial Vacuum Sweepers are designed for heavy-duty industrial cleaning applications. With powerful suction and efficient dust control, this machine delivers outstanding cleaning results on various floor surfaces.",
    image: "/products/RONLON S750 Industrial Vacuum Sweepers.webp",
    images: ["/products/RONLON S750 Industrial Vacuum Sweepers.webp"],
    specs: {
      "Sweeping Width": "750mm",
      "Working Efficiency": "3000㎡/h",
      "Hopper Capacity": "80L",
      "Power": "Electric (Battery)",
      "Battery Life": "4-5 hours",
      "Dimensions": "1450×750×1100mm"
    },
    features: [
      "Powerful vacuum suction system",
      "Dust-free operation",
      "Easy to operate",
      "Low maintenance cost",
      "Compact design for tight spaces"
    ],
    applications: ["Warehouses", "Factories", "Parking lots", "Workshops"],
    badge: "Popular"
  },
  {
    id: 2,
    name: "RONLON S210 Automatic Industrial Ride On Electric Street Road Floor Sweeper Machine",
    slug: "ronlon-s210",
    category: "sweeper",
    type: "ride-on",
    description: "Automatic ride-on electric sweeper for streets and large outdoor areas.",
    longDescription: "The RONLON S210 is an automatic industrial ride-on electric sweeper designed for street and road cleaning. Perfect for municipalities, industrial parks, and large outdoor facilities.",
    image: "/products/RONLON S210 Automatic Industrial Ride On Electric Street Road Floor Sweeper Machine.webp",
    images: ["/products/RONLON S210 Automatic Industrial Ride On Electric Street Road Floor Sweeper Machine.webp"],
    specs: {
      "Sweeping Width": "2100mm",
      "Working Efficiency": "15000㎡/h",
      "Hopper Capacity": "300L",
      "Power": "Electric",
      "Max Speed": "12km/h",
      "Battery Life": "6-8 hours"
    },
    features: [
      "Large sweeping width",
      "High efficiency cleaning",
      "Zero emissions",
      "Low noise operation",
      "Comfortable operator seat"
    ],
    applications: ["Streets", "Roads", "Industrial parks", "Parking lots"],
    badge: "Best Seller"
  },
  {
    id: 3,
    name: "RONLON S770 Industrial Ride-On Floor Sweeper Machine",
    slug: "ronlon-s770",
    category: "sweeper",
    type: "ride-on",
    description: "Industrial ride-on floor sweeper with excellent maneuverability.",
    longDescription: "The RONLON S770 Industrial Ride-On Floor Sweeper combines power and precision for effective cleaning in industrial environments. Its compact design allows for easy navigation in tight spaces.",
    image: "/products/RONLON S770 Industrial Ride-On Floor Sweeper Machine.webp",
    images: ["/products/RONLON S770 Industrial Ride-On Floor Sweeper Machine.webp"],
    specs: {
      "Sweeping Width": "770mm",
      "Working Efficiency": "3500㎡/h",
      "Hopper Capacity": "90L",
      "Power": "Electric (Battery)",
      "Battery Life": "4-5 hours",
      "Turning Radius": "1200mm"
    },
    features: [
      "Compact ride-on design",
      "Excellent maneuverability",
      "Dust control system",
      "Easy maintenance",
      "Ergonomic controls"
    ],
    applications: ["Warehouses", "Factories", "Shopping malls", "Distribution centers"],
    badge: "Compact"
  },
  {
    id: 4,
    name: "RONLON V20 Ride On Road Sweeper",
    slug: "ronlon-v20",
    category: "sweeper",
    type: "ride-on",
    description: "Double-brush road sweeper with 1300mm sweeping width, compact and flexible.",
    longDescription: "The RONLON V20 Ride On Road Sweeper features double-brush design with 1300mm sweeping width. Small and flexible with good passability, it can enter standard-sized elevators for multi-floor cleaning.",
    image: "/products/RONLON V20 Ride On Road Sweeper.webp",
    images: ["/products/RONLON V20 Ride On Road Sweeper.webp"],
    specs: {
      "Sweeping Width": "1300mm",
      "Working Efficiency": "8000㎡/h",
      "Hopper Capacity": "150L",
      "Power": "Electric",
      "Battery Life": "5-6 hours",
      "Can Enter Elevator": "Yes"
    },
    features: [
      "Double-brush design",
      "Can enter standard elevators",
      "Multi-floor cleaning capable",
      "Compact and flexible",
      "Good passability"
    ],
    applications: ["Multi-story buildings", "Shopping malls", "Hotels", "Hospitals"],
    badge: "Versatile"
  },
  {
    id: 5,
    name: "RONLON X2000 Industrial Floor Sweepers",
    slug: "ronlon-x2000",
    category: "sweeper",
    type: "ride-on",
    description: "Multi-functional deep cleaning equipment with optional attachments.",
    longDescription: "The RONLON X2000 is a multi-functional deep cleaning machine that can be equipped with three-sided brushes, snow brushes, spreaders, and fog cannons. Features intelligent electronic control with IoT option.",
    image: "/products/RONLON X2000 Industrial Floor Sweepers.webp",
    images: ["/products/RONLON X2000 Industrial Floor Sweepers.webp"],
    specs: {
      "Sweeping Width": "2000mm",
      "Working Efficiency": "20000㎡/h",
      "Hopper Capacity": "500L",
      "Power": "Diesel/LPG/Electric",
      "Optional IoT": "Yes",
      "Attachments": "Snow brush, Fog cannon, Spreader"
    },
    features: [
      "Multi-functional attachments",
      "Wider driving vision",
      "Rear view camera",
      "Intelligent electronic control",
      "IoT connectivity option",
      "Battery energy management"
    ],
    applications: ["Airports", "Highways", "Industrial zones", "Large outdoor areas"],
    badge: "Heavy Duty"
  },
  {
    id: 6,
    name: "RONLON S2000 Ride-On Outdoor Road Street Floor Sweeping Machine",
    slug: "ronlon-s2000",
    category: "sweeper",
    type: "ride-on",
    description: "Large capacity outdoor sweeper with multiple attachment options.",
    longDescription: "The RONLON S2000 is designed for large outdoor areas with options for three-sided brushes, snow brushes, spreaders, and fog cannons. Features intelligent control system with IoT connectivity.",
    image: "/products/RONLON S2000 Ride-On Outdoor Road Street Floor Sweeping Machine.webp",
    images: ["/products/RONLON S2000 Ride-On Outdoor Road Street Floor Sweeping Machine.webp"],
    specs: {
      "Sweeping Width": "2000mm",
      "Working Efficiency": "18000㎡/h",
      "Hopper Capacity": "450L",
      "Power": "Diesel/Electric",
      "Battery Protection": "Automatic",
      "IoT Ready": "Yes"
    },
    features: [
      "Multi-functional equipment",
      "Wide driving vision",
      "One-button start",
      "Automatic battery protection",
      "Big data energy management"
    ],
    applications: ["Streets", "Highways", "Industrial parks", "Airports"],
    badge: "Professional"
  },
  {
    id: 7,
    name: "RONLON S1550 Driving Type Road Sweeper Street Cleaning Machine",
    slug: "ronlon-s1550",
    category: "sweeper",
    type: "ride-on",
    description: "Double-brush road sweeper perfect for street and indoor cleaning.",
    longDescription: "The RONLON S1550 Driving Type Road Sweeper features double-brush design with excellent passability. Can enter standard-sized elevators for convenient multi-floor cleaning operations.",
    image: "/products/RONLON S1550 Driving Type Road Sweeper Street Cleaning Machine.webp",
    images: ["/products/RONLON S1550 Driving Type Road Sweeper Street Cleaning Machine.webp"],
    specs: {
      "Sweeping Width": "1550mm",
      "Working Efficiency": "10000㎡/h",
      "Hopper Capacity": "200L",
      "Power": "Electric",
      "Battery Life": "5-6 hours",
      "Elevator Compatible": "Yes"
    },
    features: [
      "Double-brush system",
      "Compact and flexible",
      "Good passability",
      "Elevator compatible",
      "Multi-floor operation"
    ],
    applications: ["Streets", "Shopping malls", "Office buildings", "Warehouses"],
    badge: "Versatile"
  },
  {
    id: 8,
    name: "RONLON S1300 Ride On Road Sweeper Driving Floor Sweeper",
    slug: "ronlon-s1300",
    category: "sweeper",
    type: "ride-on",
    description: "Quick battery replacement, easy maintenance, strong climbing ability.",
    longDescription: "The RONLON S1300 features quick battery replacement, compact size with complete functions. Equipped with energy-saving external rotor motor for high power, fast speed, and low noise operation.",
    image: "/products/RONLON S1300 Ride On Road Sweeper Driving Floor Sweeper.webp",
    images: ["/products/RONLON S1300 Ride On Road Sweeper Driving Floor Sweeper.webp"],
    specs: {
      "Sweeping Width": "1300mm",
      "Working Efficiency": "8000㎡/h",
      "Hopper Capacity": "150L",
      "Power": "Electric (Battery)",
      "Battery Swap": "Quick replacement",
      "Climbing Ability": "Strong"
    },
    features: [
      "Quick battery replacement",
      "Easy maintenance",
      "Small turning radius",
      "Energy-saving motor",
      "Low noise operation",
      "Strong climbing ability"
    ],
    applications: ["Factories", "Warehouses", "Parking garages", "Workshops"],
    badge: "Efficient"
  },
  {
    id: 9,
    name: "RONLON S700LS Best Quality Hot Selling Driving Type Electric Street Road Floor Sweeper",
    slug: "ronlon-s700ls",
    category: "sweeper",
    type: "ride-on",
    description: "Best selling electric street sweeper with excellent quality.",
    longDescription: "The RONLON S700LS is a best-selling driving type electric sweeper designed for street and road cleaning. Features reliable performance and excellent cleaning efficiency.",
    image: "/products/RONLON S700LS Best Quality Hot Selling Driving Type Electric Street Road Floor Sweeper.webp",
    images: ["/products/RONLON S700LS Best Quality Hot Selling Driving Type Electric Street Road Floor Sweeper.webp"],
    specs: {
      "Sweeping Width": "700mm",
      "Working Efficiency": "3500㎡/h",
      "Hopper Capacity": "80L",
      "Power": "Electric",
      "Battery Life": "4-5 hours",
      "Warranty": "1 Year"
    },
    features: [
      "Best selling model",
      "Excellent quality",
      "Reliable performance",
      "Easy operation",
      "Low maintenance cost"
    ],
    applications: ["Streets", "Sidewalks", "Small parking lots", "Industrial areas"],
    badge: "Best Seller"
  },
  {
    id: 10,
    name: "RONLON S1300P Industrial Street Cleaning Machine",
    slug: "ronlon-s1300p",
    category: "sweeper",
    type: "ride-on",
    description: "Industrial street cleaner with quick battery swap and strong climbing ability.",
    longDescription: "The RONLON S1300P Industrial Street Cleaning Machine offers quick battery replacement, compact design, and strong climbing ability. Features dust suction system with energy-saving motor.",
    image: "/products/RONLON S1300P Industrial Street Cleaning Machine.webp",
    images: ["/products/RONLON S1300P Industrial Street Cleaning Machine.webp"],
    specs: {
      "Sweeping Width": "1300mm",
      "Working Efficiency": "8000㎡/h",
      "Hopper Capacity": "150L",
      "Power": "Electric",
      "Battery Swap": "Quick",
      "Noise Level": "Low"
    },
    features: [
      "Quick battery replacement",
      "Complete functions",
      "Small turning radius",
      "Dust suction system",
      "Energy-saving motor",
      "Low noise operation"
    ],
    applications: ["Industrial streets", "Factory yards", "Warehouses", "Logistics centers"],
    badge: "Professional"
  },
  {
    id: 11,
    name: "RONLON S1800 Ride On Road Sweeper Floor Cleaning Machine",
    slug: "ronlon-s1800",
    category: "sweeper",
    type: "ride-on",
    description: "Large capacity ride-on sweeper for extensive outdoor areas.",
    longDescription: "The RONLON S1800 Ride On Road Sweeper is designed for large outdoor cleaning operations. Features high efficiency cleaning and comfortable operator experience.",
    image: "/products/RONLON S1800 Ride On Road Sweeper Floor Cleaning Machine.webp",
    images: ["/products/RONLON S1800 Ride On Road Sweeper Floor Cleaning Machine.webp"],
    specs: {
      "Sweeping Width": "1800mm",
      "Working Efficiency": "15000㎡/h",
      "Hopper Capacity": "350L",
      "Power": "Electric/Diesel",
      "Max Speed": "15km/h",
      "Battery Life": "6-8 hours"
    },
    features: [
      "Large sweeping width",
      "High efficiency",
      "Comfortable cabin",
      "Powerful suction",
      "Durable construction"
    ],
    applications: ["Highways", "Airports", "Industrial parks", "Large parking lots"],
    badge: "Heavy Duty"
  },
  {
    id: 12,
    name: "RONLON S1550P Industrial Automatic Floor Sweeper",
    slug: "ronlon-s1550p",
    category: "sweeper",
    type: "ride-on",
    description: "Automatic floor sweeper with double-brush, 1550mm sweeping width.",
    longDescription: "The RONLON S1550P Industrial Automatic Floor Sweeper features double-brush design with 1550mm sweeping width. Small and flexible with excellent passability, can enter standard elevators.",
    image: "/products/RONLON S1550P Industrial Automatic Floor Sweeper.webp",
    images: ["/products/RONLON S1550P Industrial Automatic Floor Sweeper.webp"],
    specs: {
      "Sweeping Width": "1550mm",
      "Working Efficiency": "12000㎡/h",
      "Hopper Capacity": "200L",
      "Power": "Electric",
      "Battery Life": "5-6 hours",
      "Elevator Compatible": "Yes"
    },
    features: [
      "Double-brush system",
      "Automatic operation",
      "Compact and flexible",
      "Elevator compatible",
      "Excellent passability"
    ],
    applications: ["Shopping malls", "Factories", "Warehouses", "Exhibition centers"],
    badge: "Automatic"
  },
  {
    id: 13,
    name: "RONLON RLA580 Industrial Ride-On Floor Scrubber Machine",
    slug: "ronlon-rla580",
    category: "scrubber",
    type: "ride-on",
    description: "Professional ride-on floor scrubber for industrial cleaning applications.",
    longDescription: "The RONLON RLA580 Industrial Ride-On Floor Scrubber is designed for professional industrial cleaning. Features large water tanks and efficient scrubbing system for maximum productivity.",
    image: "/products/RONLON-94.webp",
    images: ["/products/RONLON-94.webp"],
    specs: {
      "Cleaning Width": "580mm",
      "Squeegee Width": "920mm",
      "Solution Tank": "85L",
      "Recovery Tank": "95L",
      "Brush Speed": "180-220rpm",
      "Total Weight": "228kg"
    },
    features: [
      "Large water tanks",
      "Efficient scrubbing",
      "Comfortable ride",
      "Easy to operate",
      "Durable construction"
    ],
    applications: ["Warehouses", "Factories", "Shopping malls", "Hospitals"],
    badge: "Professional"
  },
  {
    id: 14,
    name: "RONLON RLA580 Industrial Vacuum Scrubbers",
    slug: "ronlon-rla580-vacuum",
    category: "scrubber",
    type: "ride-on",
    description: "Industrial vacuum scrubber with powerful suction for deep cleaning.",
    longDescription: "The RONLON RLA580 Industrial Vacuum Scrubbers combine scrubbing and vacuuming in one efficient machine. Ideal for deep cleaning of various floor surfaces.",
    image: "/products/RONLON-95.webp",
    images: ["/products/RONLON-95.webp"],
    specs: {
      "Cleaning Width": "580mm",
      "Working Efficiency": "2800㎡/h",
      "Solution Tank": "85L",
      "Recovery Tank": "95L",
      "Brush Motor": "550W",
      "Vacuum Motor": "600W"
    },
    features: [
      "Powerful vacuum system",
      "Deep cleaning capability",
      "Large tank capacity",
      "Easy maintenance",
      "Long battery life"
    ],
    applications: ["Industrial floors", "Commercial buildings", "Healthcare facilities", "Schools"],
    badge: "Deep Clean"
  },
  {
    id: 15,
    name: "RONLON RLA580 Tile Floor Cleaning Machine",
    slug: "ronlon-rla580-tile",
    category: "scrubber",
    type: "ride-on",
    description: "Specialized floor scrubber for tile and hard surface cleaning.",
    longDescription: "The RONLON RLA580 Tile Floor Cleaning Machine is specifically designed for tile and hard surface cleaning. Features adjustable brush pressure for different floor types.",
    image: "/products/RONLON-96.webp",
    images: ["/products/RONLON-96.webp"],
    specs: {
      "Cleaning Width": "580mm",
      "Squeegee Width": "920mm",
      "Brush Speed": "180-220rpm",
      "Brush Motor": "24V 550W",
      "Total Weight": "228kg",
      "Working Efficiency": "2800㎡/h"
    },
    features: [
      "Adjustable brush pressure",
      "Suitable for tiles",
      "Excellent water recovery",
      "Easy to maneuver",
      "Low maintenance"
    ],
    applications: ["Tile floors", "Restaurants", "Kitchens", "Bathroom areas"],
    badge: "Tile Specialist"
  },
  {
    id: 16,
    name: "RONLON RLA860 Industrial Floor Scrubbers",
    slug: "ronlon-rla860",
    category: "scrubber",
    type: "ride-on",
    description: "Large capacity floor scrubber with premium components.",
    longDescription: "The RONLON RLA860 features Tianneng lead-acid maintenance-free battery with 4-4.5 hours runtime. Equipped with imported Amer brush motor, super large water tanks, and imported Linatex rubber.",
    image: "/products/RONLON-93.webp",
    images: ["/products/RONLON-93.webp"],
    specs: {
      "Cleaning Width": "860mm",
      "Solution Tank": "145L",
      "Recovery Tank": "155L",
      "Battery Life": "4-4.5 hours",
      "Brush Motor": "Imported Amer",
      "Rubber": "Imported Linatex"
    },
    features: [
      "Maintenance-free battery",
      "Imported Amer motor",
      "Super large water tanks",
      "Linatex rubber squeegee",
      "Adjustable leather seat",
      "35% improved efficiency"
    ],
    applications: ["Large warehouses", "Manufacturing plants", "Distribution centers", "Shopping centers"],
    badge: "Premium"
  },
  {
    id: 17,
    name: "Ronlon RLA430 Floor Scrubbing Machine",
    slug: "ronlon-rla430",
    category: "scrubber",
    type: "walk-behind",
    description: "Compact walk-behind floor scrubber for small to medium areas.",
    longDescription: "The Ronlon RLA430 Floor Scrubbing Machine is a compact walk-behind scrubber ideal for small to medium areas. Features efficient cleaning with adjustable brush pressure.",
    image: "/products/RONLON-86.webp",
    images: ["/products/RONLON-86.webp"],
    specs: {
      "Suction Width": "450mm",
      "Working Width": "430mm",
      "Wastewater Tank": "6.5L",
      "Clean Water Tank": "3.2L",
      "Brush Pressure": "6kg",
      "Working Efficiency": "1000㎡/h"
    },
    features: [
      "Compact design",
      "Lightweight",
      "Easy to operate",
      "Adjustable brush pressure",
      "Affordable price"
    ],
    applications: ["Small shops", "Offices", "Restaurants", "Small warehouses"],
    badge: "Compact"
  },
  {
    id: 18,
    name: "Mini Floor Cleaning Machine",
    slug: "mini-floor-cleaning",
    category: "scrubber",
    type: "mini",
    description: "Ultra-compact floor cleaning machine for tight spaces.",
    longDescription: "The Mini Floor Cleaning Machine is perfect for tight spaces and small areas. Features stepless speed regulation and lightweight design for maximum maneuverability.",
    image: "/products/RONLON-87.webp",
    images: ["/products/RONLON-87.webp"],
    specs: {
      "Battery": "36V 10Ah",
      "Working Efficiency": "1000㎡/h",
      "Brush Motor": "120W",
      "Suction Width": "450mm",
      "Working Width": "430mm",
      "Wastewater Tank": "6.5L"
    },
    features: [
      "Ultra-compact design",
      "Stepless speed regulation",
      "Lightweight",
      "Battery operated",
      "Perfect for tight spaces"
    ],
    applications: ["Narrow aisles", "Small rooms", "Bathrooms", "Elevators"],
    badge: "Mini"
  },
  {
    id: 19,
    name: "RONLON Mini Floor Scrubber",
    slug: "ronlon-mini-scrubber",
    category: "scrubber",
    type: "mini",
    description: "Battery-powered mini floor scrubber for small area cleaning.",
    longDescription: "The RONLON Mini Floor Scrubber is a battery-powered cleaning solution for small areas. Features adjustable brush pressure and efficient water recovery system.",
    image: "/products/RONLON-88.webp",
    images: ["/products/RONLON-88.webp"],
    specs: {
      "Battery": "36V 10Ah",
      "Working Efficiency": "1000㎡/h",
      "Brush Motor": "120W",
      "Brush Speed": "Stepless",
      "Suction Width": "450mm",
      "Working Width": "430mm"
    },
    features: [
      "Battery operated",
      "Adjustable brush pressure",
      "Efficient water recovery",
      "Easy to store",
      "Low noise operation"
    ],
    applications: ["Retail stores", "Small offices", "Cafes", "Clinics"],
    badge: "Mini"
  },
  {
    id: 20,
    name: "RONLON RLA860 Industrial Automatic Floor Scrubber",
    slug: "ronlon-rla860-auto",
    category: "scrubber",
    type: "ride-on",
    description: "Automatic floor scrubber with 860mm cleaning width.",
    longDescription: "The RONLON RLA860 Industrial Automatic Floor Scrubber features single-brush design with 860mm sweeping width. Small, flexible, and can enter standard elevators.",
    image: "/products/RONLON-89.webp",
    images: ["/products/RONLON-89.webp"],
    specs: {
      "Cleaning Width": "860mm",
      "Working Efficiency": "4500㎡/h",
      "Solution Tank": "145L",
      "Recovery Tank": "155L",
      "Elevator Compatible": "Yes",
      "Battery Life": "4-5 hours"
    },
    features: [
      "Automatic operation",
      "Single-brush design",
      "Compact and flexible",
      "Elevator compatible",
      "Multi-floor capable"
    ],
    applications: ["Multi-story buildings", "Shopping malls", "Hotels", "Office buildings"],
    badge: "Automatic"
  },
  {
    id: 21,
    name: "RONLON RLA660 Driving Type Road Scrubber Street Cleaning Machine",
    slug: "ronlon-rla660",
    category: "scrubber",
    type: "ride-on",
    description: "Ride-on floor scrubber with 660mm cleaning width and powerful motors.",
    longDescription: "The RONLON RLA660 is a ride-on floor scrubber with powerful brush motors and vacuum system. Features adjustable brush pressure and low noise operation.",
    image: "/products/RONLON-90.webp",
    images: ["/products/RONLON-90.webp"],
    specs: {
      "Cleaning Width": "660mm",
      "Brush Pressure": "45-70kg",
      "Brush Motor": "2×380W",
      "Vacuum Motor": "800W",
      "Walking Motor": "500W",
      "Efficiency": "3500-4000㎡/h"
    },
    features: [
      "Powerful brush motors",
      "Adjustable brush pressure",
      "Low noise (≤60dB)",
      "Large battery capacity",
      "High efficiency"
    ],
    applications: ["Medium warehouses", "Factories", "Schools", "Hospitals"],
    badge: "Powerful"
  },
  {
    id: 22,
    name: "RONLON RLA660 Ride On Road Scrubber Driving Floor Cleaner",
    slug: "ronlon-rla660-ride",
    category: "scrubber",
    type: "ride-on",
    description: "Ride-on floor cleaner with quick battery replacement.",
    longDescription: "The RONLON RLA660 Ride On Floor Cleaner features quick battery replacement, compact design, and dust suction system with energy-saving motor for low noise operation.",
    image: "/products/RONLON-91.webp",
    images: ["/products/RONLON-91.webp"],
    specs: {
      "Cleaning Width": "660mm",
      "Working Efficiency": "3500㎡/h",
      "Battery Swap": "Quick",
      "Noise Level": "Low",
      "Motor Type": "External rotor",
      "Turning Radius": "Small"
    },
    features: [
      "Quick battery replacement",
      "Easy maintenance",
      "Small turning radius",
      "Energy-saving motor",
      "Low noise operation"
    ],
    applications: ["Indoor areas", "Warehouses", "Factories", "Commercial buildings"],
    badge: "Efficient"
  },
  {
    id: 23,
    name: "RONLON RLA660 Ride On Road Scrubber",
    slug: "ronlon-rla660-road",
    category: "scrubber",
    type: "ride-on",
    description: "Ride-on road scrubber for industrial and commercial cleaning.",
    longDescription: "The RONLON RLA660 Ride On Road Scrubber is designed for industrial and commercial floor cleaning applications. Features robust construction and reliable performance.",
    image: "/products/RONLON-92.webp",
    images: ["/products/RONLON-92.webp"],
    specs: {
      "Cleaning Width": "660mm",
      "Working Efficiency": "3500㎡/h",
      "Solution Tank": "100L",
      "Recovery Tank": "110L",
      "Battery": "2×12V 150Ah",
      "Warranty": "1 Year"
    },
    features: [
      "Robust construction",
      "Reliable performance",
      "Large water tanks",
      "Comfortable operation",
      "Easy maintenance"
    ],
    applications: ["Factories", "Warehouses", "Parking garages", "Industrial facilities"],
    badge: "Reliable"
  },
  {
    id: 24,
    name: "RONLON Floor Scrubber Cleaning Machine",
    slug: "ronlon-floor-scrubber",
    category: "scrubber",
    type: "walk-behind",
    description: "Professional floor scrubber for commercial cleaning applications.",
    longDescription: "The RONLON Floor Scrubber Cleaning Machine is a professional-grade floor cleaning solution. Designed for efficiency and ease of use in commercial environments.",
    image: "/products/RONLON-85.webp",
    images: ["/products/RONLON-85.webp"],
    specs: {
      "Type": "Walk-behind",
      "Working Efficiency": "2000㎡/h",
      "Solution Tank": "50L",
      "Recovery Tank": "55L",
      "Power": "Electric (Battery)",
      "Battery Life": "3-4 hours"
    },
    features: [
      "Professional grade",
      "Easy to operate",
      "Efficient cleaning",
      "Durable construction",
      "Low maintenance"
    ],
    applications: ["Commercial buildings", "Offices", "Retail stores", "Small warehouses"],
    badge: "Professional"
  },
  {
    id: 25,
    name: "Gym Floor Cleaning Scrubbing Machine",
    slug: "gym-floor-scrubber",
    category: "scrubber",
    type: "walk-behind",
    description: "Specialized floor scrubber for gym and sports facility cleaning.",
    longDescription: "The Gym Floor Cleaning Scrubbing Machine is specifically designed for gymnasiums and sports facilities. Features gentle cleaning for wooden and synthetic sports floors.",
    image: "/products/RONLON-81.webp",
    images: ["/products/RONLON-81.webp"],
    specs: {
      "Type": "Walk-behind",
      "Working Efficiency": "1500㎡/h",
      "Suitable Floors": "Wood, Synthetic, Rubber",
      "Brush Pressure": "Adjustable",
      "Power": "Electric (Battery)",
      "Noise Level": "Low"
    },
    features: [
      "Gentle on sports floors",
      "Adjustable brush pressure",
      "Low noise operation",
      "Easy to maneuver",
      "Perfect for gyms"
    ],
    applications: ["Gymnasiums", "Sports halls", "Fitness centers", "Schools"],
    badge: "Sports Floor"
  },
  {
    id: 26,
    name: "Mini Floor Scrubbing Machine Tile Scrubber Machine",
    slug: "mini-tile-scrubber",
    category: "scrubber",
    type: "mini",
    description: "Compact tile scrubber for small area tile floor cleaning.",
    longDescription: "The Mini Floor Scrubbing Machine Tile Scrubber is designed for tile floor cleaning in small areas. Perfect for bathrooms, kitchens, and small commercial spaces.",
    image: "/products/RONLON-82.webp",
    images: ["/products/RONLON-82.webp"],
    specs: {
      "Type": "Mini/Walk-behind",
      "Working Width": "350mm",
      "Solution Tank": "15L",
      "Recovery Tank": "15L",
      "Power": "Battery",
      "Weight": "Lightweight"
    },
    features: [
      "Perfect for tiles",
      "Lightweight design",
      "Easy to use",
      "Compact size",
      "Affordable"
    ],
    applications: ["Bathrooms", "Kitchens", "Small shops", "Restaurants"],
    badge: "Tile Expert"
  },
  {
    id: 27,
    name: "Industrial Ride On Floor Scrubber",
    slug: "industrial-ride-on-scrubber",
    category: "scrubber",
    type: "ride-on",
    description: "Heavy-duty ride-on floor scrubber for industrial applications.",
    longDescription: "The Industrial Ride On Floor Scrubber is built for heavy-duty industrial cleaning. Features large capacity tanks and robust construction for demanding environments.",
    image: "/products/RONLON-83.webp",
    images: ["/products/RONLON-83.webp"],
    specs: {
      "Type": "Ride-on",
      "Cleaning Width": "850mm",
      "Working Efficiency": "5000㎡/h",
      "Solution Tank": "150L",
      "Recovery Tank": "160L",
      "Power": "Electric/Diesel"
    },
    features: [
      "Heavy-duty construction",
      "Large capacity",
      "High efficiency",
      "Comfortable cabin",
      "Durable components"
    ],
    applications: ["Large factories", "Industrial plants", "Distribution centers", "Warehouses"],
    badge: "Heavy Duty"
  },
  {
    id: 28,
    name: "Floor Scrubbers Dryer Cleaning Machine",
    slug: "floor-scrubber-dryer",
    category: "scrubber",
    type: "ride-on",
    description: "Floor scrubber with integrated drying function for immediate results.",
    longDescription: "The Floor Scrubbers Dryer Cleaning Machine combines scrubbing and drying in one pass. Leaves floors clean and dry for immediate use.",
    image: "/products/RONLON-84.webp",
    images: ["/products/RONLON-84.webp"],
    specs: {
      "Type": "Ride-on",
      "Cleaning Width": "700mm",
      "Working Efficiency": "3500㎡/h",
      "Drying System": "Integrated",
      "Solution Tank": "100L",
      "Recovery Tank": "110L"
    },
    features: [
      "Integrated drying",
      "One-pass cleaning",
      "Immediate dry floors",
      "High efficiency",
      "Easy to operate"
    ],
    applications: ["Hospitals", "Shopping malls", "Airports", "Hotels"],
    badge: "Dry & Clean"
  },
  {
    id: 29,
    name: "Hand Push Smaller Wireless Floor Scrubber",
    slug: "hand-push-wireless-scrubber",
    category: "scrubber",
    type: "walk-behind",
    description: "Wireless hand-push floor scrubber for small area cleaning.",
    longDescription: "The Hand Push Smaller Wireless Floor Scrubber is a battery-powered cleaning solution for small areas. No cords to worry about, perfect for quick cleaning tasks.",
    image: "/products/RONLON-77.webp",
    images: ["/products/RONLON-77.webp"],
    specs: {
      "Type": "Hand Push",
      "Power": "Battery (Wireless)",
      "Working Width": "350mm",
      "Solution Tank": "10L",
      "Recovery Tank": "10L",
      "Runtime": "2-3 hours"
    },
    features: [
      "Cordless operation",
      "Lightweight",
      "Easy to store",
      "Perfect for small areas",
      "Quick charging"
    ],
    applications: ["Small offices", "Retail shops", "Restrooms", "Break rooms"],
    badge: "Wireless"
  },
  {
    id: 30,
    name: "Single Disc Floor Cleaning Machine",
    slug: "single-disc-cleaner",
    category: "scrubber",
    type: "walk-behind",
    description: "Versatile single disc floor cleaning and polishing machine.",
    longDescription: "The Single Disc Floor Cleaning Machine is a versatile cleaning and polishing solution. Suitable for scrubbing, polishing, and buffing various floor types.",
    image: "/products/RONLON-78.webp",
    images: ["/products/RONLON-78.webp"],
    specs: {
      "Disc Diameter": "430mm/500mm",
      "Motor Power": "1.5HP",
      "Speed": "175/300 RPM",
      "Applications": "Scrubbing, Polishing, Buffing",
      "Power": "Electric (Cord)",
      "Weight": "45kg"
    },
    features: [
      "Multi-purpose",
      "Floor polishing",
      "Scrubbing capability",
      "Variable speed",
      "Durable motor"
    ],
    applications: ["Hotels", "Shopping malls", "Office buildings", "Schools"],
    badge: "Versatile"
  },
  {
    id: 31,
    name: "Hand Push Cleaning Machine Tile Floor Scrubber",
    slug: "hand-push-tile-scrubber",
    category: "scrubber",
    type: "walk-behind",
    description: "Hand push tile floor scrubber for efficient tile cleaning.",
    longDescription: "The Hand Push Cleaning Machine Tile Floor Scrubber is specifically designed for tile floor maintenance. Features efficient water recovery for streak-free results.",
    image: "/products/RONLON-79.webp",
    images: ["/products/RONLON-79.webp"],
    specs: {
      "Type": "Hand Push",
      "Working Width": "400mm",
      "Suitable Floor": "Tile",
      "Solution Tank": "20L",
      "Recovery Tank": "20L",
      "Power": "Battery/Electric"
    },
    features: [
      "Tile floor specialist",
      "Efficient water recovery",
      "Streak-free results",
      "Easy to push",
      "Lightweight"
    ],
    applications: ["Tile floors", "Bathrooms", "Kitchens", "Commercial spaces"],
    badge: "Tile Specialist"
  },
  {
    id: 32,
    name: "RONLON RLA580 Floor Scrubbing Machine",
    slug: "ronlon-rla580-scrubber",
    category: "scrubber",
    type: "ride-on",
    description: "Professional floor scrubbing machine with 580mm cleaning path.",
    longDescription: "The RONLON RLA580 Floor Scrubbing Machine offers professional-grade cleaning with 580mm cleaning width. Ideal for medium to large commercial spaces.",
    image: "/products/RONLON-73.webp",
    images: ["/products/RONLON-73.webp"],
    specs: {
      "Cleaning Width": "580mm",
      "Working Efficiency": "2800㎡/h",
      "Solution Tank": "85L",
      "Recovery Tank": "95L",
      "Brush Speed": "180-220rpm",
      "Total Weight": "228kg"
    },
    features: [
      "Professional grade",
      "Efficient cleaning",
      "Large tanks",
      "Easy maintenance",
      "Comfortable operation"
    ],
    applications: ["Commercial buildings", "Warehouses", "Factories", "Schools"],
    badge: "Professional"
  },
  {
    id: 33,
    name: "Ride On Floor Scrubber Machine Price",
    slug: "ride-on-scrubber-price",
    category: "scrubber",
    type: "ride-on",
    description: "Cost-effective ride-on floor scrubber with excellent value.",
    longDescription: "This Ride On Floor Scrubber offers excellent value for money. Features reliable performance and efficient cleaning at a competitive price point.",
    image: "/products/RONLON-74.webp",
    images: ["/products/RONLON-74.webp"],
    specs: {
      "Type": "Ride-on",
      "Cleaning Width": "700mm",
      "Working Efficiency": "3500㎡/h",
      "Solution Tank": "100L",
      "Recovery Tank": "110L",
      "Price Level": "Competitive"
    },
    features: [
      "Great value",
      "Reliable performance",
      "Easy operation",
      "Low maintenance cost",
      "Quality construction"
    ],
    applications: ["Medium warehouses", "Shopping centers", "Factories", "Hotels"],
    badge: "Value Pick"
  },
  {
    id: 34,
    name: "Wholesale Floor Scrubber",
    slug: "wholesale-floor-scrubber",
    category: "scrubber",
    type: "ride-on",
    description: "Wholesale pricing available for floor scrubbers.",
    longDescription: "Wholesale Floor Scrubber offers bulk pricing for distributors and large buyers. Quality machines at competitive wholesale rates.",
    image: "/products/RONLON-75.webp",
    images: ["/products/RONLON-75.webp"],
    specs: {
      "Type": "Ride-on",
      "MOQ": "1 Unit",
      "Bulk Pricing": "Available",
      "Warranty": "1 Year",
      "OEM": "Available",
      "Custom Branding": "Available"
    },
    features: [
      "Wholesale pricing",
      "OEM options",
      "Custom branding",
      "Quality guaranteed",
      "Export ready"
    ],
    applications: ["Distributors", "Rental companies", "Cleaning companies", "Export markets"],
    badge: "Wholesale"
  },
  {
    id: 35,
    name: "Tile Hard Floor Scrubbers",
    slug: "tile-hard-floor-scrubber",
    category: "scrubber",
    type: "walk-behind",
    description: "Specialized scrubber for tile and hard floor surfaces.",
    longDescription: "Tile Hard Floor Scrubbers are designed specifically for hard floor surfaces. Features gentle yet effective cleaning for tile, stone, and other hard floors.",
    image: "/products/RONLON-76.webp",
    images: ["/products/RONLON-76.webp"],
    specs: {
      "Type": "Walk-behind",
      "Suitable Floors": "Tile, Stone, Concrete",
      "Working Width": "450mm",
      "Brush Type": "Soft/Hard Options",
      "Solution Tank": "40L",
      "Recovery Tank": "45L"
    },
    features: [
      "Gentle on tiles",
      "Effective cleaning",
      "Multiple brush options",
      "Easy to maneuver",
      "Excellent water recovery"
    ],
    applications: ["Tile floors", "Stone floors", "Showrooms", "Commercial spaces"],
    badge: "Hard Floor"
  },
  {
    id: 36,
    name: "RLA1100 Auto Scrubber Machine",
    slug: "rla1100-auto-scrubber",
    category: "scrubber",
    type: "ride-on",
    description: "Large capacity auto scrubber with 1100mm cleaning width.",
    longDescription: "The RLA1100 Auto Scrubber Machine features large cleaning width and high efficiency. Perfect for large facilities requiring fast, efficient cleaning.",
    image: "/products/RONLON-67.webp",
    images: ["/products/RONLON-67.webp"],
    specs: {
      "Cleaning Width": "1100mm",
      "Working Efficiency": "6000㎡/h",
      "Solution Tank": "200L",
      "Recovery Tank": "220L",
      "Power": "Electric (Battery)",
      "Battery Life": "5-6 hours"
    },
    features: [
      "Extra wide cleaning",
      "High efficiency",
      "Large tank capacity",
      "Automatic operation",
      "Comfortable cabin"
    ],
    applications: ["Large warehouses", "Distribution centers", "Airports", "Exhibition halls"],
    badge: "High Capacity"
  },
  {
    id: 37,
    name: "Ride On Floor Scrubber",
    slug: "ride-on-floor-scrubber",
    category: "scrubber",
    type: "ride-on",
    description: "Professional ride-on floor scrubber for industrial cleaning.",
    longDescription: "The Ride On Floor Scrubber is a professional cleaning solution for industrial and commercial facilities. Features comfortable operation and efficient cleaning performance.",
    image: "/products/RONLON-68.webp",
    images: ["/products/RONLON-68.webp"],
    specs: {
      "Type": "Ride-on",
      "Cleaning Width": "750mm",
      "Working Efficiency": "4000㎡/h",
      "Solution Tank": "120L",
      "Recovery Tank": "130L",
      "Battery Life": "4-5 hours"
    },
    features: [
      "Professional grade",
      "Comfortable ride",
      "Efficient cleaning",
      "Easy maintenance",
      "Durable construction"
    ],
    applications: ["Warehouses", "Factories", "Shopping malls", "Hospitals"],
    badge: "Professional"
  },
  {
    id: 38,
    name: "Hand Push Floor Scrubber Cleaning Machine",
    slug: "hand-push-cleaning-machine",
    category: "scrubber",
    type: "walk-behind",
    description: "Efficient hand push floor scrubber for smaller areas.",
    longDescription: "The Hand Push Floor Scrubber Cleaning Machine is designed for efficient cleaning of smaller areas. Features ergonomic design for comfortable operation.",
    image: "/products/RONLON-69.webp",
    images: ["/products/RONLON-69.webp"],
    specs: {
      "Type": "Hand Push",
      "Working Width": "500mm",
      "Working Efficiency": "2000㎡/h",
      "Solution Tank": "35L",
      "Recovery Tank": "40L",
      "Power": "Battery"
    },
    features: [
      "Ergonomic design",
      "Easy to push",
      "Efficient cleaning",
      "Lightweight",
      "Affordable"
    ],
    applications: ["Small warehouses", "Offices", "Retail stores", "Restaurants"],
    badge: "Ergonomic"
  },
  {
    id: 39,
    name: "110V/220V Battery Charger Walk Behind Floor Scrubber Dryers",
    slug: "walk-behind-scrubber-dryer",
    category: "scrubber",
    type: "walk-behind",
    description: "Walk behind scrubber dryer with flexible voltage options.",
    longDescription: "This Walk Behind Floor Scrubber Dryer features 110V/220V battery charger options for worldwide use. Combines scrubbing and drying in one efficient machine.",
    image: "/products/RONLON-71.webp",
    images: ["/products/RONLON-71.webp"],
    specs: {
      "Type": "Walk-behind",
      "Working Width": "500mm",
      "Voltage Options": "110V/220V",
      "Drying System": "Integrated",
      "Solution Tank": "40L",
      "Recovery Tank": "45L"
    },
    features: [
      "Flexible voltage",
      "International use",
      "Integrated drying",
      "One-pass cleaning",
      "Export ready"
    ],
    applications: ["Global markets", "Export", "Hotels", "Commercial buildings"],
    badge: "International"
  },
  {
    id: 40,
    name: "RONLON RLA1100 Ride-On Outdoor Road Street Floor Scrubbing Machine",
    slug: "ronlon-rla1100-outdoor",
    category: "scrubber",
    type: "ride-on",
    description: "Outdoor ride-on scrubber for streets and large outdoor areas.",
    longDescription: "The RONLON RLA1100 Ride-On Outdoor Scrubber is designed for streets and large outdoor areas. Features robust construction for outdoor use.",
    image: "/products/RONLON-62.webp",
    images: ["/products/RONLON-62.webp"],
    specs: {
      "Cleaning Width": "1100mm",
      "Working Efficiency": "6000㎡/h",
      "Solution Tank": "200L",
      "Recovery Tank": "220L",
      "Power": "Diesel/Electric",
      "Outdoor Rated": "Yes"
    },
    features: [
      "Outdoor rated",
      "Robust construction",
      "Large capacity",
      "High efficiency",
      "All-weather capable"
    ],
    applications: ["Streets", "Outdoor areas", "Parking lots", "Industrial yards"],
    badge: "Outdoor"
  },
  {
    id: 41,
    name: "RONLON RLA1100 Automatic Industrial Ride On Electric Street Road Floor Scrubber Machine",
    slug: "ronlon-rla1100-automatic",
    category: "scrubber",
    type: "ride-on",
    description: "Automatic electric ride-on scrubber for industrial applications.",
    longDescription: "The RONLON RLA1100 Automatic Industrial Scrubber features electric power with automatic operation. Perfect for large indoor and outdoor industrial areas.",
    image: "/products/RONLON-63.webp",
    images: ["/products/RONLON-63.webp"],
    specs: {
      "Cleaning Width": "1100mm",
      "Working Efficiency": "6000㎡/h",
      "Power": "Electric",
      "Operation": "Automatic",
      "Solution Tank": "200L",
      "Recovery Tank": "220L"
    },
    features: [
      "Automatic operation",
      "Electric power",
      "Zero emissions",
      "Large capacity",
      "High efficiency"
    ],
    applications: ["Industrial facilities", "Factories", "Warehouses", "Distribution centers"],
    badge: "Automatic"
  },
  {
    id: 42,
    name: "RLA860 Floor Scrubbing Machine",
    slug: "rla860-floor-scrubbing",
    category: "scrubber",
    type: "ride-on",
    description: "High-efficiency floor scrubbing machine with 860mm cleaning width.",
    longDescription: "The RLA860 Floor Scrubbing Machine offers high efficiency with its 860mm cleaning width. Features premium components for reliable performance.",
    image: "/products/RONLON-64.webp",
    images: ["/products/RONLON-64.webp"],
    specs: {
      "Cleaning Width": "860mm",
      "Working Efficiency": "4500㎡/h",
      "Solution Tank": "145L",
      "Recovery Tank": "155L",
      "Brush Motor": "Premium",
      "Battery Life": "4-5 hours"
    },
    features: [
      "High efficiency",
      "Premium components",
      "Large tanks",
      "Reliable performance",
      "Easy maintenance"
    ],
    applications: ["Large facilities", "Warehouses", "Factories", "Shopping centers"],
    badge: "High Efficiency"
  },
  {
    id: 43,
    name: "RLA660 Ride On Floor Scrubber",
    slug: "rla660-ride-on",
    category: "scrubber",
    type: "ride-on",
    description: "Versatile ride-on floor scrubber for medium to large areas.",
    longDescription: "The RLA660 Ride On Floor Scrubber is a versatile cleaning solution for medium to large areas. Features comfortable operation and efficient cleaning.",
    image: "/products/RONLON-65.webp",
    images: ["/products/RONLON-65.webp"],
    specs: {
      "Cleaning Width": "660mm",
      "Working Efficiency": "3500㎡/h",
      "Solution Tank": "100L",
      "Recovery Tank": "110L",
      "Battery": "2×12V 150Ah",
      "Runtime": "4-5 hours"
    },
    features: [
      "Versatile",
      "Comfortable operation",
      "Efficient cleaning",
      "Good value",
      "Reliable"
    ],
    applications: ["Warehouses", "Factories", "Shopping malls", "Schools"],
    badge: "Versatile"
  },
  {
    id: 44,
    name: "RLA500 Walk Behind Floor Scrubber",
    slug: "rla500-walk-behind",
    category: "scrubber",
    type: "walk-behind",
    description: "Compact walk-behind floor scrubber with 500mm cleaning width.",
    longDescription: "The RLA500 Walk Behind Floor Scrubber offers efficient cleaning in a compact package. Perfect for medium-sized areas and tight spaces.",
    image: "/products/RONLON-66.webp",
    images: ["/products/RONLON-66.webp"],
    specs: {
      "Cleaning Width": "500mm",
      "Working Efficiency": "2500㎡/h",
      "Solution Tank": "50L",
      "Recovery Tank": "55L",
      "Power": "Battery",
      "Battery Life": "3-4 hours"
    },
    features: [
      "Compact design",
      "Easy to maneuver",
      "Efficient cleaning",
      "Good tank capacity",
      "Affordable"
    ],
    applications: ["Medium warehouses", "Retail stores", "Offices", "Schools"],
    badge: "Compact"
  },
  {
    id: 45,
    name: "RONLON RLA1100 Best Quality Hot Selling Driving Type Electric Floor Scrubber",
    slug: "ronlon-rla1100-best",
    category: "scrubber",
    type: "ride-on",
    description: "Best-selling electric floor scrubber with premium quality.",
    longDescription: "The RONLON RLA1100 Best Quality Electric Floor Scrubber is a top-selling model known for reliability and performance. Features electric power for clean operation.",
    image: "/products/RONLON-61.webp",
    images: ["/products/RONLON-61.webp"],
    specs: {
      "Cleaning Width": "1100mm",
      "Working Efficiency": "6000㎡/h",
      "Power": "Electric",
      "Quality Rating": "Premium",
      "Solution Tank": "200L",
      "Recovery Tank": "220L"
    },
    features: [
      "Best seller",
      "Premium quality",
      "Electric power",
      "High efficiency",
      "Reliable performance"
    ],
    applications: ["Large facilities", "Industrial plants", "Warehouses", "Airports"],
    badge: "Best Seller"
  },
  {
    id: 46,
    name: "RONLON RLA1100 Ride On Road Scrubber Floor Cleaning Machine",
    slug: "ronlon-rla1100-road",
    category: "scrubber",
    type: "ride-on",
    description: "Road scrubber for street and outdoor floor cleaning.",
    longDescription: "The RONLON RLA1100 Ride On Road Scrubber is designed for street and outdoor floor cleaning. Features robust construction suitable for outdoor use.",
    image: "/products/RONLON-60.webp",
    images: ["/products/RONLON-60.webp"],
    specs: {
      "Cleaning Width": "1100mm",
      "Working Efficiency": "6000㎡/h",
      "Suitable For": "Roads & Outdoors",
      "Solution Tank": "200L",
      "Recovery Tank": "220L",
      "Power": "Diesel/Electric"
    },
    features: [
      "Road cleaning",
      "Outdoor capable",
      "Robust construction",
      "Large capacity",
      "High efficiency"
    ],
    applications: ["Streets", "Roads", "Outdoor areas", "Industrial yards"],
    badge: "Road Cleaner"
  },
  {
    id: 47,
    name: "RONLON RLA1100 Industrial Street Cleaning Machine",
    slug: "ronlon-rla1100-street",
    category: "scrubber",
    type: "ride-on",
    description: "Industrial street cleaning machine with large capacity.",
    longDescription: "The RONLON RLA1100 Industrial Street Cleaning Machine offers large capacity and high efficiency for street and industrial cleaning applications.",
    image: "/products/RONLON-59.webp",
    images: ["/products/RONLON-59.webp"],
    specs: {
      "Cleaning Width": "1100mm",
      "Working Efficiency": "6000㎡/h",
      "Application": "Street Cleaning",
      "Solution Tank": "200L",
      "Recovery Tank": "220L",
      "Power Options": "Diesel/Electric"
    },
    features: [
      "Street cleaning",
      "Industrial grade",
      "Large capacity",
      "Multiple power options",
      "High efficiency"
    ],
    applications: ["Streets", "Industrial areas", "Public spaces", "Municipalities"],
    badge: "Street Cleaner"
  },
  {
    id: 48,
    name: "RONLON RLA580 Floor Tile Cleaning Machine",
    slug: "ronlon-rla580-tile-floor",
    category: "scrubber",
    type: "ride-on",
    description: "Tile floor cleaning machine with excellent water recovery.",
    longDescription: "The RONLON RLA580 Floor Tile Cleaning Machine is specifically designed for tile floor maintenance. Features excellent water recovery for streak-free results.",
    image: "/products/RONLON-58.webp",
    images: ["/products/RONLON-58.webp"],
    specs: {
      "Cleaning Width": "580mm",
      "Squeegee Width": "920mm",
      "Brush Speed": "180-220rpm",
      "Solution Tank": "85L",
      "Recovery Tank": "95L",
      "Suitable For": "Tile Floors"
    },
    features: [
      "Tile floor specialist",
      "Excellent water recovery",
      "Streak-free cleaning",
      "Adjustable settings",
      "Easy to operate"
    ],
    applications: ["Tile floors", "Commercial spaces", "Bathrooms", "Kitchens"],
    badge: "Tile Expert"
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(category: 'sweeper' | 'scrubber'): Product[] {
  return products.filter(p => p.category === category);
}

export function getProductsByType(type: 'ride-on' | 'walk-behind' | 'mini'): Product[] {
  return products.filter(p => p.type === type);
}

export function getRelatedProducts(product: Product, limit: number = 3): Product[] {
  return products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}
