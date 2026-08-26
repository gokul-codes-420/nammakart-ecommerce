import logo from "./logo.svg";
import search_icon from "./search_icon.svg";
import user_icon from "./user_icon.svg";
import cart_icon from "./cart_icon.svg";
import add_icon from "./add_icon.svg";
import order_icon from "./order_icon.svg";
import instagram_icon from "./instagram_icon.svg";
import facebook_icon from "./facebook_icon.svg";
import twitter_icon from "./twitter_icon.svg";
import box_icon from "./box_icon.svg";
import product_list_icon from "./product_list_icon.svg";
import menu_icon from "./menu_icon.svg";
import arrow_icon from "./arrow_icon.svg";
import increase_arrow from "./increase_arrow.svg";
import decrease_arrow from "./decrease_arrow.svg";
import arrow_right_icon_colored from "./arrow_right_icon_colored.svg";
import my_location_image from "./my_location_image.svg";
import arrow_icon_white from "./arrow_icon_white.svg";
import heart_icon from "./heart_icon.svg";
import star_icon from "./star_icon.svg";
import redirect_icon from "./redirect_icon.svg";
import star_dull_icon from "./star_dull_icon.svg";
import header_headphone_image from "./header_headphone_image.png";
import header_playstation_image from "./header_playstation_image.png";
import header_macbook_image from "./header_macbook_image.png";
import macbook_image from "./macbook_image.png";
import bose_headphone_image from "./bose_headphone_image.png";
import apple_earphone_image from "./apple_earphone_image.png";
import samsung_s23phone_image from "./samsung_s23phone_image.png";
import venu_watch_image from "./venu_watch_image.png";
import upload_area from "./upload_area.png";
import cannon_camera_image from "./cannon_camera_image.png";
import sony_airbuds_image from "./sony_airbuds_image.png";
import asus_laptop_image from "./asus_laptop_image.png";
import projector_image from "./projector_image.png";
import playstation_image from "./playstation_image.png";
import girl_with_headphone_image from "./girl_with_headphone_image.png";
import girl_with_earphone_image from "./girl_with_earphone_image.png";
import md_controller_image from "./md_controller_image.png";
import sm_controller_image from "./sm_controller_image.png";
import jbl_soundbox_image from "./jbl_soundbox_image.png";
import boy_with_laptop_image from "./boy_with_laptop_image.png";
import checkmark from "./checkmark.png";
import product_details_page_apple_earphone_image1 from "./product_details_page_apple_earphone_image1.png";
import product_details_page_apple_earphone_image2 from "./product_details_page_apple_earphone_image2.png";
import product_details_page_apple_earphone_image3 from "./product_details_page_apple_earphone_image3.png";
import product_details_page_apple_earphone_image4 from "./product_details_page_apple_earphone_image4.png";
import product_details_page_apple_earphone_image5 from "./product_details_page_apple_earphone_image5.png";

export const assets = {
  logo,
  search_icon,
  user_icon,
  cart_icon,
  add_icon,
  order_icon,
  instagram_icon,
  facebook_icon,
  twitter_icon,
  box_icon,
  product_list_icon,
  menu_icon,
  arrow_icon,
  increase_arrow,
  decrease_arrow,
  arrow_right_icon_colored,
  my_location_image,
  arrow_icon_white,
  heart_icon,
  star_icon,
  redirect_icon,
  star_dull_icon,
  header_headphone_image,
  header_playstation_image,
  header_macbook_image,
  macbook_image,
  bose_headphone_image,
  apple_earphone_image,
  samsung_s23phone_image,
  venu_watch_image,
  upload_area,
  cannon_camera_image,
  sony_airbuds_image,
  asus_laptop_image,
  projector_image,
  playstation_image,
  girl_with_headphone_image,
  girl_with_earphone_image,
  md_controller_image,
  sm_controller_image,
  jbl_soundbox_image,
  boy_with_laptop_image,
  product_details_page_apple_earphone_image1,
  product_details_page_apple_earphone_image2,
  product_details_page_apple_earphone_image3,
  product_details_page_apple_earphone_image4,
  product_details_page_apple_earphone_image5,
  checkmark,
};

export const BagIcon = () => {
  return (
    <svg
      className="w-5 h-5 text-gray-800"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z"
      />
    </svg>
  );
};

export const CartIcon = () => {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0.75 0.75H3.75L5.76 10.7925C5.82858 11.1378 6.01643 11.448 6.29066 11.6687C6.56489 11.8895 6.90802 12.0067 7.26 12H14.55C14.902 12.0067 15.2451 11.8895 15.5193 11.6687C15.7936 11.448 15.9814 11.1378 16.05 10.7925L17.25 4.5H4.5M7.5 15.75C7.5 16.1642 7.16421 16.5 6.75 16.5C6.33579 16.5 6 16.1642 6 15.75C6 15.3358 6.33579 15 6.75 15C7.16421 15 7.5 15.3358 7.5 15.75ZM15.75 15.75C15.75 16.1642 15.4142 16.5 15 16.5C14.5858 16.5 14.25 16.1642 14.25 15.75C14.25 15.3358 14.5858 15 15 15C15.4142 15 15.75 15.3358 15.75 15.75Z"
        stroke="#4b5563"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <rect width="18" height="18" fill="white" />
      </defs>
    </svg>
  );
};

export const BoxIcon = () => (
  <svg
    className="w-5 h-5 text-gray-800"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M10 21v-9m3-4H7.5a2.5 2.5 0 1 1 0-5c1.5 0 2.875 1.25 3.875 2.5M14 21v-9m-9 0h14v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8ZM4 8h16a1 1 0 0 1 1 1v3H3V9a1 1 0 0 1 1-1Zm12.155-5c-3 0-5.5 5-5.5 5h5.5a2.5 2.5 0 0 0 0-5Z"
    />
  </svg>
);

export const HomeIcon = () => (
  <svg
    className="w-5 h-5 text-gray-800"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="m4 12 8-8 8 8M6 10.5V19a1 1 0 0 0 1 1h3v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h3a1 1 0 0 0 1-1v-8.5"
    />
  </svg>
);

export const productsDummyData = [
  {
    _id: "67a1f4e43f34a77b6dde9144",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Apple AirPods 4 Wireless Earbuds with Active Noise Cancellation",
    description:
      "Apple AirPods 4 Wireless Earbuds with Active Noise Cancellation provide excellent sound, active noise cancellation, and a comfortable fit. The USB-C case ensures quick charging, and they pair seamlessly with Apple devices for an effortless audio experience.",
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
    description:
      "The Bose QuietComfort 45 headphones are engineered for exceptional sound quality and unparalleled noise cancellation. With a 24-hour battery life and comfortable, lightweight design, these headphones deliver premium audio for any environment. Whether on a flight, in the office, or at home, the Bose QC45 blocks out distractions, offering an immersive listening experience.",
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
    description:
      "The OnePlus Nord CE6 Lite 5G offers an all-encompassing mobile experience with its advanced AMOLED display, offering vibrant visuals and smooth interactions. Equipped with cutting-edge technology, this phone delivers outstanding performance. With powerful hardware, a sleek design, and long battery life, it is perfect for those who demand the best in mobile innovation.",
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
    description:
      "The Garmin Venu 2 smartwatch blends advanced fitness tracking with sophisticated design, offering a wealth of features such as heart rate monitoring, GPS, and sleep tracking. Built with a 24-hour battery life, this watch is ideal for fitness enthusiasts and anyone looking to enhance their daily lifestyle. With a stunning AMOLED display and customizable watch faces, the Venu 2 combines technology with style seamlessly.",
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
    description:
      "The PlayStation 5 takes gaming to the next level with ultra-HD graphics, a powerful 825GB SSD, and ray tracing technology for realistic visuals. Whether you're into high-action games or immersive storytelling, the PS5 delivers fast loading times, seamless gameplay, and stunning visuals. It's a must-have for any serious gamer looking for the ultimate gaming experience.",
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
    description:
      "The Canon EOS R5 is a game-changing mirrorless camera with a 45MP full-frame sensor, offering ultra-high resolution and the ability to shoot 8K video. Whether you're capturing professional-quality stills or cinematic video footage, this camera delivers exceptional clarity, speed, and color accuracy. With advanced autofocus and in-body stabilization, the R5 is ideal for photographers and videographers alike.",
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
    description:
      "The MacBook Pro 16, powered by Apple's M2 Pro chip, offers outstanding performance with 16GB RAM and a 512GB SSD. Whether you're editing high-resolution video, developing software, or multitasking with ease, this laptop can handle the toughest tasks. It features a stunning Retina display with True Tone technology, making it a top choice for professionals in creative industries or anyone who demands premium performance in a portable form.",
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
    description:
      "Sony WF-1000XM5 true wireless earbuds deliver immersive sound with Hi-Res Audio and advanced noise cancellation technology. Designed for comfort and quality, they provide a stable, snug fit for a secure listening experience. Whether you're working out or traveling, these earbuds will keep you connected with the world around you while enjoying rich, clear sound.",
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
    description:
      "The Samsung 4K Projector offers an immersive cinematic experience with ultra-high-definition visuals and realistic color accuracy. Equipped with a built-in speaker, it delivers rich sound quality to complement its stunning 4K resolution. Perfect for movie nights, gaming, or presentations, this projector is the ultimate choice for creating an at-home theater experience or professional setting.",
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
    description:
      "The ASUS ROG Zephyrus G16 gaming laptop is powered by the Intel Core i9 processor and features an RTX 4070 GPU, delivering top-tier gaming and performance. With 16GB of RAM and a 1TB SSD, this laptop is designed for gamers who demand extreme power, speed, and storage. Equipped with a stunning 16-inch display, it's built to handle the most demanding titles and applications with ease.",
    price: 179990,
    offerPrice: 159990,
    image: [
      "https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/wig1urqgnkeyp4t2rtso.webp",
    ],
    category: "Laptop",
    date: 1738668619198,
    __v: 0,
  },
];

export const userDummyData = {
  _id: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
  name: "GreatStack",
  email: "admin@example.com",
  imageUrl:
    "https://img.clerk.com/eyJ0eXBlIjoiZGVmYXVsdCIsImlpZCI6Imluc18ycnlnUnFiUDBYT2dEZ2h1ZmRXcGlpdWV5OXoiLCJyaWQiOiJ1c2VyXzJzWkZIUzFVSUl5c0p5RFZ6Q3BRaFVoVElodyJ9",
  cartItems: {
    // "67a1f4e43f34a77b6dde9144": 3
  },
  __v: 0,
};

export const orderDummyData = [
  {
    _id: "67a20934b3db72db5cc77b2b",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    items: [
      {
        product: {
          _id: "67a1f4e43f34a77b6dde9144",
          userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
          name: "Apple AirPods Pro",
          description:
            "Apple AirPods Pro (2nd Gen) with MagSafe Case (USB-C) provide excellent sound, active noise cancellation, and a comfortable fit. The USB-C case ensures quick charging, and they pair seamlessly with Apple devices for an effortless audio experience.",
          price: 499.99,
          offerPrice: 399.99,
          image: [
            "https://res.cloudinary.com/djbvf02yt/image/upload/v1738667237/lrllaprpos2pnp5c9pyy.png",
            "https://res.cloudinary.com/djbvf02yt/image/upload/v1738667238/jqotgy2rvm36vfjv6lxl.png",
            "https://res.cloudinary.com/djbvf02yt/image/upload/v1738667238/niw7tqxvjsxt7wcehxeo.png",
            "https://res.cloudinary.com/djbvf02yt/image/upload/v1738667237/h8cq4x9cfzqzwaiarvpk.png",
          ],
          category: "Earphone",
          date: 1738667236865,
          __v: 0,
        },
        quantity: 1,
        _id: "67a20934b3db72db5cc77b2c",
      },
    ],
    amount: 406.99,
    address: {
      _id: "67a1e4233f34a77b6dde9055",
      userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
      fullName: "GreatStack",
      phoneNumber: "0123456789",
      pincode: 654321,
      area: "Main Road , 123 Street, G Block",
      city: "City",
      state: "State",
      __v: 0,
    },
    status: "Order Placed",
    date: 1738672426822,
    __v: 0,
  },
  {
    _id: "67a20949b3db72db5cc77b2e",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    items: [
      {
        product: {
          _id: "67a1f52e3f34a77b6dde914a",
          userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
          name: "Bose QuietComfort 45",
          description:
            "The Bose QuietComfort 45 headphones are engineered for exceptional sound quality and unparalleled noise cancellation. With a 24-hour battery life and comfortable, lightweight design, these headphones deliver premium audio for any environment. Whether on a flight, in the office, or at home, the Bose QC45 blocks out distractions, offering an immersive listening experience.",
          price: 429.99,
          offerPrice: 329.99,
          image: [
            "https://res.cloudinary.com/djbvf02yt/image/upload/v1738667311/m16coelz8ivkk9f0nwrz.png",
          ],
          category: "Headphone",
          date: 1738667310300,
          __v: 0,
        },
        quantity: 1,
        _id: "67a20949b3db72db5cc77b2f",
      },
    ],
    amount: 335.99,
    address: {
      _id: "67a1e4233f34a77b6dde9055",
      userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
      fullName: "GreatStack",
      phoneNumber: "0123456789",
      pincode: 654321,
      area: "Main Road , 123 Street, G Block",
      city: "City",
      state: "State",
      __v: 0,
    },
    status: "Order Placed",
    date: 1738672448031,
    __v: 0,
  },
  {
    _id: "67a209bab3db72db5cc77b34",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    items: [
      {
        product: {
          _id: "67a1f4e43f34a77b6dde9144",
          userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
          name: "Apple AirPods Pro",
          description:
            "Apple AirPods Pro (2nd Gen) with MagSafe Case (USB-C) provide excellent sound, active noise cancellation, and a comfortable fit. The USB-C case ensures quick charging, and they pair seamlessly with Apple devices for an effortless audio experience.",
          price: 499.99,
          offerPrice: 399.99,
          image: [
            "https://res.cloudinary.com/djbvf02yt/image/upload/v1738667237/lrllaprpos2pnp5c9pyy.png",
            "https://res.cloudinary.com/djbvf02yt/image/upload/v1738667238/jqotgy2rvm36vfjv6lxl.png",
            "https://res.cloudinary.com/djbvf02yt/image/upload/v1738667238/niw7tqxvjsxt7wcehxeo.png",
            "https://res.cloudinary.com/djbvf02yt/image/upload/v1738667237/h8cq4x9cfzqzwaiarvpk.png",
          ],
          category: "Earphone",
          date: 1738667236865,
          __v: 0,
        },
        quantity: 1,
        _id: "67a209bab3db72db5cc77b35",
      },
    ],
    amount: 406.99,
    address: {
      _id: "67a1e4233f34a77b6dde9055",
      userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
      fullName: "GreatStack",
      phoneNumber: "0123456789",
      pincode: 654321,
      area: "Main Road , 123 Street, G Block",
      city: "City",
      state: "State",
      __v: 0,
    },
    status: "Order Placed",
    date: 1738672560698,
    __v: 0,
  },
];

export const addressDummyData = [
  {
    _id: "67a1e4233f34a77b6dde9055",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    fullName: "GreatStack",
    phoneNumber: "0123456789",
    pincode: 654321,
    area: "Main Road , 123 Street, G Block",
    city: "City",
    state: "State",
    __v: 0,
  },
];

const realisticProducts = [
  // Fashion
  {
    _id: "prod_fashion_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Men's Slim Fit Denim Jacket",
    description: "Classic rugged blue denim jacket with front pockets and durable stitching. Perfect for casual outings and layering.",
    price: 2499,
    offerPrice: 1899,
    image: ["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=600"],
    category: "Fashion",
    date: 1715100000000,
    __v: 0,
  },
  {
    _id: "prod_fashion_2",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Classic White Cotton T-Shirt",
    description: "100% premium combed cotton t-shirt with a regular fit and breathable fabric for everyday comfort.",
    price: 899,
    offerPrice: 599,
    image: ["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600"],
    category: "Fashion",
    date: 1715186400000,
    __v: 0,
  },
  {
    _id: "prod_fashion_3",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Women's Floral Summer Sundress",
    description: "Lightweight and stylish floral print dress with adjustable straps and soft inner lining.",
    price: 3299,
    offerPrice: 2199,
    image: ["https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=600"],
    category: "Fashion",
    date: 1715272800000,
    __v: 0,
  },
  {
    _id: "prod_fashion_4",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Urban Retro Red Sneakers",
    description: "Vibrant red casual sneakers featuring cushioned insoles, rubber outsoles, and iconic street style.",
    price: 4999,
    offerPrice: 3499,
    image: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600"],
    category: "Fashion",
    date: 1715359200000,
    __v: 0,
  },
  {
    _id: "prod_fashion_5",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Vintage Genuine Leather Backpack",
    description: "Spacious real leather backpack with padded laptop compartment, bronze buckles, and rustic finish.",
    price: 3999,
    offerPrice: 2799,
    image: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600"],
    category: "Fashion",
    date: 1715445600000,
    __v: 0,
  },
  {
    _id: "prod_fashion_6",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Polarized Retro Sunglasses",
    description: "100% UV protection polarized lenses with lightweight durable frame for maximum clarity and style.",
    price: 1999,
    offerPrice: 1299,
    image: ["https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600"],
    category: "Fashion",
    date: 1715532000000,
    __v: 0,
  },
  {
    _id: "prod_fashion_7",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Analog Brown Leather Strap Watch",
    description: "Elegant wrist watch featuring a stainless steel dial case, quartz movement, and premium leather strap.",
    price: 5499,
    offerPrice: 3899,
    image: ["https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=600"],
    category: "Fashion",
    date: 1715618400000,
    __v: 0,
  },
  {
    _id: "prod_fashion_8",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Oversized Streetwear Fleece Hoodie",
    description: "Cozy heavy-cotton pullover hoodie with front kangaroo pocket and ribbed cuffs.",
    price: 2799,
    offerPrice: 1999,
    image: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600"],
    category: "Fashion",
    date: 1715704800000,
    __v: 0,
  },

  // Mobiles
  {
    _id: "prod_mobiles_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "iPhone 15 Pro Max 256GB Titanium",
    description: "Forged in titanium with Super Retina XDR display, A17 Pro chip, customizable Action button, and 48MP camera.",
    price: 134900,
    offerPrice: 127900,
    image: ["https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600"],
    category: "Mobiles",
    date: 1715791200000,
    __v: 0,
  },
  {
    _id: "prod_mobiles_2",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Samsung Galaxy S24 Ultra 5G",
    description: "200MP camera with Galaxy AI, Snapdragon 8 Gen 3 processor, built-in S Pen, and titanium frame.",
    price: 129999,
    offerPrice: 119999,
    image: ["https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=600"],
    category: "Mobiles",
    date: 1715877600000,
    __v: 0,
  },
  {
    _id: "prod_mobiles_3",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Google Pixel 8 Pro 128GB Obsidian",
    description: "Google Tensor G3 chip, pro-level triple camera system with AI photo editing, and 24+ hour battery life.",
    price: 106999,
    offerPrice: 89999,
    image: ["https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600"],
    category: "Mobiles",
    date: 1715964000000,
    __v: 0,
  },
  {
    _id: "prod_mobiles_4",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "OnePlus 12 5G Silky Black",
    description: "Snapdragon 8 Gen 3, 4th Gen Hasselblad Camera for Mobile, 100W SUPERVOOC charging, and 2K 120Hz ProXDR display.",
    price: 64999,
    offerPrice: 59999,
    image: ["https://images.unsplash.com/photo-1565849904461-04a58ad377e0?q=80&w=600"],
    category: "Mobiles",
    date: 1716050400000,
    __v: 0,
  },
  {
    _id: "prod_mobiles_5",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Nothing Phone (2a) White 128GB",
    description: "Unique Glyph Interface, Dimensity 7200 Pro chipset, 50 MP dual rear camera, and 120Hz flexible AMOLED display.",
    price: 25999,
    offerPrice: 23999,
    image: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600"],
    category: "Mobiles",
    date: 1716136800000,
    __v: 0,
  },

  // Beauty
  {
    _id: "prod_beauty_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Velvet Matte Liquid Lipstick Trio",
    description: "Long-lasting, non-drying matte lipstick collection with rich pigmentation and velvet smooth texture.",
    price: 1499,
    offerPrice: 999,
    image: ["https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600"],
    category: "Beauty",
    date: 1716223200000,
    __v: 0,
  },
  {
    _id: "prod_beauty_2",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Organic Hyaluronic Acid Face Serum",
    description: "Deeply hydrating facial serum infused with Vitamin C and Botanical Extracts for radiant, plump skin.",
    price: 1899,
    offerPrice: 1299,
    image: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600"],
    category: "Beauty",
    date: 1716309600000,
    __v: 0,
  },
  {
    _id: "prod_beauty_3",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Luxury Floral Eau De Parfum 100ml",
    description: "Captivating aroma featuring white jasmine, vanilla orchid, and warm sandalwood base notes.",
    price: 4999,
    offerPrice: 3499,
    image: ["https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600"],
    category: "Beauty",
    date: 1716396000000,
    __v: 0,
  },

  // Electronics
  {
    _id: "prod_elec_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Sony WH-1000XM5 Wireless ANC Headphones",
    description: "Industry-leading noise canceling with two processors and 8 microphones for exceptional sound quality.",
    price: 29990,
    offerPrice: 26990,
    image: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600"],
    category: "Electronics",
    date: 1716482400000,
    __v: 0,
  },
  {
    _id: "prod_elec_2",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Wireless Mechanical RGB Gaming Keyboard",
    description: "Hot-swappable mechanical switches, customizable per-key RGB backlighting, and dual Bluetooth/2.4G connectivity.",
    price: 6499,
    offerPrice: 4999,
    image: ["https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=600"],
    category: "Electronics",
    date: 1716568800000,
    __v: 0,
  },
  {
    _id: "prod_elec_3",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Ergonomic Wireless Gaming Mouse",
    description: "High-precision 16,000 DPI optical sensor, ultra-fast wireless connection, and programmable side buttons.",
    price: 3299,
    offerPrice: 2299,
    image: ["https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=600"],
    category: "Electronics",
    date: 1716655200000,
    __v: 0,
  },

  // Home
  {
    _id: "prod_home_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Nordic Ceramic Bedside Desk Lamp",
    description: "Modern minimalist ceramic base lamp with warm fabric shade for soft ambient bedroom lighting.",
    price: 2499,
    offerPrice: 1699,
    image: ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600"],
    category: "Home",
    date: 1716741600000,
    __v: 0,
  },
  {
    _id: "prod_home_2",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Minimalist Wooden Silent Wall Clock",
    description: "12-inch natural pine wood wall clock with non-ticking silent sweep quartz movement.",
    price: 1299,
    offerPrice: 899,
    image: ["https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=600"],
    category: "Home",
    date: 1716828000000,
    __v: 0,
  },

  // Appliances
  {
    _id: "prod_app_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Digital Air Fryer XXL 5.5L",
    description: "360-degree rapid air circulation technology for crispy guilt-free frying with 85% less oil.",
    price: 8999,
    offerPrice: 6499,
    image: ["https://images.unsplash.com/photo-1585515320310-259814833e62?q=80&w=600"],
    category: "Appliances",
    date: 1716914400000,
    __v: 0,
  },
  {
    _id: "prod_app_2",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Automatic Espresso Coffee Machine",
    description: "15-bar Italian pump espresso maker with steam milk frother wand for lattes and cappuccinos.",
    price: 14999,
    offerPrice: 11999,
    image: ["https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?q=80&w=600"],
    category: "Appliances",
    date: 1717000800000,
    __v: 0,
  },

  // Toys, baby
  {
    _id: "prod_toys_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Remote Control 4WD Off-Road Stunt Car",
    description: "360-degree rotating stunt car with shock absorbers, rechargeable battery, and high-speed remote control.",
    price: 1999,
    offerPrice: 1399,
    image: ["https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600"],
    category: "Toys, baby",
    date: 1717087200000,
    __v: 0,
  },
  {
    _id: "prod_toys_2",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Wooden Educational Montessori Blocks Set",
    description: "Non-toxic eco-friendly wooden shape sorting and building blocks for toddler motor skill development.",
    price: 1299,
    offerPrice: 899,
    image: ["https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=600"],
    category: "Toys, baby",
    date: 1717173600000,
    __v: 0,
  },

  // Food & More
  {
    _id: "prod_food_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Gourmet Arabica Dark Roast Coffee Beans 500g",
    description: "Single-origin 100% Arabica whole coffee beans, artisanal roasted with rich chocolate notes.",
    price: 999,
    offerPrice: 749,
    image: ["https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600"],
    category: "Food & More",
    date: 1717260000000,
    __v: 0,
  },

  // Auto Acc.
  {
    _id: "prod_auto_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Portable High Pressure Car Washer Pump",
    description: "12V heavy-duty car washing electric spray pump kit for vehicle cleaning, gardening, and patio maintenance.",
    price: 4999,
    offerPrice: 3499,
    image: ["https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=600"],
    category: "Auto Acc.",
    date: 1717346400000,
    __v: 0,
  },

  // 2 Wheelers
  {
    _id: "prod_bike_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Aerodynamic Full Face Motorcycle Helmet",
    description: "DOT-certified high-impact ABS helmet with anti-scratch visor and quick release chin strap.",
    price: 3999,
    offerPrice: 2799,
    image: ["https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=600"],
    category: "2 Wheelers",
    date: 1717432800000,
    __v: 0,
  },

  // Sports
  {
    _id: "prod_sports_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Carbon Fiber Tournament Tennis Racket",
    description: "Professional lightweight graphite frame racket with pre-strung durable gut line and comfortable grip tape.",
    price: 6999,
    offerPrice: 4999,
    image: ["https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=600"],
    category: "Sports",
    date: 1717519200000,
    __v: 0,
  },

  // Books
  {
    _id: "prod_books_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Atomic Habits by James Clear (Hardcover)",
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones. Millions of copies sold worldwide.",
    price: 799,
    offerPrice: 499,
    image: ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600"],
    category: "Books",
    date: 1717605600000,
    __v: 0,
  },

  // Furniture
  {
    _id: "prod_furniture_1",
    userId: "user_2sZFHS1UIIysJyDVzCpQhUhTIhw",
    name: "Ergonomic Mesh High-Back Executive Chair",
    description: "Adjustable lumbar support, 3D armrests, tilt lock mechanism, and breathable mesh backrest for home office.",
    price: 12999,
    offerPrice: 8999,
    image: ["https://images.unsplash.com/photo-1580481072645-022f9a6d8310?q=80&w=600"],
    category: "Furniture",
    date: 1717692000000,
    __v: 0,
  },
];

productsDummyData.push(...realisticProducts);

