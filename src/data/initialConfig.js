// ==========================================
// 1. CONFIGURATION DATA
// ==========================================

import logo from '../assets/image.png';

export const initialConfig = {
  theme: {
    colors: {
      primary: "#5D4037", secondary: "#D4AF37", accent: "#8D6E63", 
      background: "#FFFBFA", surface: "#FFFFFF", textMain: "#2C1810", textMuted: "#6D4C41"
    },
    fontFamily: "Inter, sans-serif"
  },
  content: {
    brandName: "Bake Mastery",
    logo: logo,
    d2c: {
      enabled: true,
      cardImage: "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&q=80&w=1200",
      cardTitle: "Order for Home",
      cardDescription: "Craving our 5-star bakery items at home? Visit our direct-to-consumer store for individual retail orders and home delivery.",
      buttonText: "Shop Online",
      heroBg: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&q=80&w=1600",
      heroTitle: "Freshly Baked. Delivered to Your Door.",
      heroSubtitle: "Enjoy our 5-star hotel quality pastries, breads, and cookies in the comfort of your home.",
      promo: { text: "Get 15% off your first home delivery! Use code:", code: "FRESH15" },
      features: [
        { icon: "Clock", text: "Baked Fresh Every Morning" },
        { icon: "Truck", text: "Same Day Delivery in Hyderabad" },
        { icon: "Sparkles", text: "Premium 5-Star Ingredients" }
      ],
      products: [
        { id: 'r1', name: "Artisan Sourdough Loaf", price: 250, weight: "500g", badge: "Bestseller", img: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=400" },
        { id: 'r2', name: "Box of 6 Butter Croissants", price: 450, weight: "Pack of 6", badge: "Chef's Pick", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400" },
        { id: 'r3', name: "Premium Choco-Chip Cookies", price: 300, weight: "250g", badge: "", img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=400" },
        { id: 'r4', name: "Whole Wheat Bagels", price: 280, weight: "Pack of 4", badge: "Healthy", img: "https://images.unsplash.com/photo-1585476922252-0985f4032d8f?auto=format&fit=crop&q=80&w=400" }
      ]
    },
    tagline: "Where Heritage Meets Global Innovation",
    heroTitle: "Baked with Love | Fortified For Life | 40+ Years of Expertise | A brand Led By Women",
    heroSubtitle: "Delivering HACCP-compliant, 5-star quality baked goods across Telangana with 40+ years of international expertise.",
    heroCarousel: [
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&q=80&w=1200"
    ],
    about: {
      title: "Our Origin Story",
      subtitle: "The Convergence of Expertise, Finance, and Social Vision",
      description: "Bake Mastery emerged from a convergence of three distinct journeys: 40+ years of international 5-star hotel bakery expertise, deep commercial scaling knowledge, and a mission for women's economic empowerment.",
      pillars: [
        { title: "Technical Pioneer", desc: "Led by 40+ years of international pastry expertise from properties in Dubai, Bahrain, and Kuwait.", icon: "Globe" },
        { title: "Commercial Builder", desc: "MBA-led financial architecture with a track record of scaling multiple successful wholesale ventures.", icon: "TrendingUp" },
        { title: "Social Visionary", desc: "Committed to formalizing women's culinary skills into a 70% women-staffed manufacturing enterprise.", icon: "Users" }
      ]
    },
    metrics: [
      { label: "Women Ownership", value: "95%", icon: "Users" },
      { label: "Daily Capacity", value: "2,500 kg", icon: "Factory" },
      { label: "Expertise", value: "40+ Years", icon: "Award" },
      { label: "Standards", value: "HACCP", icon: "ShieldCheck" }
    ],
    categories: [
      {
        id: "breads",
        title: "Breads & Essentials",
        image: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&q=80&w=1200",
        description: "Standard and healthy variants for daily institutional supply. Our breads are crafted using WHO-aligned hygiene protocols and premium grains.",
        items: [
          { name: "White Sandwich Bread", sub: "Standard", price: 55, unit: "kg", img: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=400" },
          { name: "Multigrain Bread", sub: "High-Fibre", price: 80, unit: "kg", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400" },
          { name: "Classic Pav", sub: "Enriched", price: 50, unit: "kg", img: "https://images.unsplash.com/photo-1597131628347-c769fc631754?auto=format&fit=crop&q=80&w=400" },
          { name: "Whole Wheat Pav", sub: "Healthy", price: 70, unit: "kg", img: "https://images.unsplash.com/photo-1621236304845-42145717621c?auto=format&fit=crop&q=80&w=400" }
        ]
      },
      {
        id: "specialties",
        title: "Specialty & Craft",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1200",
        description: "Bespoke formulations including bagels and croissants for QSRs, Cafes, and Cloud Kitchens. 5-Star hotel quality at industrial scale.",
        items: [
          { name: "Classic Bagels", sub: "Hand-boiled", price: 100, unit: "kg", img: "https://images.unsplash.com/photo-1585476922252-0985f4032d8f?auto=format&fit=crop&q=80&w=400" },
          { name: "Butter Croissants", sub: "5-Star Recipe", price: 140, unit: "kg", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400" },
          { name: "Pizza Bases", sub: "Pre-baked", price: 75, unit: "kg", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400" }
        ]
      },
      {
        id: "cookies",
        title: "Cookies & Rusks",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=1200",
        description: "Extended shelf-life snacks featuring butter and multigrain variants. Perfect for retail distribution and catering hospitality.",
        items: [
          { name: "Butter Cookies", sub: "Premium", price: 150, unit: "kg", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=400" },
          { name: "Multigrain Atta Cookies", sub: "Dietary", price: 180, unit: "kg", img: "https://images.unsplash.com/photo-1603194510002-3932754544bc?auto=format&fit=crop&q=80&w=400" },
          { name: "Milk Rusks", sub: "Double Baked", price: 80, unit: "kg", img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=400" }
        ]
      }
    ],
    contact: {
      address: "MNV BAKE MASTERY PVT LTD, 3rd Floor, KNR Square, Opp. The Platina, Gachibowli, HYD, Pincode: 500032",
      phone: "+91 6304449686",
      email: "info@bakermastery.com"
    }
  }
};