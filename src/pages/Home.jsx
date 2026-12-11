import React, { useState } from "react";
import { Link } from "react-router-dom";
import perfumeHero from "../assets/perfium-product.png";
import "../assets/styles/Home.css";

const image = (id, width = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const products = [
  { id: 1, name: "Oud Royal", category: "Men", price: 89, oldPrice: 120, badge: "NEW", image: "photo-1594035910387-fea47794261f" },
  { id: 2, name: "Rose Elegance", category: "Women", price: 75, oldPrice: 95, badge: "-20%", image: "photo-1541643600914-78b084683601" },
  { id: 3, name: "Golden Amber", category: "Unisex", price: 99, oldPrice: 130, badge: "NEW", image: "photo-1592945403244-b3fbafd7f539" },
  { id: 4, name: "Velvet Musk", category: "Women", price: 65, oldPrice: 80, badge: "-15%", image: "photo-1595425970377-c9703cf48b6d" },
  { id: 5, name: "Midnight Essence", category: "Men", price: 110, oldPrice: 140, badge: "NEW", image: "photo-1615634260167-c8cdede054de" },
  {
    id: 6,
    name: "Pure Vanilla",
    category: "Unisex",
    price: 70,
    oldPrice: 90,
    badge: "-20%",
    image: "photo-1594035910387-fea47794261f"
  },  
  { id: 7, name: "Royal Oud Intense", category: "Men", price: 125, oldPrice: 160, badge: "HOT", image: "photo-1594035910387-fea47794261f" },
  { id: 8, name: "Bloom Collection", category: "Women", price: 85, oldPrice: 105, badge: "NEW", image: "photo-1541643600914-78b084683601" },
  { id: 9, name: "Amber Noir", category: "Unisex", price: 95, oldPrice: 120, badge: "-20%", image: "photo-1592945403244-b3fbafd7f539" },
  { id: 10, name: "Classic Essence", category: "Men", price: 79, oldPrice: 99, badge: "NEW", image: "photo-1615634260167-c8cdede054de" },
];

const categories = [
  {
    name: "Luxury Collection",
    description: "Scents beyond ordinary",
    image: "photo-1594035910387-fea47794261f",
    className: "md:row-span-2",
  },
  {
    name: "Women's Perfumes",
    description: "Elegance in every drop",
    image: "photo-1541643600914-78b084683601",
  },
  {
    name: "Men's Collection",
    description: "Make a lasting impression",
    image: "photo-1615634260167-c8cdede054de",
  },
  {
    name: "Unisex Fragrances",
    description: "Made for everyone",
    image: "photo-1592945403244-b3fbafd7f539",
  },
  {
    name: "Gift Collections",
    description: "The perfect gift",
    image: "photo-1595425970377-c9703cf48b6d",
  },
];

const benefits = [
  { icon: "♧", title: "Free Shipping", description: "On orders over $79" },
  { icon: "↻", title: "Easy Returns", description: "Within 30 days" },
  { icon: "▣", title: "Secure Payments", description: "100% protected" },
  { icon: "♧", title: "24/7 Support", description: "We're here to help" },
];

function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((product) => product.category === activeCategory);

  const toggleWishlist = (id) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
  };

  return (
    <main className="overflow-hidden bg-[#faf7f2] text-[#211c18]">

      
      {/* HERO SECTION */}
      <section className="mx-auto grid min-h-[620px] w-[92%] max-w-[1200px] items-center gap-8 py-12 md:grid-cols-2 lg:py-16">

        {/* LEFT CONTENT */}
        <div className="relative z-10 animate-[fadeInUp_0.8s_ease-out]">
          <span className="text-xs font-bold tracking-[3px] text-[#ad5738]">
            THE ART OF FRAGRANCE
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Discover Your
            <br />
            Signature
            <br />
            <span className="font-serif italic text-[#ad5738]">
              Scent.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-sm leading-8 text-[#81766d] sm:text-base">
            Luxury fragrances crafted to express your personality.
            Find the scent that tells your story.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-5 rounded-sm bg-[#ad5738] px-7 py-4 text-xs font-bold tracking-wider text-white transition duration-300 hover:-translate-y-1 hover:bg-[#81412d]"
          >
            EXPLORE COLLECTION <span className="text-lg">→</span>
          </Link>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {["👩🏻", "👨🏻", "👩🏽", "👨🏽"].map((avatar, i) => (
                <div
                  key={i}
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#faf7f2] bg-[#eadbca] text-lg"
                >
                  {avatar}
                </div>
              ))}
            </div>

            <div>
              <p className="text-xs font-bold">20K+ Happy Customers</p>
              <p className="mt-1 text-sm tracking-widest text-[#d49a36]">
                ★★★★★ <span className="font-bold text-[#211c18]">4.9/5</span>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT PRODUCT IMAGE */}
        <div className="relative flex h-[500px] items-center justify-center sm:h-[620px] lg:h-[700px]">

          {/* Background glow */}
          <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e8d4b9]/60 blur-3xl sm:h-[460px] sm:w-[460px]" />

          {/* Decorative circle */}
          <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c6a77e]/40 sm:h-[430px] sm:w-[430px]" />

          {/* Decorative smaller circle */}
          <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c6a77e]/20 sm:h-[360px] sm:w-[360px]" />

          {/* Perfume bottle */}
          <img
            src={perfumeHero}
            alt="Perfium luxury signature perfume"
            className="perfium-product-image relative z-10 h-full w-full object-contain"
            fetchPriority="high"
          />

          {/* Product caption */}
          <div className="absolute bottom-4 right-0 z-20 rounded-lg border border-[#d8c4ad]/50 bg-white/90 px-5 py-3 shadow-xl backdrop-blur-md">
            <span className="text-[9px] font-bold tracking-[3px] text-[#ad5738]">
              EXCLUSIVE COLLECTION
            </span>
            <p className="mt-1 font-serif text-lg text-[#30251e]">
              Perfium Signature
            </p>
          </div>

          {/* Floating label */}
          <div className="absolute left-0 top-[20%] z-20 rounded-full border border-[#d8c4ad] bg-white/90 px-4 py-3 shadow-lg">
            <span className="text-[9px] font-bold tracking-widest text-[#ad5738]">
              LUXURY
            </span>
          </div>

        </div>
      </section>


      {/* BENEFITS */}
      <section className="mx-auto mb-7 grid w-[92%] max-w-[1200px] grid-cols-2 gap-5 rounded-xl bg-white px-5 py-7 shadow-sm md:grid-cols-4">
        {benefits.map((benefit) => (
          <div
            key={benefit.title}
            className="flex items-center justify-center gap-3 border-[#eee5dc] md:border-r md:last:border-0"
          >
            <span className="text-3xl text-[#ad5738]">
              {benefit.icon}
            </span>
            <div>
              <h3 className="text-xs font-bold">{benefit.title}</h3>
              <p className="mt-1 text-[10px] text-[#81766d]">
                {benefit.description}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto w-[92%] max-w-[1200px] py-8">
        <div className="grid auto-rows-[190px] grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {categories.map((category, index) => (
            <Link
              to="/categories"
              key={category.name}
              className={`group relative overflow-hidden rounded-xl ${category.className || ""}`}
            >
              <img
                src={image(category.image, 900)}
                alt={category.name}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent transition duration-300 group-hover:from-black/80" />

              <div className="absolute inset-0 flex flex-col items-start justify-center p-6 text-white">
                <span className="text-[9px] tracking-[2px] opacity-80">
                  DISCOVER COLLECTION
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold">
                  {category.name}
                </h3>
                <p className="mt-2 text-xs text-white/80">
                  {category.description}
                </p>
                <span className="mt-5 border-b border-white/60 pb-1 text-[10px] font-bold tracking-widest">
                  SHOP NOW →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="mx-auto w-[92%] max-w-[1200px] py-14">

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold tracking-[3px] text-[#ad5738]">
              CURATED FOR YOU
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              New Arrivals
            </h2>
          </div>

          <Link
            to="/shop"
            className="border border-[#d6c9bc] px-5 py-3 text-[10px] font-bold transition hover:border-[#ad5738] hover:bg-[#ad5738] hover:text-white"
          >
            VIEW ALL →
          </Link>
        </div>

        <div className="mt-8 flex gap-7 overflow-x-auto border-b border-[#e8e0d6]">
          {["All", "Women", "Men", "Unisex"].map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative shrink-0 pb-4 text-xs transition ${
                activeCategory === category
                  ? "font-bold text-[#ad5738] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-[#ad5738]"
                  : "text-[#81766d] hover:text-[#ad5738]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group min-w-0 animate-[fadeInUp_0.5s_ease-out]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#f0ece7]">
                <img
                  src={image(product.image, 600)}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <span className="absolute left-2 top-2 rounded-sm bg-[#ad5738] px-2 py-1.5 text-[9px] font-bold text-white">
                  {product.badge}
                </span>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-xl text-[#81766d] transition hover:text-red-600"
                >
                  {wishlist.includes(product.id) ? "♥" : "♡"}
                </button>

                <Link
                  to="/shop"
                  className="absolute bottom-0 left-0 right-0 translate-y-full bg-[#211c18]/90 py-4 text-center text-[9px] font-bold tracking-widest text-white transition duration-300 group-hover:translate-y-0"
                >
                  EXPLORE PRODUCT →
                </Link>
              </div>

              <div className="px-1 pt-3">
                <p className="text-[9px] uppercase tracking-widest text-[#81766d]">
                  {product.category} FRAGRANCE
                </p>

                <h3 className="mt-2 truncate text-xs font-semibold sm:text-sm">
                  {product.name}
                </h3>

                <div className="mt-2 flex items-center gap-2">
                  <strong className="text-sm text-[#ad5738]">
                    ${product.price.toFixed(2)}
                  </strong>
                  <del className="text-[10px] text-[#aaa19a]">
                    ${product.oldPrice.toFixed(2)}
                  </del>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SPECIAL OFFER */}
      <section className="mx-auto mb-16 flex w-[92%] max-w-[1200px] flex-col items-center justify-between gap-8 rounded-2xl bg-[#eee5dc] px-7 py-10 md:flex-row md:px-10">

        <div className="flex items-center gap-5">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#ad5738] text-3xl text-white">
            ✧
          </div>

          <div>
            <span className="text-[10px] font-bold text-[#ad5738]">
              SPECIAL OFFER
            </span>
            <h2 className="mt-1 text-2xl font-bold">
              Get 15% Off
            </h2>
            <p className="mt-1 text-xs">On your first fragrance order!</p>
            <Link
              to="/shop"
              className="mt-4 inline-block rounded-sm bg-[#ad5738] px-5 py-3 text-[9px] font-bold text-white transition hover:bg-[#81412d]"
            >
              CLAIM YOUR OFFER →
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          {[
            ["♙", "Shop", "Your favorites"],
            ["♧", "Discover", "Your signature scent"],
            ["✧", "Enjoy", "Your special offer"],
          ].map(([icon, title, description], index) => (
            <React.Fragment key={title}>
              <div className="flex flex-col items-center text-center">
                <span className="text-3xl text-[#ad5738]">{icon}</span>
                <strong className="mt-2 text-xs">{title}</strong>
                <small className="mt-1 text-[9px] text-[#81766d]">
                  {description}
                </small>
              </div>
              {index !== 2 && (
                <span className="text-[#c8a997]">→</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="flex h-24 w-24 shrink-0 rotate-6 flex-col items-center justify-center rounded-full bg-[#ad5738] text-white shadow-lg">
          <strong className="text-3xl">15%</strong>
          <span className="text-sm font-bold">OFF</span>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-[#e9dfd3] px-5 py-16 text-center">
        <span className="text-[10px] font-bold tracking-[3px] text-[#ad5738]">
          A WORLD OF BEAUTIFUL SCENTS
        </span>

        <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
          Stay in the Fragrance Circle.
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-xs leading-7 text-[#81766d]">
          Subscribe for exclusive offers, new arrivals and fragrance inspiration.
        </p>

        <form
          onSubmit={handleSubscribe}
          className="mx-auto mt-7 flex max-w-lg gap-2 rounded-md bg-white p-1.5"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="min-w-0 flex-1 bg-transparent px-4 py-3 text-xs outline-none"
          />

          <button
            type="submit"
            className="shrink-0 bg-[#ad5738] px-5 py-3 text-[10px] font-bold text-white transition hover:bg-[#81412d]"
          >
            SUBSCRIBE →
          </button>
        </form>

        {subscribed && (
          <p className="mt-4 text-sm font-semibold text-[#55814b]">
            Thank you for subscribing!
          </p>
        )}
      </section>

    </main>
  );
}

export default Home;
