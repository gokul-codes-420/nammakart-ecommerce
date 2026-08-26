import mongoose from "mongoose";
import Product from "./models/Product.js";

const productsDummyData = [
  {
    _id: "67a1f4e43f34a77b6dde9144",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Apple AirPods 4 Wireless Earbuds with Active Noise Cancellation",
    description: "Apple AirPods 4 Wireless Earbuds with Active Noise Cancellation provide excellent sound, active noise cancellation, and a comfortable fit. The USB-C case ensures quick charging, and they pair seamlessly with Apple devices for an effortless audio experience.",
    price: 17900,
    offerPrice: 16900,
    image: [
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/k4dafzhwhgcn5tnoylrw.webp",
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/j212frakb8hdrhvhajhg.webp",
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/imwuugqxsajuwqpkegb5.webp",
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/k1oqaslw5tb3ebw01vvj.webp",
    ],
    category: "Earphone",
    date: 1738667236865,
    __v: 0,
  },
  {
    _id: "67a1f52e3f34a77b6dde914a",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Bose QuietComfort 45",
    description: "The Bose QuietComfort 45 headphones are engineered for exceptional sound quality and unparalleled noise cancellation. With a 24-hour battery life and comfortable, lightweight design, these headphones deliver premium audio for any environment. Whether on a flight, in the office, or at home, the Bose QC45 blocks out distractions, offering an immersive listening experience.",
    price: 29900,
    offerPrice: 22990,
    image: [
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/m16coelz8ivkk9f0nwrz.webp",
    ],
    category: "Headphone",
    date: 1738667310300,
    __v: 0,
  },
  {
    _id: "67a1f5663f34a77b6dde914c",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "OnePlus Nord CE6 Lite 5G 128 GB, 8 GB RAM, Vivid Mint, Mobile Phone",
    description: "The OnePlus Nord CE6 Lite 5G offers an all-encompassing mobile experience with its advanced AMOLED display, offering vibrant visuals and smooth interactions. Equipped with cutting-edge technology, this phone delivers outstanding performance. With powerful hardware, a sleek design, and long battery life, it is perfect for those who demand the best in mobile innovation.",
    price: 33999,
    offerPrice: 26999,
    image: [
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/xjd4eprpwqs7odbera1w.webp",
    ],
    category: "Smartphone",
    date: 1738667366224,
    __v: 0,
  },
  {
    _id: "67a1f5993f34a77b6dde914e",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Garmin Venu 2",
    description: "The Garmin Venu 2 smartwatch blends advanced fitness tracking with sophisticated design, offering a wealth of features such as heart rate monitoring, GPS, and sleep tracking. Built with a 24-hour battery life, this watch is ideal for fitness enthusiasts and anyone looking to enhance their daily lifestyle. With a stunning AMOLED display and customizable watch faces, the Venu 2 combines technology with style seamlessly.",
    price: 37990,
    offerPrice: 32990,
    image: [
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/hdfi4u3fmprazpnrnaga.webp",
    ],
    category: "Earphone",
    date: 1738667417511,
    __v: 0,
  },
  {
    _id: "67a1f5ef3f34a77b6dde9150",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "PlayStation 5",
    description: "The PlayStation 5 takes gaming to the next level with ultra-HD graphics, a powerful 825GB SSD, and ray tracing technology for realistic visuals. Whether you're into high-action games or immersive storytelling, the PS5 delivers fast loading times, seamless gameplay, and stunning visuals. It's a must-have for any serious gamer looking for the ultimate gaming experience.",
    price: 54990,
    offerPrice: 44990,
    image: [
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/dd3l13vfoartrgbvkkh5.webp",
    ],
    category: "Accessories",
    date: 1738667503075,
    __v: 0,
  },
  {
    _id: "67a1f70c3f34a77b6dde9156",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Canon EOS R5",
    description: "The Canon EOS R5 is a game-changing mirrorless camera with a 45MP full-frame sensor, offering ultra-high resolution and the ability to shoot 8K video. Whether you're capturing professional-quality stills or cinematic video footage, this camera delivers exceptional clarity, speed, and color accuracy. With advanced autofocus and in-body stabilization, the R5 is ideal for photographers and videographers alike.",
    price: 339990,
    offerPrice: 299990,
    image: [
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/r5h370zuujvrw461c6wy.webp",
    ],
    category: "Camera",
    date: 1738667788883,
    __v: 0,
  },
  {
    _id: "67a1f7c93f34a77b6dde915a",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "MacBook Pro 16",
    description: "The MacBook Pro 16, powered by Apple's M2 Pro chip, offers outstanding performance with 16GB RAM and a 512GB SSD. Whether you're editing high-resolution video, developing software, or multitasking with ease, this laptop can handle the toughest tasks. It features a stunning Retina display with True Tone technology, making it a top choice for professionals in creative industries or anyone who demands premium performance in a portable form.",
    price: 249900,
    offerPrice: 229900,
    image: [
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/rzri7kytphxalrm9rubd.webp",
    ],
    category: "Laptop",
    date: 1738667977644,
    __v: 0,
  },
  {
    _id: "67a1f8363f34a77b6dde915c",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Sony WF-1000XM5",
    description: "Sony WF-1000XM5 true wireless earbuds deliver immersive sound with Hi-Res Audio and advanced noise cancellation technology. Designed for comfort and quality, they provide a stable, snug fit for a secure listening experience. Whether you're working out or traveling, these earbuds will keep you connected with the world around you while enjoying rich, clear sound.",
    price: 24990,
    offerPrice: 21990,
    image: [
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/e3zjaupyumdkladmytke.webp",
    ],
    category: "Earphone",
    date: 1738668086331,
    __v: 0,
  },
  {
    _id: "67a1f85e3f34a77b6dde915e",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Samsung Projector 4k",
    description: "The Samsung 4K Projector offers an immersive cinematic experience with ultra-high-definition visuals and realistic color accuracy. Equipped with a built-in speaker, it delivers rich sound quality to complement its stunning 4K resolution. Perfect for movie nights, gaming, or presentations, this projector is the ultimate choice for creating an at-home theater experience or professional setting.",
    price: 150000,
    offerPrice: 125000,
    image: [
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/qqdcly8a8vkyciy9g0bw.webp",
    ],
    category: "Accessories",
    date: 1738668126660,
    __v: 0,
  },
  {
    _id: "67a1fa4b3f34a77b6dde9166",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "ASUS ROG Zephyrus G16",
    description: "The ASUS ROG Zephyrus G16 gaming laptop is powered by the Intel Core i9 processor and features an RTX 4070 GPU, delivering top-tier gaming and performance. With 16GB of RAM and a 1TB SSD, this laptop is designed for gamers who demand extreme power, speed, and storage. Equipped with a stunning 16-inch display, it's built to handle the most demanding titles and applications with ease.",
    price: 179990,
    offerPrice: 159990,
    image: [
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/wig1urqgnkeyp4t2rtso.webp",
    ],
    category: "Laptop",
    date: 1738668619198,
    __v: 0,
  }
];

const MONGODB_URI = "mongodb://localhost:27017/nammakart";

const realisticProducts = [
  // Fashion
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Men's Slim Fit Denim Jacket",
    description: "Classic rugged blue denim jacket with front pockets and durable stitching. Perfect for casual outings and layering.",
    price: 2499,
    offerPrice: 1899,
    image: ["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=600"],
    category: "Fashion",
    date: 1715100000000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Classic White Cotton T-Shirt",
    description: "100% premium combed cotton t-shirt with a regular fit and breathable fabric for everyday comfort.",
    price: 899,
    offerPrice: 599,
    image: ["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600"],
    category: "Fashion",
    date: 1715186400000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Women's Floral Summer Sundress",
    description: "Lightweight and stylish floral print dress with adjustable straps and soft inner lining.",
    price: 3299,
    offerPrice: 2199,
    image: ["https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=600"],
    category: "Fashion",
    date: 1715272800000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Urban Retro Red Sneakers",
    description: "Vibrant red casual sneakers featuring cushioned insoles, rubber outsoles, and iconic street style.",
    price: 4999,
    offerPrice: 3499,
    image: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600"],
    category: "Fashion",
    date: 1715359200000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Vintage Genuine Leather Backpack",
    description: "Spacious real leather backpack with padded laptop compartment, bronze buckles, and rustic finish.",
    price: 3999,
    offerPrice: 2799,
    image: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600"],
    category: "Fashion",
    date: 1715445600000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Polarized Retro Sunglasses",
    description: "100% UV protection polarized lenses with lightweight durable frame for maximum clarity and style.",
    price: 1999,
    offerPrice: 1299,
    image: ["https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600"],
    category: "Fashion",
    date: 1715532000000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Analog Brown Leather Strap Watch",
    description: "Elegant wrist watch featuring a stainless steel dial case, quartz movement, and premium leather strap.",
    price: 5499,
    offerPrice: 3899,
    image: ["https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=600"],
    category: "Fashion",
    date: 1715618400000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Oversized Streetwear Fleece Hoodie",
    description: "Cozy heavy-cotton pullover hoodie with front kangaroo pocket and ribbed cuffs.",
    price: 2799,
    offerPrice: 1999,
    image: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600"],
    category: "Fashion",
    date: 1715704800000,
  },

  // Mobiles
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "iPhone 15 Pro Max 256GB Titanium",
    description: "Forged in titanium with Super Retina XDR display, A17 Pro chip, customizable Action button, and 48MP camera.",
    price: 134900,
    offerPrice: 127900,
    image: ["https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600"],
    category: "Mobiles",
    date: 1715791200000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Samsung Galaxy S24 Ultra 5G",
    description: "200MP camera with Galaxy AI, Snapdragon 8 Gen 3 processor, built-in S Pen, and titanium frame.",
    price: 129999,
    offerPrice: 119999,
    image: ["https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=600"],
    category: "Mobiles",
    date: 1715877600000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Google Pixel 8 Pro 128GB Obsidian",
    description: "Google Tensor G3 chip, pro-level triple camera system with AI photo editing, and 24+ hour battery life.",
    price: 106999,
    offerPrice: 89999,
    image: ["https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600"],
    category: "Mobiles",
    date: 1715964000000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "OnePlus 12 5G Silky Black",
    description: "Snapdragon 8 Gen 3, 4th Gen Hasselblad Camera for Mobile, 100W SUPERVOOC charging, and 2K 120Hz ProXDR display.",
    price: 64999,
    offerPrice: 59999,
    image: ["https://images.unsplash.com/photo-1565849904461-04a58ad377e0?q=80&w=600"],
    category: "Mobiles",
    date: 1716050400000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Nothing Phone (2a) White 128GB",
    description: "Unique Glyph Interface, Dimensity 7200 Pro chipset, 50 MP dual rear camera, and 120Hz flexible AMOLED display.",
    price: 25999,
    offerPrice: 23999,
    image: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600"],
    category: "Mobiles",
    date: 1716136800000,
  },

  // Beauty
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Velvet Matte Liquid Lipstick Trio",
    description: "Long-lasting, non-drying matte lipstick collection with rich pigmentation and velvet smooth texture.",
    price: 1499,
    offerPrice: 999,
    image: ["https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600"],
    category: "Beauty",
    date: 1716223200000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Organic Hyaluronic Acid Face Serum",
    description: "Deeply hydrating facial serum infused with Vitamin C and Botanical Extracts for radiant, plump skin.",
    price: 1899,
    offerPrice: 1299,
    image: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600"],
    category: "Beauty",
    date: 1716309600000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Luxury Floral Eau De Parfum 100ml",
    description: "Captivating aroma featuring white jasmine, vanilla orchid, and warm sandalwood base notes.",
    price: 4999,
    offerPrice: 3499,
    image: ["https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600"],
    category: "Beauty",
    date: 1716396000000,
  },

  // Electronics
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Sony WH-1000XM5 Wireless ANC Headphones",
    description: "Industry-leading noise canceling with two processors and 8 microphones for exceptional sound quality.",
    price: 29990,
    offerPrice: 26990,
    image: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600"],
    category: "Electronics",
    date: 1716482400000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Wireless Mechanical RGB Gaming Keyboard",
    description: "Hot-swappable mechanical switches, customizable per-key RGB backlighting, and dual Bluetooth/2.4G connectivity.",
    price: 6499,
    offerPrice: 4999,
    image: ["https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=600"],
    category: "Electronics",
    date: 1716568800000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Ergonomic Wireless Gaming Mouse",
    description: "High-precision 16,000 DPI optical sensor, ultra-fast wireless connection, and programmable side buttons.",
    price: 3299,
    offerPrice: 2299,
    image: ["https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=600"],
    category: "Electronics",
    date: 1716655200000,
  },

  // Home
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Nordic Ceramic Bedside Desk Lamp",
    description: "Modern minimalist ceramic base lamp with warm fabric shade for soft ambient bedroom lighting.",
    price: 2499,
    offerPrice: 1699,
    image: ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600"],
    category: "Home",
    date: 1716741600000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Minimalist Wooden Silent Wall Clock",
    description: "12-inch natural pine wood wall clock with non-ticking silent sweep quartz movement.",
    price: 1299,
    offerPrice: 899,
    image: ["https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=600"],
    category: "Home",
    date: 1716828000000,
  },

  // Appliances
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Digital Air Fryer XXL 5.5L",
    description: "360-degree rapid air circulation technology for crispy guilt-free frying with 85% less oil.",
    price: 8999,
    offerPrice: 6499,
    image: ["https://images.unsplash.com/photo-1585515320310-259814833e62?q=80&w=600"],
    category: "Appliances",
    date: 1716914400000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Automatic Espresso Coffee Machine",
    description: "15-bar Italian pump espresso maker with steam milk frother wand for lattes and cappuccinos.",
    price: 14999,
    offerPrice: 11999,
    image: ["https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?q=80&w=600"],
    category: "Appliances",
    date: 1717000800000,
  },

  // Toys, baby
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Remote Control 4WD Off-Road Stunt Car",
    description: "360-degree rotating stunt car with shock absorbers, rechargeable battery, and high-speed remote control.",
    price: 1999,
    offerPrice: 1399,
    image: ["https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600"],
    category: "Toys, baby",
    date: 1717087200000,
  },
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Wooden Educational Montessori Blocks Set",
    description: "Non-toxic eco-friendly wooden shape sorting and building blocks for toddler motor skill development.",
    price: 1299,
    offerPrice: 899,
    image: ["https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=600"],
    category: "Toys, baby",
    date: 1717173600000,
  },

  // Food & More
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Gourmet Arabica Dark Roast Coffee Beans 500g",
    description: "Single-origin 100% Arabica whole coffee beans, artisanal roasted with rich chocolate notes.",
    price: 999,
    offerPrice: 749,
    image: ["https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600"],
    category: "Food & More",
    date: 1717260000000,
  },

  // Auto Acc.
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Portable High Pressure Car Washer Pump",
    description: "12V heavy-duty car washing electric spray pump kit for vehicle cleaning, gardening, and patio maintenance.",
    price: 4999,
    offerPrice: 3499,
    image: ["https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=600"],
    category: "Auto Acc.",
    date: 1717346400000,
  },

  // 2 Wheelers
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Aerodynamic Full Face Motorcycle Helmet",
    description: "DOT-certified high-impact ABS helmet with anti-scratch visor and quick release chin strap.",
    price: 3999,
    offerPrice: 2799,
    image: ["https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=600"],
    category: "2 Wheelers",
    date: 1717432800000,
  },

  // Sports
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Carbon Fiber Tournament Tennis Racket",
    description: "Professional lightweight graphite frame racket with pre-strung durable gut line and comfortable grip tape.",
    price: 6999,
    offerPrice: 4999,
    image: ["https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=600"],
    category: "Sports",
    date: 1717519200000,
  },

  // Books
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Atomic Habits by James Clear (Hardcover)",
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones. Millions of copies sold worldwide.",
    price: 799,
    offerPrice: 499,
    image: ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600"],
    category: "Books",
    date: 1717605600000,
  },

  // Furniture
  {
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Ergonomic Mesh High-Back Executive Chair",
    description: "Adjustable lumbar support, 3D armrests, tilt lock mechanism, and breathable mesh backrest for home office.",
    price: 12999,
    offerPrice: 8999,
    image: ["https://images.unsplash.com/photo-1580481072645-022f9a6d8310?q=80&w=600"],
    category: "Furniture",
    date: 1717692000000,
  },
];

productsDummyData.push(...realisticProducts);


async function seedProducts() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB database.");

    // Delete existing products (if any) to avoid duplicates
    await Product.deleteMany({});
    console.log("Cleared existing products.");

    // Insert dummy data
    await Product.insertMany(productsDummyData);
    console.log("Dummy products inserted successfully!");

    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding products:", error);
    mongoose.connection.close();
  }
}

seedProducts();
