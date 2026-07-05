// Central product data. In a real app this would come from an API.

export const CATEGORIES = [
  "All",
  "Men's Fashion",
  "Women's Fashion",
  "Electronics",
  "Home & Kitchen",
  "Beauty",
  "Sports",
  "Accessories",
];

export const PRODUCTS = [
  {
    id: 1,
    name: "Men Black T-Shirt",
    category: "Men's Fashion",
    price: 499,
    rating: 4.1,
    reviews: 40,
    color: "#18181b",
    image:
      "https://images.unsplash.com/photo-1682731500074-0a45a3408fc5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG1lbiUyMGJsYWNrJTIwdGhzaXJ0JTIwZWNvbW1tZXJjZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 2,
    name: "Floral Dress",
    category: "Women's Fashion",
    price: 1299,
    rating: 4.3,
    reviews: 25,
    image:
      "https://images.unsplash.com/photo-1511130558090-00af810c21b1?q=80&w=389&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    color: "#fecdd3",
  },
  {
    id: 3,
    name: "Boat Headphones",
    category: "Electronics",
    price: 1999,
    rating: 4.4,
    reviews: 80,
    image:
      "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?q=80&w=813&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    color: "#1e293b",
  },
  {
    id: 4,
    name: "Ray-Ban Sunglasses",
    category: "Accessories",
    price: 6499,
    rating: 4.6,
    reviews: 110,
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UmF5LUJhbiUyMFN1bmdsYXNzZXN8ZW58MHx8MHx8fDA%3D",
    color: "#fde68a",
  },
  {
    id: 5,
    name: "Adidas Shoes",
    category: "Sports",
    price: 2999,
    rating: 4.4,
    reviews: 70,
    color: "#f5f5f5",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2hvZXMlMjBmb3IlMjBlY29tbWVyY2V8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 6,
    name: "iPhone 14",
    category: "Electronics",
    price: 79900,
    rating: 4.7,
    reviews: 150,
    image:
      "https://images.unsplash.com/photo-1759588071814-f960ed8f7ee8?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    color: "#1e1b4b",
  },
  {
    id: 7,
    name: "Indoor Plant",
    category: "Home & Kitchen",
    price: 499,
    rating: 4.2,
    reviews: 30,
    image:
      "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aW5kb29yJTIwcGxhbnR8ZW58MHx8MHx8fDA%3D",
    color: "#dcfce7",
  },
  {
    id: 8,
    name: "Perfume",
    category: "Beauty",
    price: 899,
    rating: 4.1,
    reviews: 20,
    image:
      "https://plus.unsplash.com/premium_photo-1732043121150-4736a0ecba5b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVyZnVtZSUyMGltYWdlJTIwZWNvbW1lcmNlfGVufDB8fDB8fHww",
    color: "#fefce8",
  },
  {
    id: 9,
    name: "Nike Air Max",
    category: "Sports",
    price: 4499,
    mrp: 6999,
    rating: 4.5,
    reviews: 120,
    image:
      "https://images.unsplash.com/photo-1605408499391-6368c628ef42?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8TklrZSUyMHNob2VzJTIwaW1hZ2UlMjBlY29tbWVyY2V8ZW58MHx8MHx8fDA%3D",
    color: "#f5f5f5",
    description:
      "Experience unbeatable comfort and style with the Nike Air Max. Perfect for running and everyday wear.",
    fullDescription:
      "The Nike Air Max delivers lightweight cushioning and a sleek design that carries you from the street to the studio without missing a beat. Breathable mesh uppers keep feet cool while the signature air-cushioned sole absorbs every step.",
    sizes: [7, 8, 9, 10, 11],
  },
  {
    id: 10,
    name: "Rolex Watch",
    category: "Accessories",
    price: 50000,
    mrp: 44000,
    rating: 4.3,
    reviews: 80,
    image:
      "https://images.unsplash.com/photo-1730757679771-b53e798846cf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFJvbGV4JTIwd2F0Y2h8ZW58MHx8MHx8fDA%3D",
    color: "#18181b",
  },
  {
    id: 11,
    name: "HP Laptop",
    category: "Electronics",
    price: 54990,
    mrp: 64990,
    rating: 4.6,
    reviews: 150,
    image: "https://images.pexels.com/photos/16675632/pexels-photo-16675632.jpeg",
    color: "#e0f2fe",
  },
  {
    id: 13,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 799,
    mrp: 1299,
    rating: 4.3,
    reviews: 45,
    color: "#e5e7eb",
    image:
      "https://plus.unsplash.com/premium_photo-1760761216868-7503c2f5c892?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fG1vdXNlJTIwd2lybGVzc3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 15,
    name: "Floral Maxi Dress",
    category: "Women's Fashion",
    price: 1599,
    mrp: 2499,
    rating: 4.4,
    reviews: 55,
    color: "#fce7f3",
    image:
      "https://plus.unsplash.com/premium_photo-1668443422755-70fd6c915165?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fEZsb3JhbCUyME1heGklMjBEcmVzcyUyMnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 16,
    name: "Women's Denim Jacket",
    category: "Women's Fashion",
    price: 1899,
    mrp: 2999,
    rating: 4.3,
    reviews: 40,
    color: "#dbeafe",
    image:
      "https://images.unsplash.com/photo-1659477373039-7fa49011ccb7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHdvbWVuJTIwZGVuaW0lMjBqYWNrZXQlMjBlY2NvbWVyZWNlfGVufDB8fDB8fHww",
  },
  {
    id: 17,
    name: "High-Waist Palazzo Pants",
    category: "Women's Fashion",
    price: 999,
    mrp: 1499,
    rating: 4.1,
    reviews: 22,
    color: "#f5f5f4",
    image:
      "https://images.unsplash.com/photo-1687825515654-23620796760c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SGlnaC1XYWlzdCUyMFBhbGF6em8lMjBQYW50cyUyMGVjb21tZXJjZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 18,
    name: "Silk Wrap Blouse",
    category: "Women's Fashion",
    price: 1299,
    mrp: 1999,
    rating: 4.5,
    reviews: 33,
    color: "#fee2e2",
    image:
      "https://images.unsplash.com/photo-1729146768775-3662af38016e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fFNpbGslMjBCbG91c2UlMjBlY29tbWVyY2V8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 19,
    name: "Ethnic Anarkali Kurta",
    category: "Women's Fashion",
    price: 1799,
    mrp: 2799,
    rating: 4.6,
    reviews: 68,
    color: "#fef9c3",
    image:
      "https://images.unsplash.com/photo-1597983073750-16f5ded1321f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RXRobmljJTIwQW5hcmthbGklMjBLdXJ0YWVjb21tZXJjZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 20,
    name: "Women's Crop Top",
    category: "Women's Fashion",
    price: 499,
    mrp: 799,
    rating: 4.0,
    reviews: 15,
    color: "#e0e7ff",
    image:
      "https://images.unsplash.com/photo-1711188054272-732954c4c54b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29tZW4lMjBjcm9wJTIwdG9wJTIwZWNvbW1lcmNlfGVufDB8fDB8fHww",
  },
  {
    id: 21,
    name: "Leather Backpack",
    category: "Home & Kitchen",
    price: 1799,
    mrp: 2999,
    rating: 4.2,
    reviews: 60,
    image: "https://images.pexels.com/photos/17426951/pexels-photo-17426951.jpeg",
    color: "#78350f",
  },
];

export const FEATURED_IDS = [9, 10, 11, 13];

export const currency = (n) => `₹${n.toLocaleString("en-IN")}`;