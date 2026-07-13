/**
 * BMW PREMIUM WEBSITE - MAIN JAVASCRIPT
 * Features: Loading, Navigation, Animations, Theme, Wishlist, Search, Filters, Forms, Gallery, EMI Calculator
 */

// ===== CAR DATA =====
const carData = {
    series: [
        {
            id: "2-series",
            name: "BMW 2 Series",
            category: "series",
            price: 4310000,
            rating: 4.5,
            engine: "2.0L TwinPower Turbo",
            fuelType: "Petrol",
            mileage: "14.8 kmpl",
            horsepower: "255 HP",
            torque: "400 Nm",
            topSpeed: "250 km/h",
            acceleration: "5.3s",
            transmission: "8-Speed Automatic",
            seating: 5,
            bootSpace: "390 L",
            fuelTank: "52 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#8B0000", "#1e3a5f"],
            features: ["iDrive 8.0", "Harman Kardon Audio", "Wireless Charging", "Panoramic Sunroof"],
            safety: ["6 Airbags", "ABS with EBD", "Lane Departure Warning", "Parking Assist"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1555215695-3004980adade?w=600&h=400&fit=crop",
            description: "The BMW 2 Series delivers dynamic performance with compact agility."
        },
        {
            id: "3-series",
            name: "BMW 3 Series",
            category: "series",
            price: 6890000,
            rating: 4.8,
            engine: "2.0L TwinPower Turbo",
            fuelType: "Petrol / Diesel",
            mileage: "16.5 kmpl",
            horsepower: "258 HP",
            torque: "400 Nm",
            topSpeed: "250 km/h",
            acceleration: "5.8s",
            transmission: "8-Speed Steptronic",
            seating: 5,
            bootSpace: "480 L",
            fuelTank: "59 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#2c5f2d", "#1e3a5f"],
            features: ["Live Cockpit Professional", "BMW Intelligent Personal Assistant", "Wireless Apple CarPlay", "Ambient Lighting"],
            safety: ["Active Protection", "Attentiveness Assistant", "Cross-Traffic Alert", "Reversing Assistant"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?w=600&h=400&fit=crop",
            description: "The iconic sports sedan that defines the segment."
        },
        {
            id: "5-series",
            name: "BMW 5 Series",
            category: "series",
            price: 6890000,
            rating: 4.9,
            engine: "2.0L / 3.0L TwinPower Turbo",
            fuelType: "Petrol / Diesel / Hybrid",
            mileage: "17.4 kmpl",
            horsepower: "335 HP",
            torque: "450 Nm",
            topSpeed: "250 km/h",
            acceleration: "4.8s",
            transmission: "8-Speed Steptronic Sport",
            seating: 5,
            bootSpace: "530 L",
            fuelTank: "68 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#4a4a4a", "#1e3a5f", "#8B4513"],
            features: ["BMW Live Cockpit Professional", "Head-Up Display", "Gesture Control", "Executive Lounge Seating"],
            safety: ["Driving Assistant Professional", "Parking Assistant Plus", "Surround View Camera", "Emergency Stop Assistant"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1556189250-72ba954e96b5?w=600&h=400&fit=crop",
            description: "The executive sedan that sets the benchmark for luxury and technology."
        },
        {
            id: "7-series",
            name: "BMW 7 Series",
            category: "series",
            price: 18100000,
            rating: 5.0,
            engine: "3.0L / 4.4L V8 TwinPower Turbo",
            fuelType: "Petrol / Diesel / Hybrid / Electric",
            mileage: "15.2 kmpl",
            horsepower: "536 HP",
            torque: "750 Nm",
            topSpeed: "250 km/h",
            acceleration: "4.2s",
            transmission: "8-Speed Steptronic Sport",
            seating: 5,
            bootSpace: "540 L",
            fuelTank: "78 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#2c2c2c", "#1e3a5f", "#4a0e0e"],
            features: ["BMW Curved Display", "Bowers & Wilkins Diamond Surround", "Rear Seat Entertainment", "Air Suspension"],
            safety: ["Highway Assistant", "Active Cruise Control", "Evasion Aid", "Cross-Traffic Warning"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&h=400&fit=crop",
            description: "The ultimate expression of luxury and innovation."
        },
        {
            id: "8-series",
            name: "BMW 8 Series",
            category: "series",
            price: 15100000,
            rating: 4.9,
            engine: "4.4L V8 TwinPower Turbo",
            fuelType: "Petrol",
            mileage: "10.5 kmpl",
            horsepower: "523 HP",
            torque: "750 Nm",
            topSpeed: "250 km/h",
            acceleration: "3.7s",
            transmission: "8-Speed Steptronic Sport",
            seating: 4,
            bootSpace: "420 L",
            fuelTank: "68 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#1e3a5f", "#4a0e0e", "#2c5f2d"],
            features: ["M Sport Differential", "Integral Active Steering", "Laser Headlights", "Harman Kardon Logic 7"],
            safety: ["Active Blind Spot Detection", "Lane Change Warning", "Rear Collision Prevention", "Speed Limit Info"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&h=400&fit=crop",
            description: "The luxury grand tourer with breathtaking performance."
        }
    ],
    mseries: [
        {
            id: "m2",
            name: "BMW M2",
            category: "mseries",
            price: 10300000,
            rating: 4.9,
            engine: "3.0L Inline-6 M TwinPower Turbo",
            fuelType: "Petrol",
            mileage: "10.6 kmpl",
            horsepower: "453 HP",
            torque: "550 Nm",
            topSpeed: "285 km/h",
            acceleration: "4.1s",
            transmission: "6-Speed Manual / 8-Speed M Steptronic",
            seating: 4,
            bootSpace: "390 L",
            fuelTank: "52 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#e74c3c", "#1e3a5f"],
            features: ["M Carbon Roof", "Adaptive M Suspension", "M Sport Differential", "M Compound Brakes"],
            safety: ["M Dynamic Mode", "Active M Differential", "High-Performance Brakes", "Track-Ready Cooling"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&h=400&fit=crop",
            description: "Pure driving pleasure in its most concentrated form."
        },
        {
            id: "m3",
            name: "BMW M3",
            category: "mseries",
            price: 13000000,
            rating: 5.0,
            engine: "3.0L Inline-6 M TwinPower Turbo",
            fuelType: "Petrol",
            mileage: "10.2 kmpl",
            horsepower: "503 HP",
            torque: "650 Nm",
            topSpeed: "290 km/h",
            acceleration: "3.5s",
            transmission: "6-Speed Manual / 8-Speed M Steptronic",
            seating: 5,
            bootSpace: "480 L",
            fuelTank: "59 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#e74c3c", "#1e3a5f", "#f1c40f"],
            features: ["M Carbon Ceramic Brakes", "M Drive Professional", "Track Mode", "M Sound Control"],
            safety: ["M Traction Control", "Drift Analyzer", "M Laptimer", "Competition Package"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop",
            description: "The legendary high-performance sports sedan."
        },
        {
            id: "m4",
            name: "BMW M4",
            category: "mseries",
            price: 14200000,
            rating: 4.9,
            engine: "3.0L Inline-6 M TwinPower Turbo",
            fuelType: "Petrol",
            mileage: "9.8 kmpl",
            horsepower: "523 HP",
            torque: "650 Nm",
            topSpeed: "290 km/h",
            acceleration: "3.4s",
            transmission: "6-Speed Manual / 8-Speed M Steptronic",
            seating: 4,
            bootSpace: "440 L",
            fuelTank: "59 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#e74c3c", "#1e3a5f", "#9b59b6"],
            features: ["M Carbon Bucket Seats", "M Head-Up Display", "Adaptive LED Headlights", "Harman Kardon"],
            safety: ["M Dynamic Stability Control", "Active M Differential", "High-Performance Tires", "Reinforced Body"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1605515298946-d062f2e9da53?w=600&h=400&fit=crop",
            description: "The ultimate driving machine in coupe form."
        },
        {
            id: "m5",
            name: "BMW M5",
            category: "mseries",
            price: 19900000,
            rating: 5.0,
            engine: "4.4L V8 M TwinPower Turbo",
            fuelType: "Petrol",
            mileage: "9.1 kmpl",
            horsepower: "617 HP",
            torque: "750 Nm",
            topSpeed: "305 km/h",
            acceleration: "3.0s",
            transmission: "8-Speed M Steptronic",
            seating: 5,
            bootSpace: "530 L",
            fuelTank: "68 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#e74c3c", "#1e3a5f", "#2c5f2d"],
            features: ["M xDrive AWD", "M Carbon Ceramic Brakes", "M Sound Control", "Executive Lounge"],
            safety: ["M Dynamic Mode", "Active Roll Stabilization", "Integral Active Steering", "Night Vision"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1555215695-3004980adade?w=600&h=400&fit=crop",
            description: "The super sedan that defies physics."
        },
        {
            id: "m8",
            name: "BMW M8",
            category: "mseries",
            price: 24200000,
            rating: 5.0,
            engine: "4.4L V8 M TwinPower Turbo",
            fuelType: "Petrol",
            mileage: "8.8 kmpl",
            horsepower: "617 HP",
            torque: "750 Nm",
            topSpeed: "305 km/h",
            acceleration: "3.2s",
            transmission: "8-Speed M Steptronic",
            seating: 4,
            bootSpace: "420 L",
            fuelTank: "68 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#e74c3c", "#1e3a5f", "#f39c12"],
            features: ["M Carbon Exterior Package", "Bowers & Wilkins Diamond", "M Mode", "Carbon Fiber Trim"],
            safety: ["M Traction Control", "Active Protection", "Cross-Traffic Alert", "Evasion Aid"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&h=400&fit=crop",
            description: "The pinnacle of M performance luxury."
        },
        {
            id: "xm",
            name: "BMW XM",
            category: "mseries",
            price: 26200000,
            rating: 4.8,
            engine: "4.4L V8 M Hybrid TwinPower Turbo",
            fuelType: "Plug-in Hybrid",
            mileage: "61 km (Electric)",
            horsepower: "644 HP",
            torque: "800 Nm",
            topSpeed: "270 km/h",
            acceleration: "4.3s",
            transmission: "8-Speed M Steptronic",
            seating: 5,
            bootSpace: "527 L",
            fuelTank: "69 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#e74c3c", "#1e3a5f", "#2c5f2d"],
            features: ["M Hybrid Drive", "BMW Curved Display", "M Lounge Interior", "Active Roll Stabilization"],
            safety: ["High-Voltage Battery Protection", "Active Protection", "Parking Assistant Professional", "Head-Up Display"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&h=400&fit=crop",
            description: "The first standalone M model since the M1."
        }
    ],
    electric: [
        {
            id: "i4",
            name: "BMW i4",
            category: "electric",
            price: 7290000,
            rating: 4.7,
            engine: "Electric Motor",
            fuelType: "Electric",
            mileage: "590 km (Range)",
            horsepower: "536 HP",
            torque: "795 Nm",
            topSpeed: "225 km/h",
            acceleration: "3.9s",
            transmission: "Single-Speed Automatic",
            seating: 5,
            bootSpace: "470 L",
            fuelTank: "83.9 kWh Battery",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#1e3a5f", "#2c5f2d"],
            features: ["BMW Operating System 8.5", "BMW IconicSounds Electric", "Wireless Charging", "Heat Pump"],
            safety: ["Active Cruise Control", "Parking Assistant", "Surround View", "Emergency Lane Keeping"],
            warranty: "8 Years / 160,000 km Battery",
            image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=400&fit=crop",
            description: "The electric gran coupe with zero emissions."
        },
        {
            id: "i5",
            name: "BMW i5",
            category: "electric",
            price: 7290000,
            rating: 4.8,
            engine: "Electric Motor",
            fuelType: "Electric",
            mileage: "582 km (Range)",
            horsepower: "593 HP",
            torque: "820 Nm",
            topSpeed: "230 km/h",
            acceleration: "3.8s",
            transmission: "Single-Speed Automatic",
            seating: 5,
            bootSpace: "490 L",
            fuelTank: "81.2 kWh Battery",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#1e3a5f", "#4a0e0e"],
            features: ["BMW Operating System 8.5", "BMW Interaction Bar", "Air Suspension", "Executive Lounge"],
            safety: ["Highway Assistant", "Active Cruise Control", "Parking Assistant Professional", "Evasion Aid"],
            warranty: "8 Years / 160,000 km Battery",
            image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&h=400&fit=crop",
            description: "The electric business sedan redefined."
        },
        {
            id: "i7",
            name: "BMW i7",
            category: "electric",
            price: 20700000,
            rating: 4.9,
            engine: "Dual Electric Motors",
            fuelType: "Electric",
            mileage: "625 km (Range)",
            horsepower: "536 HP",
            torque: "745 Nm",
            topSpeed: "240 km/h",
            acceleration: "4.7s",
            transmission: "Single-Speed Automatic",
            seating: 5,
            bootSpace: "500 L",
            fuelTank: "101.7 kWh Battery",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#1e3a5f", "#4a0e0e", "#2c5f2d"],
            features: ["BMW Theatre Screen", "Bowers & Wilkins Diamond", "Executive Lounge Seating", "Sky Lounge"],
            safety: ["Highway Assistant", "Active Protection", "Emergency Stop Assistant", "Cross-Traffic Warning"],
            warranty: "8 Years / 160,000 km Battery",
            image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&h=400&fit=crop",
            description: "The electric luxury sedan that leads the future."
        },
        {
            id: "ix",
            name: "BMW iX",
            category: "electric",
            price: 12100000,
            rating: 4.8,
            engine: "Dual Electric Motors",
            fuelType: "Electric",
            mileage: "635 km (Range)",
            horsepower: "516 HP",
            torque: "765 Nm",
            topSpeed: "200 km/h",
            acceleration: "4.6s",
            transmission: "Single-Speed Automatic",
            seating: 5,
            bootSpace: "500 L",
            fuelTank: "111.5 kWh Battery",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#1e3a5f", "#2c5f2d", "#8B4513"],
            features: ["BMW Curved Display", "Shy Tech Design", "Air Suspension", "BMW Natural Interaction"],
            safety: ["Highway Assistant", "Parking Assistant Professional", "Surround View with 3D", "Evasion Aid"],
            warranty: "8 Years / 160,000 km Battery",
            image: "https://images.unsplash.com/photo-1605515298946-d062f2e9da53?w=600&h=400&fit=crop",
            description: "The visionary electric SAV with groundbreaking design."
        },
        {
            id: "ix1",
            name: "BMW iX1",
            category: "electric",
            price: 6690000,
            rating: 4.6,
            engine: "Dual Electric Motors",
            fuelType: "Electric",
            mileage: "440 km (Range)",
            horsepower: "308 HP",
            torque: "494 Nm",
            topSpeed: "180 km/h",
            acceleration: "5.6s",
            transmission: "Single-Speed Automatic",
            seating: 5,
            bootSpace: "490 L",
            fuelTank: "64.7 kWh Battery",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#1e3a5f", "#2c5f2d"],
            features: ["BMW Operating System 9", "Wireless Charging", "Panoramic Glass Roof", "Harman Kardon"],
            safety: ["Active Cruise Control", "Parking Assistant", "Lane Keeping Assistant", "Speed Limit Info"],
            warranty: "8 Years / 160,000 km Battery",
            image: "https://images.unsplash.com/photo-1555215695-3004980adade?w=600&h=400&fit=crop",
            description: "The compact electric SAV for urban adventures."
        }
    ],
    suv: [
        {
            id: "x1",
            name: "BMW X1",
            category: "suv",
            price: 4990000,
            rating: 4.5,
            engine: "2.0L TwinPower Turbo",
            fuelType: "Petrol / Diesel",
            mileage: "17.5 kmpl",
            horsepower: "201 HP",
            torque: "300 Nm",
            topSpeed: "225 km/h",
            acceleration: "7.4s",
            transmission: "7-Speed DCT",
            seating: 5,
            bootSpace: "540 L",
            fuelTank: "51 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#1e3a5f", "#2c5f2d"],
            features: ["BMW Operating System 9", "Wireless Apple CarPlay", "Panoramic Sunroof", "Harman Kardon"],
            safety: ["Active Cruise Control", "Parking Assistant", "Lane Departure Warning", "Speed Limit Info"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1556189250-72ba954e96b5?w=600&h=400&fit=crop",
            description: "The versatile compact SAV for every journey."
        },
        {
            id: "x3",
            name: "BMW X3",
            category: "suv",
            price: 6890000,
            rating: 4.7,
            engine: "2.0L / 3.0L TwinPower Turbo",
            fuelType: "Petrol / Diesel",
            mileage: "16.5 kmpl",
            horsepower: "382 HP",
            torque: "500 Nm",
            topSpeed: "250 km/h",
            acceleration: "4.4s",
            transmission: "8-Speed Steptronic",
            seating: 5,
            bootSpace: "550 L",
            fuelTank: "60 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#1e3a5f", "#2c5f2d", "#8B4513"],
            features: ["BMW Live Cockpit Professional", "Head-Up Display", "Wireless Charging", "Ambient Lighting"],
            safety: ["Driving Assistant Professional", "Parking Assistant Plus", "Surround View", "Cross-Traffic Alert"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop",
            description: "The athletic mid-size SAV with dynamic handling."
        },
        {
            id: "x5",
            name: "BMW X5",
            category: "suv",
            price: 9690000,
            rating: 4.9,
            engine: "3.0L / 4.4L V8 TwinPower Turbo",
            fuelType: "Petrol / Diesel / Hybrid",
            mileage: "14.8 kmpl",
            horsepower: "523 HP",
            torque: "750 Nm",
            topSpeed: "250 km/h",
            acceleration: "4.3s",
            transmission: "8-Speed Steptronic Sport",
            seating: 5,
            bootSpace: "650 L",
            fuelTank: "80 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#1e3a5f", "#2c5f2d", "#4a0e0e"],
            features: ["BMW Curved Display", "Air Suspension", "Executive Lounge", "Bowers & Wilkins"],
            safety: ["Highway Assistant", "Parking Assistant Professional", "Night Vision", "Evasion Aid"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&h=400&fit=crop",
            description: "The luxury SAV that defines the segment."
        },
        {
            id: "x6",
            name: "BMW X6",
            category: "suv",
            price: 10300000,
            rating: 4.8,
            engine: "3.0L / 4.4L V8 TwinPower Turbo",
            fuelType: "Petrol / Diesel",
            mileage: "13.5 kmpl",
            horsepower: "523 HP",
            torque: "750 Nm",
            topSpeed: "250 km/h",
            acceleration: "4.2s",
            transmission: "8-Speed Steptronic Sport",
            seating: 5,
            bootSpace: "580 L",
            fuelTank: "80 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#1e3a5f", "#e74c3c", "#2c5f2d"],
            features: ["M Sport Package", "Iconic Glow Kidney Grille", "Air Suspension", "Harman Kardon"],
            safety: ["Active Protection", "Parking Assistant Professional", "Surround View", "Cross-Traffic Warning"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&h=400&fit=crop",
            description: "The original sports activity coupe with bold design."
        },
        {
            id: "x7",
            name: "BMW X7",
            category: "suv",
            price: 13100000,
            rating: 4.9,
            engine: "3.0L / 4.4L V8 TwinPower Turbo",
            fuelType: "Petrol / Diesel",
            mileage: "12.5 kmpl",
            horsepower: "523 HP",
            torque: "750 Nm",
            topSpeed: "250 km/h",
            acceleration: "4.7s",
            transmission: "8-Speed Steptronic Sport",
            seating: 7,
            bootSpace: "750 L",
            fuelTank: "83 L",
            colors: ["#1a1a1a", "#c0c0c0", "#ffffff", "#1e3a5f", "#4a0e0e", "#2c5f2d"],
            features: ["BMW Curved Display", "Sky Lounge Panoramic Roof", "Executive Lounge Seating", "Bowers & Wilkins Diamond"],
            safety: ["Highway Assistant", "Parking Assistant Professional", "Surround View with 3D", "Evasion Aid"],
            warranty: "3 Years / Unlimited KMs",
            image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&h=400&fit=crop",
            description: "The luxury SAV with commanding presence and 7 seats."
        }
    ]
};

// ===== UTILITY FUNCTIONS =====
function formatPrice(price) {
    return "₹" + (price / 100000).toFixed(2) + " Lakh";
}

function formatPriceFull(price) {
    return "₹" + price.toLocaleString("en-IN");
}

function generateStars(rating) {
    let stars = "";
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

function getAllCars() {
    return [...carData.series, ...carData.mseries, ...carData.electric, ...carData.suv];
}

// ===== LOADING SCREEN =====
document.addEventListener("DOMContentLoaded", function() {
    const loadingScreen = document.getElementById("loading-screen");
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add("hidden");
        }, 2200);
    }

    initNavigation();
    initThemeToggle();
    initScrollAnimations();
    initBackToTop();
    initCounters();
    initWishlist();
    initSearch();
    initFAQ();
    initGallery();
    initEMICalculator();
    initTestDriveForm();
    initContactForm();
    initComparePage();
    initCarPages();
});

// ===== NAVIGATION =====
function initNavigation() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Active nav link
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
}

// ===== THEME TOGGLE =====
function initThemeToggle() {
    const themeToggle = document.getElementById("theme-toggle");
    if (!themeToggle) return;

    const savedTheme = localStorage.getItem("bmw-theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("bmw-theme", newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector("#theme-toggle i");
    if (icon) {
        icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
    }
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".animate-on-scroll").forEach(el => {
        observer.observe(el);
    });
}

// ===== BACK TO TOP =====
function initBackToTop() {
    const backToTop = document.getElementById("back-to-top");
    if (!backToTop) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ===== ANIMATED COUNTERS =====
function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute("data-count"));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        counter.textContent = target.toLocaleString();
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current).toLocaleString();
                    }
                }, 16);

                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ===== WISHLIST =====
function initWishlist() {
    updateWishlistCounter();
}

function getWishlist() {
    return JSON.parse(localStorage.getItem("bmw-wishlist") || "[]");
}

function toggleWishlist(carId) {
    let wishlist = getWishlist();
    const index = wishlist.indexOf(carId);

    if (index > -1) {
        wishlist.splice(index, 1);
        showToast("Removed from wishlist", "info");
    } else {
        wishlist.push(carId);
        showToast("Added to wishlist", "success");
    }

    localStorage.setItem("bmw-wishlist", JSON.stringify(wishlist));
    updateWishlistCounter();

    // Update button states
    document.querySelectorAll(`[data-wishlist="${carId}"]`).forEach(btn => {
        btn.classList.toggle("active", index === -1);
    });
}

function updateWishlistCounter() {
    const count = getWishlist().length;
    document.querySelectorAll(".wishlist-count").forEach(el => {
        el.textContent = count;
        el.style.display = count > 0 ? "flex" : "none";
    });
}

function isInWishlist(carId) {
    return getWishlist().includes(carId);
}

// ===== SEARCH =====
function initSearch() {
    const searchInput = document.getElementById("search-input");
    if (!searchInput) return;

    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length < 2) {
            document.querySelectorAll(".car-card").forEach(card => {
                card.style.display = "";
            });
            return;
        }

        document.querySelectorAll(".car-card").forEach(card => {
            const title = card.querySelector(".car-card-title")?.textContent.toLowerCase() || "";
            const specs = card.textContent.toLowerCase();
            if (title.includes(query) || specs.includes(query)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// ===== FAQ =====
function initFAQ() {
    document.querySelectorAll(".faq-question").forEach(question => {
        question.addEventListener("click", () => {
            const item = question.parentElement;
            const isActive = item.classList.contains("active");

            // Close all
            document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("active"));

            // Open clicked if wasn't active
            if (!isActive) {
                item.classList.add("active");
            }
        });
    });
}

// ===== GALLERY LIGHTBOX =====
function initGallery() {
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");

    if (!lightbox || galleryItems.length === 0) return;

    let currentIndex = 0;
    const images = Array.from(galleryItems).map(item => item.querySelector("img").src);

    galleryItems.forEach((item, index) => {
        item.addEventListener("click", () => {
            currentIndex = index;
            openLightbox(images[currentIndex]);
        });
    });

    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev")?.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentIndex];
    });
    document.getElementById("lightbox-next")?.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % images.length;
        lightboxImg.src = images[currentIndex];
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") document.getElementById("lightbox-prev")?.click();
        if (e.key === "ArrowRight") document.getElementById("lightbox-next")?.click();
    });
}

function openLightbox(src) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    if (lightbox && lightboxImg) {
        lightboxImg.src = src;
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (lightbox) {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
    }
}

// ===== EMI CALCULATOR =====
function initEMICalculator() {
    const calculateBtn = document.getElementById("calculate-emi");
    if (!calculateBtn) return;

    calculateBtn.addEventListener("click", calculateEMI);

    // Calculate on input change
    ["car-price", "down-payment", "interest-rate", "loan-tenure"].forEach(id => {
        document.getElementById(id)?.addEventListener("input", calculateEMI);
    });
}

function calculateEMI() {
    const price = parseFloat(document.getElementById("car-price")?.value) || 0;
    const downPayment = parseFloat(document.getElementById("down-payment")?.value) || 0;
    const interestRate = parseFloat(document.getElementById("interest-rate")?.value) || 0;
    const tenure = parseFloat(document.getElementById("loan-tenure")?.value) || 0;

    const loanAmount = price - downPayment;
    const monthlyRate = interestRate / (12 * 100);
    const numPayments = tenure * 12;

    let emi = 0;
    let totalPayment = 0;
    let totalInterest = 0;

    if (loanAmount > 0 && interestRate > 0 && tenure > 0) {
        emi = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments) / 
              (Math.pow(1 + monthlyRate, numPayments) - 1);
        totalPayment = emi * numPayments;
        totalInterest = totalPayment - loanAmount;
    }

    // Update display
    const emiEl = document.getElementById("emi-result");
    const loanEl = document.getElementById("loan-amount");
    const interestEl = document.getElementById("total-interest");
    const totalEl = document.getElementById("total-payment");

    if (emiEl) emiEl.textContent = "₹" + Math.round(emi).toLocaleString("en-IN");
    if (loanEl) loanEl.textContent = "₹" + Math.round(loanAmount).toLocaleString("en-IN");
    if (interestEl) interestEl.textContent = "₹" + Math.round(totalInterest).toLocaleString("en-IN");
    if (totalEl) totalEl.textContent = "₹" + Math.round(totalPayment).toLocaleString("en-IN");

    // Update chart
    updateEMIChart(loanAmount, totalInterest);
}

function updateEMIChart(principal, interest) {
    const canvas = document.getElementById("emi-chart");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const total = principal + interest;

    if (total === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
    }

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 20;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Principal slice
    const principalAngle = (principal / total) * 2 * Math.PI;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI / 2, -Math.PI / 2 + principalAngle);
    ctx.closePath();
    ctx.fillStyle = "#0066B1";
    ctx.fill();

    // Interest slice
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI / 2 + principalAngle, -Math.PI / 2 + 2 * Math.PI);
    ctx.closePath();
    ctx.fillStyle = "#4A90D9";
    ctx.fill();

    // Center hole (donut)
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.5, 0, 2 * Math.PI);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--bmw-dark-gray").trim() || "#1A1A1A";
    ctx.fill();

    // Labels
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "center";
    ctx.fillText("EMI Breakdown", centerX, centerY - 10);
    ctx.font = "12px Arial";
    ctx.fillStyle = "#C0C0C0";
    ctx.fillText("Principal + Interest", centerX, centerY + 10);
}

// ===== TEST DRIVE FORM =====
function initTestDriveForm() {
    const form = document.getElementById("test-drive-form");
    if (!form) return;

    // Populate models
    const modelSelect = document.getElementById("preferred-model");
    if (modelSelect) {
        getAllCars().forEach(car => {
            const option = document.createElement("option");
            option.value = car.id;
            option.textContent = car.name;
            modelSelect.appendChild(option);
        });
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let isValid = true;

        // Validate required fields
        form.querySelectorAll("[required]").forEach(field => {
            const errorEl = field.parentElement.querySelector(".form-error");
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = "#e74c3c";
                if (errorEl) errorEl.classList.add("show");
            } else {
                field.style.borderColor = "";
                if (errorEl) errorEl.classList.remove("show");
            }
        });

        // Validate email
        const email = document.getElementById("email");
        if (email && email.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                isValid = false;
                email.style.borderColor = "#e74c3c";
            }
        }

        // Validate phone
        const phone = document.getElementById("phone");
        if (phone && phone.value) {
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phone.value.replace(/\D/g, ""))) {
                isValid = false;
                phone.style.borderColor = "#e74c3c";
            }
        }

        if (isValid) {
            const successMsg = document.getElementById("success-message");
            if (successMsg) {
                successMsg.classList.add("show");
                form.reset();
                setTimeout(() => {
                    successMsg.classList.remove("show");
                }, 5000);
            }
        }
    });
}

// ===== CONTACT FORM =====
function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let isValid = true;
        form.querySelectorAll("[required]").forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = "#e74c3c";
            } else {
                field.style.borderColor = "";
            }
        });

        if (isValid) {
            showToast("Message sent successfully!", "success");
            form.reset();
        }
    });
}

// ===== COMPARE PAGE =====
function initComparePage() {
    const compareContainer = document.getElementById("compare-container");
    if (!compareContainer) return;

    const urlParams = new URLSearchParams(window.location.search);
    const carIds = urlParams.get("cars")?.split(",") || [];

    if (carIds.length < 2) {
        compareContainer.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-balance-scale" style="font-size: 4rem; color: var(--bmw-blue); margin-bottom: 20px;"></i>
                <h3>Select Cars to Compare</h3>
                <p class="text-muted">Please select at least 2 cars from our collection to compare.</p>
                <a href="series.html" class="btn-bmw btn-bmw-primary mt-3">Browse Cars</a>
            </div>
        `;
        return;
    }

    const cars = getAllCars().filter(car => carIds.includes(car.id));
    renderCompareTable(cars);
}

function renderCompareTable(cars) {
    const container = document.getElementById("compare-container");
    if (!container || cars.length < 2) return;

    const specs = [
        { key: "price", label: "Price", format: v => formatPriceFull(v) },
        { key: "engine", label: "Engine" },
        { key: "fuelType", label: "Fuel Type" },
        { key: "horsepower", label: "Horsepower" },
        { key: "torque", label: "Torque" },
        { key: "topSpeed", label: "Top Speed" },
        { key: "acceleration", label: "0-100 km/h" },
        { key: "mileage", label: "Mileage / Range" },
        { key: "transmission", label: "Transmission" },
        { key: "seating", label: "Seating" },
        { key: "bootSpace", label: "Boot Space" },
        { key: "fuelTank", label: "Fuel Tank / Battery" },
        { key: "rating", label: "Rating", format: v => generateStars(v) }
    ];

    let html = `
        <div class="compare-table-wrapper">
            <table class="compare-table">
                <thead>
                    <tr>
                        <th>Specification</th>
                        ${cars.map(car => `
                            <th class="compare-car-header">
                                <img src="${car.image}" alt="${car.name}">
                                <h4>${car.name}</h4>
                                <div class="price">${formatPriceFull(car.price)}</div>
                            </th>
                        `).join("")}
                    </tr>
                </thead>
                <tbody>
                    ${specs.map(spec => `
                        <tr>
                            <td><strong>${spec.label}</strong></td>
                            ${cars.map(car => `
                                <td class="${spec.key === 'price' || spec.key === 'horsepower' ? 'highlight' : ''}">
                                    ${spec.format ? spec.format(car[spec.key]) : car[spec.key]}
                                </td>
                            `).join("")}
                        </tr>
                    `).join("")}
                    <tr>
                        <td><strong>Key Features</strong></td>
                        ${cars.map(car => `
                            <td>${car.features.slice(0, 3).join(", ")}</td>
                        `).join("")}
                    </tr>
                    <tr>
                        <td><strong>Safety Features</strong></td>
                        ${cars.map(car => `
                            <td>${car.safety.slice(0, 3).join(", ")}</td>
                        `).join("")}
                    </tr>
                    <tr>
                        <td><strong>Actions</strong></td>
                        ${cars.map(car => `
                            <td>
                                <a href="test-drive.html?model=${car.id}" class="btn-bmw btn-bmw-primary" style="padding: 8px 20px; font-size: 0.75rem;">
                                    <i class="fas fa-calendar-check"></i> Book Test Drive
                                </a>
                            </td>
                        `).join("")}
                    </tr>
                </tbody>
            </table>
        </div>
    `;

    container.innerHTML = html;
}

function addToCompare(carId) {
    let compareList = JSON.parse(localStorage.getItem("bmw-compare") || "[]");

    if (compareList.includes(carId)) {
        showToast("Already in compare list", "info");
        return;
    }

    if (compareList.length >= 3) {
        showToast("You can compare up to 3 cars", "warning");
        return;
    }

    compareList.push(carId);
    localStorage.setItem("bmw-compare", JSON.stringify(compareList));
    showToast("Added to compare", "success");
}

function goToCompare() {
    const compareList = JSON.parse(localStorage.getItem("bmw-compare") || "[]");
    if (compareList.length < 2) {
        showToast("Select at least 2 cars to compare", "warning");
        return;
    }
    window.location.href = `compare.html?cars=${compareList.join(",")}`;
}

// ===== CAR PAGES =====
function initCarPages() {
    const carGrid = document.getElementById("car-grid");
    if (!carGrid) return;

    const pageType = carGrid.dataset.category;
    const cars = carData[pageType] || [];

    renderCarGrid(cars, carGrid);
    initFilters(cars, carGrid);
}

function renderCarGrid(cars, container) {
    if (!container) return;

    container.innerHTML = cars.map(car => `
        <div class="col-lg-4 col-md-6 mb-4 car-card-wrapper" data-category="${car.category}">
            <div class="car-card">
                <div class="car-card-image">
                    <img src="${car.image}" alt="${car.name}" loading="lazy">
                    <span class="car-card-badge">${car.category === 'mseries' ? 'M Performance' : car.category === 'electric' ? 'Electric' : 'New'}</span>
                    <button class="car-card-wishlist ${isInWishlist(car.id) ? 'active' : ''}" 
                            data-wishlist="${car.id}" 
                            onclick="toggleWishlist('${car.id}')"
                            title="Add to Wishlist">
                        <i class="${isInWishlist(car.id) ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
                <div class="car-card-content">
                    <h3 class="car-card-title">${car.name}</h3>
                    <div class="car-card-rating">${generateStars(car.rating)}</div>
                    <div class="car-card-price">${formatPriceFull(car.price)} <span>Onwards</span></div>
                    <div class="car-card-specs">
                        <div class="car-card-spec"><i class="fas fa-engine"></i> ${car.engine.split(" ")[0]}</div>
                        <div class="car-card-spec"><i class="fas fa-gas-pump"></i> ${car.fuelType}</div>
                        <div class="car-card-spec"><i class="fas fa-tachometer-alt"></i> ${car.horsepower}</div>
                        <div class="car-card-spec"><i class="fas fa-road"></i> ${car.mileage}</div>
                    </div>
                    <div class="car-card-actions">
                        <a href="test-drive.html?model=${car.id}" class="btn-bmw btn-bmw-primary">
                            <i class="fas fa-calendar-check"></i> Test Drive
                        </a>
                        <button class="btn-bmw btn-bmw-glass" onclick="addToCompare('${car.id}')">
                            <i class="fas fa-balance-scale"></i> Compare
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

function initFilters(cars, container) {
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter;
            document.querySelectorAll(".car-card-wrapper").forEach(wrapper => {
                if (filter === "all" || wrapper.dataset.category === filter) {
                    wrapper.style.display = "";
                } else {
                    wrapper.style.display = "none";
                }
            });
        });
    });
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: ${type === "success" ? "#27ae60" : type === "warning" ? "#f39c12" : "#0066B1"};
        color: white;
        padding: 15px 30px;
        border-radius: 8px;
        font-weight: 500;
        z-index: 10001;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        transition: transform 0.4s ease;
        display: flex;
        align-items: center;
        gap: 10px;
    `;

    const icon = type === "success" ? "fa-check-circle" : type === "warning" ? "fa-exclamation-triangle" : "fa-info-circle";
    toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.transform = "translateX(-50%) translateY(0)";
    });

    setTimeout(() => {
        toast.style.transform = "translateX(-50%) translateY(100px)";
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ===== HERO SLIDER (if exists) =====
function initHeroSlider() {
    const heroSlider = document.getElementById("hero-slider");
    if (!heroSlider || typeof Swiper === "undefined") return;

    new Swiper("#hero-slider", {
        loop: true,
        autoplay: { delay: 5000, disableOnInteraction: false },
        effect: "fade",
        fadeEffect: { crossFade: true },
        pagination: { el: ".swiper-pagination", clickable: true },
        navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" }
    });
}

// ===== FEATURED SLIDER =====
function initFeaturedSlider() {
    const featuredSlider = document.getElementById("featured-slider");
    if (!featuredSlider || typeof Swiper === "undefined") return;

    new Swiper("#featured-slider", {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: { delay: 4000, disableOnInteraction: false },
        pagination: { el: ".swiper-pagination", clickable: true },
        navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
        breakpoints: {
            576: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 }
        }
    });
}

// ===== TESTIMONIAL SLIDER =====
function initTestimonialSlider() {
    const testimonialSlider = document.getElementById("testimonial-slider");
    if (!testimonialSlider || typeof Swiper === "undefined") return;

    new Swiper("#testimonial-slider", {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: { delay: 5000, disableOnInteraction: false },
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 }
        }
    });
}

// ===== NEWSLETTER =====
function initNewsletter() {
    const form = document.getElementById("newsletter-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = form.querySelector("input[type='email']")?.value;
        if (email) {
            showToast("Thank you for subscribing!", "success");
            form.reset();
        }
    });
}

// Initialize all sliders after DOM ready
document.addEventListener("DOMContentLoaded", () => {
    initHeroSlider();
    initFeaturedSlider();
    initTestimonialSlider();
    initNewsletter();
});
