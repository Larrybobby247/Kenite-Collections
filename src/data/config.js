import Product1 from '../assets/product1.jpg';
import Product2 from '../assets/product2.jpg';
import Product3 from '../assets/product3.jpg';
import Product4 from '../assets/product4.jpg';
import Product5 from '../assets/product5.jpg';
import Product6 from '../assets/product6.jpg';
import Product7 from '../assets/product7.jpg';
import Product8 from '../assets/product8.jpg';
import Product9 from '../assets/product9.jpg';
import Product10 from '../assets/product10.jpg';
import Product11 from '../assets/product11.jpg';
import Product12 from '../assets/product12.jpg';
import Product13 from '../assets/product13.jpg';
import Product14 from '../assets/product14.jpg';

import {
  faTruckFast,
  faCheckDouble,
  faShieldHeart,
  faStar,
} from "@fortawesome/free-solid-svg-icons";

export const BRAND_CONFIG = {
  name: "Kenite Collections",
  hero: {
    heading: "Step Into Style. Your Ultimate Sneaker Destination.",
    description:
      "Discover a premium curated collection of sneakers and tennis shoes. From timeless classics to the latest drops, we bring the best of footwear to your doorstep.",
    buttonColor: "#FF5733",
  },
  contact: {
    description:
      "Have questions about sizing or availability? Reach out to our team in Ibadan.",
    email: "kenitecollections@gmail.com",
    phone: "+234 814 484 6259",
    whatsapp: "https://wa.me/2348144846259",
    address: "New Ife Road Beyind Nigeria Brewery, Ibadan",
    workingDays: "Mon - Sat: 9:00 AM - 6:30 PM",
  },
  socials: {
    instagram: "https://instagram.com/kenite_collections",
    tiktok: "https://tiktok.com",
  },
  footer: {
    shortDesc:
      "Premium sneakers and lifestyle footwear based in Nairobi. Nationwide delivery across Kenya. Quality guaranteed.",
  },
};

export const categories = [
  { id: 1, title: "Nike Originals", slug: "nike" },
  { id: 2, title: "Tennis Performance", slug: "tennis" },
  { id: 3, title: "Lifestyle Sneakers", slug: "lifestyle" },
  { id: 4, title: "New Arrivals", slug: "new-arrivals" },
];

export const whyChooseUs = [
  {
    id: 1,
    icon: faTruckFast,
    title: "Nationwide Delivery",
    description: "Fast shipping across Kenya.",
  },
  {
    id: 2,
    icon: faCheckDouble,
    title: "Quality Check",
    description: "What you see is what you get.",
  },
  {
    id: 3,
    icon: faShieldHeart,
    title: "Secure Shopping",
    description: "Trusted by thousands of sneakerheads.",
  },
  {
    id: 4,
    icon: faStar,
    title: "Exclusive Stock",
    description: "Hard-to-find colorways and sizes.",
  },
];

export const products = [
  {
    id: 1,
    name: "Louis Vuitton Sneakers",
    arrival: "top",
    image: Product1,
    category: "Lifestyle",
    price: "32,000",
    sizes: [41, 46],
  },
  {
    id: 2,
    name: "Original Adidas Campus Sneakers",
    arrival: "regular",
    image: Product2,
    category: "Lifestyle",
    price: "27,000",
    sizes: [38, 46],
  },
  {
    id: 3,
    name: "Original Naked Wolfe Ankle Sneakers",
    arrival: "regular",
    image: Product3,
    category: "Basketball",
    price: "35,000",
    sizes: [40, 46],
  },
  {
    id: 4,
    name: "Quality Nike Airforce1 All White",
    arrival: "top",
    image: Product4,
    category: "Tennis",
    price: "22,000",
    sizes: [38, 47],
  },
  {
    id: 5,
    name: "Nike Airforce Swoosh Sneakers",
    arrival: "top",
    image: Product5,
    category: "Running",
    price: "27,000",
    sizes: [41, 47],
  },
  {
    id: 6,
    name: "Grey Nike Airforce Swoosh Sneakers",
    arrival: "regular",
    image: Product6,
    category: "Running",
    price: "27,000",
    sizes: [41, 47],
  },
  {
    id: 7,
    name: "Louis Vuitton Luxery Sneakers",
    arrival: "regular",
    image: Product7,
    category: "Lifestyle",
    price: "32,500",
    sizes: [41, 46],
  },
  {
    id: 8,
    name: "Louis Vuitton Luxery Quality Suede Shoe",
    arrival: "top",
    image: Product8,
    category: "Basketball",
    price: "40,000",
    sizes: [40, 46],
  },
  {
    id: 9,
    name: "Versace Luxery Quality Black Leather Shoe",
    arrival: "regular",
    image: Product9,
    category: "Lifestyle",
    price: "45,000",
    sizes: [40, 46],
  },
  {
    id: 10,
    name: "Versace Luxery Quality Leather Shoe",
    arrival: "top",
    image: Product10,
    category: "Running",
    price: "45,000",
    sizes: [40, 46],
  },
  {
    id: 11,
    name: "New Balance NB9096",
    arrival: "regular",
    image: Product11,
    category: "Lifestyle",
    price: "32,000",
    sizes: [38, 43],
  },
  {
    id: 12,
    name: "Original Tommy Hilfiger Sneakers",
    arrival: "regular",
    image: Product12,
    category: "Lifestyle",
    price: "30,000",
    sizes: [41, 46],
  },
  {
    id: 13,
    name: "New Balance Blue NB9096",
    arrival: "regular",
    image: Product13,
    category: "Lifestyle",
    price: "32,000",
    sizes: [38, 43],
  },
  {
    id: 14,
    name: "New Balance Pink NB9096",
    arrival: "regular",
    image: Product14,
    category: "Lifestyle",
    price: "32,000",
    sizes: [38, 43],
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Brian O.",
    location: "Nairobi",
    text: "Best sneaker plug! Delivered my Pandas within 2 hours.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah W.",
    location: "Mombasa",
    text: "Genuine quality. The sizing was perfect for my tennis shoes.",
    rating: 5,
  },
  {
    id: 3,
    name: "Kevin K.",
    location: "Kisumu",
    text: "Fast shipping and the sneakers look even better in person.",
    rating: 5,
  },
  {
    id: 4,
    name: "Mercy J.",
    location: "Eldoret",
    text: "Customer service is top-notch. Highly recommended for quality kicks.",
    rating: 4,
  },
];
