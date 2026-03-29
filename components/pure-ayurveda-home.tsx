"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Autoplay, EffectCreative, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

type Product = {
  title: string;
  image: string;
  label?: string;
  labelClassName?: string;
};

const heroSlides = Array.from({ length: 5 }, () => ({
  image: "/assets/pure-ayurveda/ban-head-Image.png",
}));

const careSlides = [
  { title: "Eye Care", image: "/assets/pure-ayurveda/care-img1.png" },
  { title: "Hair Care", image: "/assets/pure-ayurveda/care-img2.png" },
  { title: "Skin Care", image: "/assets/pure-ayurveda/care-img3.png" },
  { title: "Men's Health", image: "/assets/pure-ayurveda/care-img4.png" },
  { title: "Women's Health", image: "/assets/pure-ayurveda/care-img5.png" },
  { title: "Memory Health", image: "/assets/pure-ayurveda/care-img6.png" },
  { title: "Beauty", image: "/assets/pure-ayurveda/care-img7.png" },
  { title: "Brain Health", image: "/assets/pure-ayurveda/care-img8.png" },
  { title: "Eye Care", image: "/assets/pure-ayurveda/care-img1.png" },
  { title: "Hair Care", image: "/assets/pure-ayurveda/care-img2.png" },
];

const topProducts: Product[] = [
  { title: "Black Organic Tea", image: "/assets/pure-ayurveda/product-img1.png", label: "Sale" },
  {
    title: "Loose Leaf Tea",
    image: "/assets/pure-ayurveda/product-img2.png",
    label: "30% Off",
    labelClassName: "ayur-tpro-sale-off",
  },
  { title: "Oolong Tea", image: "/assets/pure-ayurveda/product-img3.png" },
  { title: "Black Organic Tea", image: "/assets/pure-ayurveda/product-img4.png" },
  { title: "Green Tea", image: "/assets/pure-ayurveda/product-img5.png" },
  {
    title: "Sencha Tea",
    image: "/assets/pure-ayurveda/product-img6.png",
    label: "Trending",
    labelClassName: "ayur-tpro-sale-trend",
  },
];

const achievements = [
  { value: 25, suffix: "", label: "Years Experience", image: "/assets/pure-ayurveda/achieve-icon1.png" },
  { value: 60, suffix: "+", label: "Happy Customers", image: "/assets/pure-ayurveda/achieve-icon2.png" },
  { value: 800, suffix: "+", label: "Our Products", image: "/assets/pure-ayurveda/achieve-icon3.png" },
  { value: 100, suffix: "%", label: "Product Purity", image: "/assets/pure-ayurveda/achieve-icon4.png" },
];

const trendingProducts: Product[] = [
  { title: "Herbal Oil Medicine", image: "/assets/pure-ayurveda/tren-pro1.png", label: "Sale" },
  {
    title: "Herbal Oil Medicine",
    image: "/assets/pure-ayurveda/tren-pro2.png",
    label: "30% Off",
    labelClassName: "ayur-tpro-sale-off",
  },
  { title: "Herbal Oil Medicine", image: "/assets/pure-ayurveda/tren-pro3.png" },
  { title: "Herbal Oil Medicine", image: "/assets/pure-ayurveda/tren-pro4.png" },
];

const whyItems = [
  { title: "100 % Organic", text: "Duis aute irure dolor in reprehenderit in voluptate velit", image: "/assets/pure-ayurveda/why-icon1.png" },
  { title: "Best Quality", text: "Duis aute irure dolor in reprehenderit in voluptate velit", image: "/assets/pure-ayurveda/why-icon2.png" },
  { title: "Hygienic Product", text: "Duis aute irure dolor in reprehenderit in voluptate velit", image: "/assets/pure-ayurveda/why-icon3.png" },
  { title: "Health Care", text: "Duis aute irure dolor in reprehenderit in voluptate velit", image: "/assets/pure-ayurveda/why-icon4.png" },
];

const testimonials = [
  { name: "Leslie Alexander", image: "/assets/pure-ayurveda/test-img1.png" },
  { name: "Brooklyn Simmons", image: "/assets/pure-ayurveda/test-img2.png" },
  { name: "Leslie Alexander", image: "/assets/pure-ayurveda/test-img1.png" },
];

const team = [
  { name: "Esther Howard", image: "/assets/pure-ayurveda/team-1.png" },
  { name: "Darlene Robertson", image: "/assets/pure-ayurveda/team-2.png" },
  { name: "Robert Fox", image: "/assets/pure-ayurveda/team-3.png" },
  { name: "Jenny Wilson", image: "/assets/pure-ayurveda/team-4.png" },
];

const blogMain = [
  { image: "/assets/pure-ayurveda/blog-1.png", title: "Duis aute irure dolor in velit voluptate esse" },
  { image: "/assets/pure-ayurveda/blog-2.png", title: "Duis aute irure dolor in velit voluptate esse" },
];

const blogSide = [
  { image: "/assets/pure-ayurveda/blog-3.png", title: "Duis aute irure dolor in velit voluptate esse" },
  { image: "/assets/pure-ayurveda/blog-4.png", title: "Duis aute irure dolor in velit voluptate esse" },
  { image: "/assets/pure-ayurveda/blog-5.png", title: "Duis aute irure dolor in velit voluptate esse" },
];

const footerBlogs = [
  { image: "/assets/pure-ayurveda/footer-blog1.png", title: "Amet minim mollit non deserunt est sit Velit officia consequat." },
  { image: "/assets/pure-ayurveda/footer-blog2.png", title: "Amet minim mollit non deserunt est sit Velit officia consequat." },
];

const testimonialText =
  "Amet minim mollit non deserunt ullamco est sit aliqua as dolor do amet. officia consequat duis enim velit mollit. Exercitation it's veam consequat sunt nostrud amet. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id es.";

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        const start = performance.now();
        const duration = 2500;

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          setDisplayValue(Math.floor(value * progress));
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setDisplayValue(value);
          }
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.45 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <h2 className="ayur-counting" ref={ref}>
      {displayValue}
      {displayValue > 0 ? suffix : ""}
    </h2>
  );
}

function SectionHeading({
  kicker,
  title,
  className,
}: {
  kicker: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={`ayur-heading-wrap ${className ?? ""}`.trim()}>
      <h5>{kicker}</h5>
      <h3>{title}</h3>
    </div>
  );
}

function ProductCard({
  product,
  compact = false,
  liked,
  onToggleLike,
}: {
  product: Product;
  compact?: boolean;
  liked: boolean;
  onToggleLike: () => void;
}) {
  return (
    <div className={`ayur-tpro-box ${compact ? "ayur-trepro-box" : ""}`.trim()}>
      <div className="ayur-tpro-img">
        <img src={product.image} alt={product.title} />
        <div className={`ayur-tpro-sale ${product.labelClassName ?? "ayur-tpro-sale-star"}`.trim()}>
          {product.label ? <p>{product.label}</p> : null}
          <div className="ayur-tpro-like">
            <button type="button" className={liked ? "likeproduct" : ""} onClick={onToggleLike} aria-label={`Toggle ${product.title} wishlist`}>
              <img src="/assets/pure-ayurveda/like.svg" className="unlike" alt="" />
              <img src="/assets/pure-ayurveda/like-fill.svg" className="like" alt="" />
            </button>
          </div>
        </div>
      </div>
      <div className="ayur-tpro-text">
        <h3>
          <a href="#">{product.title}</a>
        </h3>
        <div className="ayur-tpro-price">
          <p>
            <del>$100</del>$50
          </p>
          <div className="ayur-tpro-star">
            <img src="/assets/pure-ayurveda/star-icon.png" alt="star" />
            <p>4.5/5</p>
          </div>
        </div>
        <div className="ayur-tpro-btn">
          <a href="#" className="ayur-btn">
            <span>
              <CartIcon />
            </span>
            Add to Cart
          </a>
        </div>
      </div>
    </div>
  );
}

export function PureAyurvedaHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [likedProducts, setLikedProducts] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("ayur-menu-open", menuOpen);
    document.body.classList.toggle("ayur-popup-open", videoOpen);

    return () => {
      document.body.classList.remove("ayur-menu-open");
      document.body.classList.remove("ayur-popup-open");
    };
  }, [menuOpen, videoOpen]);

  const toggleLike = (title: string) => {
    setLikedProducts((current) => ({
      ...current,
      [title]: !current[title],
    }));
  };

  const pageLinks = useMemo(
    () => ["Blog Single", "Shop Single", "Cart", "Checkout", "Profile"],
    [],
  );

  return (
    <main>
      {loading ? (
        <div className="ayur-loader">
          <div className="ayur-spin">
            <img src="/assets/pure-ayurveda/loader.gif" alt="loader" />
          </div>
        </div>
      ) : null}

      <div className="ayur-menu-wrapper">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-2 col-md-4 col-sm-5 col-6">
              <div className="ayur-menu-logo">
                <a href="#">
                  <img src="/assets/pure-ayurveda/Logo.png" alt="Pure Ayurveda" />
                </a>
              </div>
            </div>
            <div className="col-lg-10 col-md-8 col-sm-7 col-6">
              <div className="ayur-navmenu-wrapper">
                <nav className="ayur-nav-menu">
                  <ul>
                    <li className="active">
                      <a href="#">Home</a>
                    </li>
                    <li>
                      <a href="#">About</a>
                    </li>
                    <li>
                      <a href="#">Shop</a>
                    </li>
                    <li>
                      <a href="#">Services</a>
                    </li>
                    <li>
                      <a href="#">Blog</a>
                    </li>
                    <li className={`ayur-has-menu ${pagesOpen ? "open" : ""}`.trim()}>
                      <button type="button" className="ayur-pages-trigger" onClick={() => setPagesOpen((open) => !open)}>
                        Pages
                        <ChevronDown />
                      </button>
                      <ul className={`ayur-submenu ${pagesOpen ? "ayur-submenu-open" : ""}`.trim()}>
                        {pageLinks.map((link) => (
                          <li key={link}>
                            <a href="#">{link}</a>
                          </li>
                        ))}
                      </ul>
                    </li>
                    <li>
                      <a href="#">Contact</a>
                    </li>
                  </ul>
                </nav>

                <div className="ayur-nav-icons">
                  <div className="ayur-nav-like">
                    <a href="#" className="ayur-nav-icon">
                      <HeartOutlineIcon />
                    </a>
                  </div>
                  <div className="ayur-nav-product">
                    <a href="#" className="ayur-nav-icon ayur-nav-product">
                      <BagIcon />
                      <span className="ayur-nav-provalue">2</span>
                    </a>
                  </div>
                  <div className="ayur-nav-user">
                    <a href="#" className="ayur-nav-icon">
                      <UserIcon />
                    </a>
                  </div>
                </div>

                <button type="button" className="ayur-toggle-btn" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle menu">
                  <span />
                  <span />
                  <span />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ayur-banner-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <div className="ayur-banner-heading">
                <h1>
                  We Are Here To Give You The Best <span>Herb Products</span>
                </h1>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.
                </p>
                <a href="#" className="ayur-btn">
                  Shop Now
                </a>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <div className="ayur-banner-slider-sec">
                <Swiper
                  className="ayur-banner-slider"
                  modules={[Autoplay, Navigation, EffectCreative]}
                  effect="creative"
                  centeredSlides
                  loop
                  speed={1500}
                  autoplay={{ delay: 2000 }}
                  navigation={{
                    nextEl: ".ayur-banner-section .swiper-button-next",
                    prevEl: ".ayur-banner-section .swiper-button-prev",
                  }}
                  creativeEffect={{
                    limitProgress: 2,
                    prev: {
                      opacity: 0.5,
                      scale: 0.85,
                      translate: ["-65%", 0, 0],
                    },
                    next: {
                      opacity: 0.5,
                      scale: 0.85,
                      translate: ["65%", 0, 0],
                    },
                  }}
                  breakpoints={{
                    0: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                  }}
                  grabCursor
                  watchSlidesProgress
                >
                  {heroSlides.map((slide, index) => (
                    <SwiperSlide key={`${slide.image}-${index}`}>
                      <div className="ayur-ban-slide">
                        <img src={slide.image} alt="headerimage" />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                <button type="button" className="swiper-button-prev" aria-label="Previous slide">
                  <HeroPrev />
                </button>
                <button type="button" className="swiper-button-next" aria-label="Next slide">
                  <HeroNext />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="ayur-ban-leaf">
          <img src="/assets/pure-ayurveda/ban-leafleft.png" alt="leaf-image" />
          <img src="/assets/pure-ayurveda/ban-leafright.png" alt="leaf-image" />
        </div>
      </div>

      <section className="ayur-care-slider-wrapper">
        <div className="container-fluid">
          <div className="ayur-care-slider-sec">
            <Swiper
              className="ayur-care-slider"
              modules={[Autoplay, Navigation]}
              loop
              speed={900}
              autoplay={{ delay: 2400 }}
              navigation={{
                nextEl: ".ayur-care-slider-sec .swiper-button-next",
                prevEl: ".ayur-care-slider-sec .swiper-button-prev",
              }}
              breakpoints={{
                0: { slidesPerView: 2, spaceBetween: 0 },
                460: { slidesPerView: 3, spaceBetween: 0 },
                600: { slidesPerView: 4, spaceBetween: 0 },
                767: { slidesPerView: 5, spaceBetween: 0 },
                991: { slidesPerView: 6, spaceBetween: 0 },
                1024: { slidesPerView: 7, spaceBetween: 0 },
                1600: { slidesPerView: 8, spaceBetween: 10 },
                1800: { slidesPerView: 8, spaceBetween: 30 },
              }}
            >
              {careSlides.map((item, index) => (
                <SwiperSlide key={`${item.title}-${index}`}>
                  <div className="ayur-careslide-box">
                    <div className="ayur-careslider-img">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <h3>{item.title}</h3>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <button type="button" className="swiper-button-prev" aria-label="Previous care">
              <RoundPrev />
            </button>
            <button type="button" className="swiper-button-next" aria-label="Next care">
              <RoundNext />
            </button>
          </div>
        </div>
      </section>

      <section className="ayur-bgcover ayur-topproduct-sec">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <SectionHeading kicker="Medicine" title="Our Top Products" />
            </div>
          </div>
          <div className="row">
            {topProducts.map((product) => (
              <div className="col-lg-4 col-md-6 col-sm-6" key={product.title + product.image}>
                <ProductCard
                  product={product}
                  liked={Boolean(likedProducts[product.title + product.image])}
                  onToggleLike={() => toggleLike(product.title + product.image)}
                />
              </div>
            ))}
            <div className="col-lg-12 col-md-12 col-sm-12">
              <div className="ayur-tpro-viewbtn">
                <a href="#" className="ayur-btn">
                  View More
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="ayur-bgshape ayur-tpro-bgshape">
          <img src="/assets/pure-ayurveda/bg-shape1.png" alt="shape" />
          <img src="/assets/pure-ayurveda/bg-leaf1.png" alt="leaf" />
        </div>
      </section>

      <section className="ayur-bgcover ayur-about-sec">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div className="ayur-about-img">
                <img src="/assets/pure-ayurveda/about-img.png" alt="About Pure Ayurveda" />
                <div className="ayur-about-exp">
                  <p>10</p>
                  <p>Years of Experience</p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div className="ayur-heading-wrap ayur-about-head">
                <h5>Who We Are</h5>
                <h3>The Natural Way To Achieving Balance And Optimal Health</h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
                <a href="#" className="ayur-btn">
                  Know More
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="ayur-bgshape ayur-about-bgshape">
          <img src="/assets/pure-ayurveda/bg-shape2.png" alt="shape" />
          <img src="/assets/pure-ayurveda/bg-leaf2.png" alt="leaf" />
        </div>
      </section>

      <section className="ayur-bgcover ayur-achievement-sec">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-4 col-md-12 col-sm-12">
              <SectionHeading kicker="Our Recent Achievements" title="Benefit From Choosing The Best" className="ayur-heading-left" />
            </div>
            <div className="col-lg-8 col-md-12 col-sm-12">
              <div className="ayur-achieve-box-wrapper">
                {achievements.map((item) => (
                  <div className="ayur-achieve-box" key={item.label}>
                    <div className="ayur-achieve-icon">
                      <img src={item.image} alt={item.label} />
                    </div>
                    <div className="ayur-achieve-text">
                      <CountUp value={item.value} suffix={item.suffix} />
                      <p>{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ayur-bgcover ayur-trenproduct-sec">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <SectionHeading kicker="Product" title="Trending Product" />
            </div>
          </div>
          <div className="row">
            {trendingProducts.map((product) => (
              <div className="col-lg-3 col-md-6 col-sm-6" key={product.title + product.image}>
                <ProductCard
                  product={product}
                  compact
                  liked={Boolean(likedProducts[product.title + product.image])}
                  onToggleLike={() => toggleLike(product.title + product.image)}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="ayur-bgshape ayur-trenpro-bgshape">
          <img src="/assets/pure-ayurveda/bg-shape3.png" alt="shape" />
          <img src="/assets/pure-ayurveda/bg-leaf3.png" alt="leaf" />
        </div>
      </section>

      <section className="ayur-bgcover ayur-why-sec">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <SectionHeading kicker="Best For You" title="Why Pure Ayurveda" className="ayur-why-head" />
            </div>
          </div>
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div className="ayur-why-secbox">
                {whyItems.map((item) => (
                  <div className="ayur-why-box" key={item.title}>
                    <div className="ayur-why-boxicon">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <div className="ayur-why-boxtext">
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div className="ayur-why-textheading">
                <h3>Solve Your Problem with The Power of Nature</h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit,it&apos;s sed do eiusmod tempor incididunt ut labore et dolore was a magna aliqua.Ut enim ad minim veniam,quis nostrud exercitation that is ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in to reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
                <ul>
                  {Array.from({ length: 4 }).map((_, index) => (
                    <li key={index}>
                      <img src="/assets/pure-ayurveda/tick.png" alt="" />
                      <p>Quis nostrud was exercitation.</p>
                    </li>
                  ))}
                </ul>
                <p>
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
                <div className="ayur-why-btn">
                  <a href="#" className="ayur-btn">
                    Read More
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <div className="ayur-video-section">
                <div className="ayur-video-img">
                  <img src="/assets/pure-ayurveda/video-bg.png" alt="video" />
                  <button type="button" className="ayur-video-playicon" onClick={() => setVideoOpen(true)} aria-label="Open video">
                    <img src="/assets/pure-ayurveda/play-icon.svg" alt="" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {videoOpen ? (
          <div className="ayur-popup" onClick={() => setVideoOpen(false)}>
            <div className="ayur-popup-content" onClick={(event) => event.stopPropagation()}>
              <button type="button" className="close" onClick={() => setVideoOpen(false)} aria-label="Close video">
                ×
              </button>
              <iframe src="/assets/pure-ayurveda/hJTmi9euoNg.html" title="Pure Ayurveda video" allowFullScreen />
            </div>
          </div>
        ) : null}

        <div className="ayur-bgshape ayur-why-bgshape">
          <img src="/assets/pure-ayurveda/bg-shape4.png" alt="shape" />
          <img src="/assets/pure-ayurveda/bg-leaf4.png" alt="leaf" />
        </div>
      </section>

      <section className="ayur-bgcover ayur-testimonial-sec">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <SectionHeading kicker="Our Testimonial" title="What Our Client’s Say" className="ayur-test-head" />
            </div>
          </div>
          <div className="ayur-testimonial-section">
            <Swiper
              className="ayur-testimonial-slider"
              modules={[Autoplay, Navigation]}
              loop
              speed={2000}
              autoplay={{ delay: 2000 }}
              navigation={{
                nextEl: ".ayur-testimonial-section .swiper-button-next",
                prevEl: ".ayur-testimonial-section .swiper-button-prev",
              }}
              breakpoints={{
                0: { slidesPerView: 1, spaceBetween: 10 },
                768: { slidesPerView: 2, spaceBetween: 30 },
              }}
            >
              {testimonials.map((item, index) => (
                <SwiperSlide key={`${item.name}-${index}`}>
                  <div className="ayur-test-box">
                    <div className="ayur-test-text">
                      <p>{testimonialText}</p>
                    </div>
                    <div className="ayur-test-namesec">
                      <div className="ayur-testname">
                        <img src={item.image} alt={item.name} />
                        <h3>{item.name}</h3>
                      </div>
                      <div className="ayur-testquote">
                        <QuoteMark />
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <button type="button" className="swiper-button-prev" aria-label="Previous testimonial">
              <SmallPrev />
            </button>
            <button type="button" className="swiper-button-next" aria-label="Next testimonial">
              <SmallNext />
            </button>
          </div>
        </div>
      </section>

      <section className="ayur-bgcover ayur-team-sec">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <SectionHeading kicker="Our Team" title="Trusted & Certificated Team" />
            </div>
          </div>
          <div className="row">
            {team.map((member) => (
              <div className="col-lg-3 col-md-6 col-sm-6" key={member.name}>
                <div className="ayur-team-box">
                  <div className="ayur-team-img-wrapper">
                    <div className="ayur-team-img">
                      <img src={member.image} alt={member.name} />
                    </div>
                    <div className="ayur-team-hoverimg">
                      <div className="ayur-team-hoversmall">
                        <img src={member.image} alt={member.name} />
                      </div>
                      <p>Manager</p>
                      <div className="ayur-team-sociallink">
                        <a href="#" aria-label="Facebook">
                          f
                        </a>
                        <a href="#" aria-label="X">
                          x
                        </a>
                        <a href="#" aria-label="Pinterest">
                          p
                        </a>
                        <a href="#" aria-label="Instagram">
                          i
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="ayur-team-name">
                    <h3>{member.name}</h3>
                    <p>Manager</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="ayur-bgshape ayur-team-bgshape">
          <img src="/assets/pure-ayurveda/bg-shape5.png" alt="shape" />
          <img src="/assets/pure-ayurveda/bg-leaf5.png" alt="leaf" />
        </div>
      </section>

      <section className="ayur-bgcover ayur-blog-sec">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <SectionHeading kicker="Blog" title="Our Latest News" />
            </div>
          </div>
          <div className="row">
            <div className="col-lg-8 col-md-12 col-sm-12">
              <div className="row">
                {blogMain.map((item) => (
                  <div className="col-lg-6 col-md-6 col-sm-12" key={item.image}>
                    <div className="ayur-blog-box" key={item.image}>
                      <div className="ayur-blog-img">
                        <img src={item.image} alt={item.title} />
                      </div>
                      <div className="ayur-blog-text">
                        <div className="ayur-blog-date">
                          <h4>Ayurveda Medicine</h4>
                          <p>June 17,2024</p>
                        </div>
                        <h3>
                          <a href="#">{item.title}</a>
                        </h3>
                        <p>It is a long established was a fact that a reader will be distracted by the readable content.</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-4 col-md-12 col-sm-12">
              {blogSide.map((item) => (
                <div className="ayur-blog-box ayur-blog-inline" key={item.image}>
                  <div className="ayur-blog-img">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="ayur-blog-text">
                    <div className="ayur-blog-date">
                      <h4>Ayurveda Medicine</h4>
                    </div>
                    <h3>
                      <a href="#">{item.title}</a>
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="ayur-bgshape ayur-blog-bgshape">
          <img src="/assets/pure-ayurveda/bg-shape6.png" alt="shape" />
          <img src="/assets/pure-ayurveda/bg-leaf6.png" alt="leaf" />
        </div>
      </section>

      <footer className="ayur-footer-section">
        <div className="container">
          <div className="ayur-sign-sec">
            <div className="row align-items-center">
              <div className="col-lg-4 col-md-4 col-sm-12">
                <div className="ayur-sign-head">
                  <h3>Sign Up To Get Updates &amp; News About Us..</h3>
                </div>
              </div>
              <div className="col-lg-8 col-md-8 col-sm-12">
                <form className="ayur-subscribe-sec">
                  <div className="ayur-form-input">
                    <input className="form-control" type="email" placeholder="Enter Your Email..." aria-label="Email" />
                  </div>
                  <div className="ayur-form-btn">
                    <a href="#" className="ayur-btn">
                      Subscribe
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="ayur-footer-sec">
            <div className="row">
              <div className="col-lg-4 col-md-6 col-sm-6">
                <div className="ayur-footer-logosec">
                  <div className="ayur-footer-logo">
                    <img src="/assets/pure-ayurveda/footer-logo.svg" alt="logo" />
                  </div>
                  <p>
                    Amet minim mollit non deserunt ullamco est sit Velit officia consequat duis enim velit mollit. sunt nostrud amet. Excepteur sint occaecat.
                  </p>
                  <ul className="ayur-social-link">
                    <li>
                      <a href="#" aria-label="Facebook">
                        <FooterFacebook />
                      </a>
                    </li>
                    <li>
                      <a href="#" aria-label="X">
                        <FooterX />
                      </a>
                    </li>
                    <li>
                      <a href="#" aria-label="Pinterest">
                        <FooterPinterest />
                      </a>
                    </li>
                    <li>
                      <a href="#" aria-label="Instagram">
                        <FooterInstagram />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-2 col-md-6 col-sm-6">
                <div className="ayur-footer-box">
                  <h4>Useful Links</h4>
                  <ul className="ayur-links">
                    <li>
                      <a href="#">Shipping Options</a>
                    </li>
                    <li>
                      <a href="#">My Wishlist</a>
                    </li>
                    <li>
                      <a href="#">My Account</a>
                    </li>
                    <li>
                      <a href="#">Return Policy</a>
                    </li>
                    <li>
                      <a href="#">Shopping FAQss</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="ayur-footer-box">
                  <h4>Contact Info</h4>
                  <ul className="ayur-contact-list">
                    <li className="ayur-contact-box">
                      <img src="/assets/pure-ayurveda/location.png" alt="icon" />
                      <p>
                        4517 Washington Ave. <br /> Manchester, Kentucky 39495
                      </p>
                    </li>
                    <li className="ayur-contact-box">
                      <img src="/assets/pure-ayurveda/mobile.png" alt="icon" />
                      <p>(208) 555-0112</p>
                    </li>
                    <li className="ayur-contact-box">
                      <img src="/assets/pure-ayurveda/email.png" alt="icon" />
                      <p>example@gmail.com</p>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6 px-0">
                <div className="ayur-footer-box">
                  <h4>Recent Blog</h4>
                  <ul className="ayur-recent-blog">
                    {footerBlogs.map((item) => (
                      <li className="ayur-recentblog-box" key={item.image}>
                        <div className="ayur-recentblog-boximg">
                          <img src={item.image} alt={item.title} />
                        </div>
                        <div className="ayur-recentblog-text">
                          <p className="date">Jun 10,2024</p>
                          <h3 className="text">{item.title}</h3>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="ayur-copyright-para">
            <p>Copyright © 2024. All Right Reserved. Pure Ayurveda</p>
          </div>
        </div>
        <div className="ayur-bgshape ayur-footer-bgshape">
          <img src="/assets/pure-ayurveda/footer-left.png" alt="" />
          <img src="/assets/pure-ayurveda/footer-right.png" alt="" />
        </div>
      </footer>
    </main>
  );
}

function HeartOutlineIcon() {
  return (
    <svg width="21" height="17" viewBox="0 0 21 17" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14.6647 0C12.9947 0 11.5308 0.744645 10.4311 2.15348C10.2912 2.33306 10.16 2.51925 10.0379 2.7114C9.91579 2.51925 9.78456 2.33306 9.64463 2.15348C8.54497 0.744645 7.08101 0 5.41104 0C2.25633 0 0 2.64149 0 5.81114C0 9.43548 2.97046 12.8513 9.63153 16.8865C9.75642 16.9622 9.89715 17 10.0379 17C10.1786 17 10.3193 16.9622 10.4442 16.8866C17.1053 12.8513 20.0757 9.43552 20.0757 5.81118C20.0757 2.64318 17.8213 0 14.6647 0Z" fill="#222222" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.91343 4.14634H2.81175C2.44474 4.14636 2.09137 4.28542 1.82279 4.53554C1.55421 4.78565 1.39037 5.12824 1.36426 5.49432L0.65358 15.4455C0.639403 15.6443 0.666313 15.8439 0.732633 16.0318C0.798954 16.2197 0.903263 16.3919 1.03906 16.5378C1.17486 16.6836 1.33924 16.7999 1.52195 16.8794C1.70466 16.9589 1.9018 17 2.10107 17H13.5881C13.7873 16.9999 13.9844 16.9587 14.1671 16.8792C14.3497 16.7996 14.514 16.6833 14.6498 16.5375C14.7856 16.3917 14.8899 16.2195 14.9563 16.0316C15.0226 15.8438 15.0496 15.6443 15.0356 15.4455L14.3249 5.49432C14.2988 5.12824 14.1349 4.78565 13.8664 4.53554C13.5978 4.28542 13.2444 4.14636 12.8774 4.14634H11.7836V3.93902C11.7836 2.89433 11.3686 1.89242 10.6299 1.15371C9.89118 0.415003 8.88927 0 7.84458 0C5.7486 0 3.81143 1.66932 3.90556 3.93902L3.91343 4.14634Z" fill="#222222" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="15" height="17" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7.66405 0C10.1737 0 12.2106 2.03684 12.2106 4.54651C12.2106 7.05619 10.1737 9.09302 7.66405 9.09302C5.15438 9.09302 3.11754 7.05619 3.11754 4.54651C3.11754 2.03684 5.15438 0 7.66405 0ZM14.978 15.6163C14.978 15.9833 14.8322 16.3352 14.5727 16.5947C14.3132 16.8542 13.9613 17 13.5943 17H1.73382C1.36683 17 1.01488 16.8542 0.75538 16.5947C0.495882 16.3352 0.350098 15.9833 0.350098 15.6163C0.350098 13.9911 0.995714 12.4324 2.14492 11.2832C3.29413 10.134 4.85278 9.48837 6.478 9.48837H8.8501C10.4753 9.48837 12.034 10.134 13.1832 11.2832C14.3324 12.4324 14.978 13.9911 14.978 15.6163Z" fill="#222222" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0.826087 0C0.606995 0 0.396877 0.0870339 0.241955 0.241955C0.0870339 0.396877 0 0.606995 0 0.826087C0 1.04518 0.0870339 1.2553 0.241955 1.41022C0.396877 1.56514 0.606995 1.65217 0.826087 1.65217H2.29652C2.4166 1.65238 2.53358 1.69029 2.63096 1.76054C2.72834 1.8308 2.8012 1.92986 2.83926 2.04374L5.56287 10.2162C5.6843 10.5797 5.69917 10.9696 5.60665 11.3413L5.38278 12.2393C5.05317 13.5561 6.07835 14.8696 7.43478 14.8696H17.3478C17.5669 14.8696 17.777 14.7825 17.932 14.6276C18.0869 14.4727 18.1739 14.2626 18.1739 14.0435C18.1739 13.8244 18.0869 13.6143 17.932 13.4593C17.777 13.3044 17.5669 13.2174 17.3478 13.2174H7.43478C7.11261 13.2174 6.90609 12.953 6.98457 12.6416L7.15391 11.9659C7.18244 11.8516 7.24833 11.7501 7.34112 11.6775C7.43391 11.6049 7.54828 11.5654 7.66609 11.5652H16.5217C16.6953 11.5654 16.8646 11.511 17.0055 11.4095C17.1463 11.3081 17.2517 11.1649 17.3065 11.0002L19.508 4.39148C19.5494 4.26729 19.5607 4.13505 19.5409 4.00566C19.5211 3.87626 19.4709 3.75342 19.3943 3.64725C19.3178 3.54108 19.2171 3.45463 19.1005 3.39501C18.984 3.33539 18.855 3.30432 18.7241 3.30435H5.415C5.29478 3.30431 5.17762 3.26649 5.08007 3.19622C4.98253 3.12595 4.90954 3.0268 4.87143 2.91278L4.0883 0.565043C4.03349 0.400482 3.92828 0.257348 3.78757 0.15593C3.64686 0.0545128 3.4778 0 3.30435 0H0.826087Z" fill="white" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg viewBox="0 0 492 492" aria-hidden="true">
      <path d="m484.132 124.986-16.116-16.228c-5.072-5.068-11.82-7.86-19.032-7.86-7.208 0-13.964 2.792-19.036 7.86l-183.84 183.848L62.056 108.554c-5.064-5.068-11.82-7.856-19.028-7.856s-13.968 2.788-19.036 7.856l-16.12 16.128c-10.496 10.488-10.496 27.572 0 38.06l219.136 219.924c5.064 5.064 11.812 8.632 19.084 8.632h.084c7.212 0 13.96-3.572 19.024-8.632l218.932-219.328c5.072-5.064 7.856-12.016 7.864-19.224 0-7.212-2.792-14.068-7.864-19.128z" />
    </svg>
  );
}

function HeroPrev() {
  return (
    <svg width="46" height="22" viewBox="0 0 46 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0.520424 9.74414L0.522022 9.74245L9.79254 0.51664C10.4871 -0.174498 11.6104 -0.171926 12.3017 0.522671C12.9929 1.21718 12.9903 2.34051 12.2958 3.03174L6.07152 9.22581H43.6452C44.6251 9.22581 45.4194 10.0201 45.4194 11C45.4194 11.9799 44.6251 12.7742 43.6452 12.7742H6.07161L12.2957 18.9683C12.9902 19.6595 12.9928 20.7828 12.3016 21.4773C11.6103 22.172 10.4869 22.1744 9.79245 21.4834L0.521931 12.2575L0.520336 12.2559C-0.17453 11.5623 -0.17231 10.4354 0.520424 9.74414Z" fill="#F6F1ED" />
    </svg>
  );
}

function HeroNext() {
  return (
    <svg width="46" height="22" viewBox="0 0 46 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M44.899 9.74414L44.8974 9.74245L35.6269 0.51664C34.9324 -0.174498 33.8091 -0.171926 33.1177 0.522671C32.4265 1.21718 32.4292 2.34051 33.1237 3.03174L39.3479 9.22581H1.77419C0.794307 9.22581 0 10.0201 0 11C0 11.9799 0.794307 12.7742 1.77419 12.7742H39.3478L33.1238 18.9683C32.4293 19.6595 32.4266 20.7828 33.1178 21.4773C33.8091 22.172 34.9326 22.1744 35.627 21.4834L44.8975 12.2575L44.8991 12.2559C45.594 11.5623 45.5917 10.4354 44.899 9.74414Z" fill="white" />
    </svg>
  );
}

function RoundPrev() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 0C31.0284 0 40 8.97164 40 20C40 31.0284 31.0284 40 20 40C8.97164 40 0 31.0284 0 20C0 8.97164 8.97164 0 20 0ZM13.8216 21.1784L22.155 29.5116C22.3096 29.6666 22.4932 29.7896 22.6955 29.8734C22.8977 29.9572 23.1145 30.0002 23.3334 30C23.5523 30.0002 23.769 29.9572 23.9712 29.8733C24.1735 29.7895 24.3571 29.6666 24.5117 29.5116C25.1634 28.86 25.1634 27.8066 24.5117 27.155L17.3566 20L24.5116 12.845C25.1633 12.1934 25.1633 11.14 24.5116 10.4884C23.86 9.83672 22.8066 9.83672 22.155 10.4884L13.8216 18.8217C13.17 19.4734 13.17 20.5266 13.8216 21.1784Z" fill="#D6CDCA" />
    </svg>
  );
}

function RoundNext() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 0C8.97164 0 0 8.97164 0 20C0 31.0284 8.97164 40 20 40C31.0284 40 40 31.0284 40 20C40 8.97164 31.0284 0 20 0ZM26.1784 21.1784L17.845 29.5116C17.6904 29.6666 17.5068 29.7896 17.3045 29.8734C17.1023 29.9572 16.8855 30.0002 16.6666 30C16.4477 30.0002 16.231 29.9572 16.0288 29.8733C15.8265 29.7895 15.6429 29.6666 15.4883 29.5116C14.8366 28.86 14.8366 27.8066 15.4883 27.155L22.6434 20L15.4884 12.845C14.8367 12.1934 14.8367 11.14 15.4884 10.4884C16.14 9.83672 17.1934 9.83672 17.845 10.4884L26.1784 18.8217C26.83 19.4734 26.83 20.5266 26.1784 21.1784Z" fill="#CD8973" />
    </svg>
  );
}

function QuoteMark() {
  return (
    <svg width="74" height="53" viewBox="0 0 74 53" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path opacity="0.1" d="M13.8133 18.3798C12.1853 14.2231 9.62 10.1164 6.19133 6.16C5.106 4.90796 4.958 3.10504 5.846 1.70277C6.53667 0.600975 7.67133 0 8.90467 0C9.25 0 9.59533 0.0250397 9.94067 0.150242C17.1927 2.30374 34.1387 9.94113 34.6073 34.4309C34.78 43.8712 27.972 51.9844 19.1167 52.9109C14.208 53.4117 9.324 51.784 5.698 48.4787C3.90464 46.8276 2.47128 44.8141 1.48999 42.5673C0.508697 40.3205 0.0011672 37.8902 0 35.4325C0 27.1691 5.772 19.9324 13.8133 18.3798ZM58.4847 52.9109C53.6007 53.4117 48.7167 51.784 45.0907 48.4787C43.2972 46.8277 41.8638 44.8142 40.8824 42.5674C39.9011 40.3206 39.3937 37.8902 39.3927 35.4325C39.3927 27.1691 45.1647 19.9324 53.206 18.3798C51.578 14.2231 49.0127 10.1164 45.584 6.16C44.4987 4.90796 44.3507 3.10504 45.2387 1.70277C45.9293 0.600975 47.064 0 48.2973 0C48.6427 0 48.988 0.0250397 49.3333 0.150242C56.5853 2.30374 73.5313 9.94113 74 34.4309V34.7815C74 44.0715 67.266 51.9844 58.4847 52.9109Z" fill="#CD8973" />
    </svg>
  );
}

function SmallPrev() {
  return (
    <svg width="34" height="16" viewBox="0 0 34 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0.765606 7.08664L0.766766 7.08542L7.50896 0.375738C8.01406 -0.126907 8.83103 -0.125037 9.33381 0.380125C9.83652 0.885222 9.83458 1.70219 9.32948 2.2049L4.80277 6.70968H32.1291C32.8418 6.70968 33.4194 7.28735 33.4194 8C33.4194 8.71265 32.8418 9.29032 32.1291 9.29032H4.80283L9.32942 13.7951C9.83451 14.2978 9.83645 15.1148 9.33374 15.6199C8.83097 16.1251 8.01393 16.1268 7.5089 15.6243L0.766701 8.91458L0.765541 8.91336C0.260185 8.40897 0.261799 7.58935 0.765606 7.08664Z" fill="#797979" />
    </svg>
  );
}

function SmallNext() {
  return (
    <svg width="34" height="16" viewBox="0 0 34 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32.6538 7.08664L32.6527 7.08542L25.9105 0.375738C25.4054 -0.126907 24.5884 -0.125037 24.0856 0.380125C23.5829 0.885222 23.5849 1.70219 24.09 2.2049L28.6167 6.70968H1.29032C0.577678 6.70968 0 7.28735 0 8C0 8.71265 0.577678 9.29032 1.29032 9.29032H28.6166L24.09 13.7951C23.5849 14.2978 23.583 15.1148 24.0857 15.6199C24.5885 16.1251 25.4055 16.1268 25.9105 15.6243L32.6527 8.91458L32.6539 8.91336C33.1592 8.40897 33.1576 7.58935 32.6538 7.08664Z" fill="#CD8973" />
    </svg>
  );
}

function FooterFacebook() {
  return (
    <svg width="11" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.74157 20V10.8777H9.80231L10.2615 7.32156H6.74157V5.05147C6.74157 4.0222 7.02622 3.32076 8.50386 3.32076L10.3854 3.31999V0.13923C10.06 0.0969453 8.94308 0 7.64308 0C4.92848 0 3.07002 1.65697 3.07002 4.69927V7.32156H0V10.8777H3.07002V20H6.74157Z" fill="#E4D4CF" />
    </svg>
  );
}

function FooterX() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.8138 8.46864L19.0991 0H17.3727L11.0469 7.3532L5.9944 0H0.166992L7.8073 11.1193L0.166992 20H1.89349L8.57377 12.2348L13.9095 20H19.7369L11.8133 8.46864H11.8138ZM9.4491 11.2173L8.67498 10.1101L2.51557 1.29967H5.16736L10.1381 8.40994L10.9122 9.51718L17.3735 18.7594H14.7218L9.4491 11.2177V11.2173Z" fill="#E4D4CF" />
    </svg>
  );
}

function FooterPinterest() {
  return (
    <svg width="17" height="20" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.89667 0C3.41417 0.000833333 0.5 3.51333 0.5 7.34333C0.5 9.11917 1.4925 11.335 3.08167 12.0375C3.535 12.2417 3.475 11.9925 3.865 10.5008C3.88295 10.4406 3.88454 10.3766 3.8696 10.3156C3.85466 10.2545 3.82374 10.1985 3.78 10.1533C1.50833 7.52583 3.33667 2.12417 8.5725 2.12417C16.15 2.12417 14.7342 12.6092 9.89083 12.6092C8.6425 12.6092 7.7125 11.6292 8.00667 10.4167C8.36333 8.9725 9.06167 7.42 9.06167 6.37917C9.06167 3.75583 5.15333 4.145 5.15333 7.62083C5.15333 8.695 5.53333 9.42 5.53333 9.42C5.53333 9.42 4.27583 14.5 4.0425 15.4492C3.6475 17.0558 4.09583 19.6567 4.135 19.8808C4.15917 20.0042 4.2975 20.0433 4.375 19.9417C4.49917 19.7792 6.01917 17.6108 6.445 16.0433C6.6 15.4725 7.23583 13.1558 7.23583 13.1558C7.655 13.9125 8.86333 14.5458 10.1508 14.5458C13.9808 14.5458 16.7492 11.1792 16.7492 7.00167C16.7358 2.99667 13.3083 0 8.89667 0Z" fill="#E4D4CF" />
    </svg>
  );
}

function FooterInstagram() {
  return (
    <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15.4996 0H5.49988C2.75019 0 0.5 2.25019 0.5 4.99988V15.0001C0.5 17.7491 2.75019 20 5.49988 20H15.4996C18.2493 20 20.4995 17.7491 20.4995 15.0001V4.99988C20.4995 2.25019 18.2493 0 15.4996 0ZM18.8328 15.0001C18.8328 16.8376 17.3381 18.3333 15.4996 18.3333H5.49988C3.66218 18.3333 2.16671 16.8376 2.16671 15.0001V4.99988C2.16671 3.16193 3.66218 1.66671 5.49988 1.66671H15.4996C17.3381 1.66671 18.8328 3.16193 18.8328 4.99988V15.0001Z" fill="#E4D4CF" />
      <path d="M15.9172 5.83295C16.6075 5.83295 17.1672 5.27332 17.1672 4.58298C17.1672 3.89264 16.6075 3.33301 15.9172 3.33301C15.2269 3.33301 14.6672 3.89264 14.6672 4.58298C14.6672 5.27332 15.2269 5.83295 15.9172 5.83295Z" fill="#E4D4CF" />
      <path d="M10.4999 5C7.73793 5 5.5 7.23818 5.5 9.99988C5.5 12.7606 7.73793 15.0002 10.4999 15.0002C13.261 15.0002 15.4998 12.7606 15.4998 9.99988C15.4998 7.23818 13.261 5 10.4999 5ZM10.4999 13.3335C8.65915 13.3335 7.16671 11.8411 7.16671 9.99988C7.16671 8.15866 8.65915 6.66671 10.4999 6.66671C12.3406 6.66671 13.833 8.15866 13.833 9.99988C13.833 11.8411 12.3406 13.3335 10.4999 13.3335Z" fill="#E4D4CF" />
    </svg>
  );
}
