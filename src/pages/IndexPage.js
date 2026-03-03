import { useEffect, useState, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function IndexPage() {

  // useMemo prevents ESLint dependency warning
  const slides = useMemo(() => [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
  ], []);

  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  // Auto slide
  useEffect(() => {

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => clearInterval(interval);

  }, [slides.length]);


  // Parallax scroll
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);


  return (
    <>

      {/* ================= HERO SECTION ================= */}

      <section className="relative h-screen overflow-hidden">

        {slides.map((img, index) => (
          <motion.div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              current === index ? "opacity-100 z-20" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >
            <div className="absolute inset-0 bg-black/60"></div>
          </motion.div>
        ))}


        {/* HERO TEXT */}

       <motion.div
  initial={{ opacity: 0, y: 80 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.4 }}
  className="absolute inset-0 flex flex-col justify-center px-32 text-white z-30"
>

  <motion.p
    initial={{ letterSpacing: 0 }}
    animate={{ letterSpacing: 8 }}
    transition={{ duration: 1.5 }}
    className="uppercase text-sm mb-6 font-light"
  >
    Celebrating 25 Years
  </motion.p>

  <motion.h1
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.5, duration: 1.2 }}
    className="text-[120px] leading-none font-light mb-6"
  >
    SALE
  </motion.h1>

  <motion.p className="text-3xl mb-10">
    Up to <span className="text-6xl font-semibold">41% OFF</span>
  </motion.p>

  {/* ✅ THIS IS THE ONLY BUTTON YOU NEED */}
  <motion.button
    onClick={() => navigate("/ProductList")}
    whileHover={{ scale: 1.05 }}
    className="border border-white px-10 py-4 uppercase tracking-[4px] text-sm hover:bg-white hover:text-black transition duration-500"
  >
    Explore Collection
  </motion.button>

</motion.div>


      </section>



      {/* ================= STATEMENT SECTION ================= */}

      <motion.section
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="py-40 bg-white text-center px-6"
      >

        <h2
          className="text-5xl mb-10 font-light"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          25 Years and the World’s Best Brands
        </h2>

        <p className="max-w-4xl mx-auto text-gray-600 text-lg leading-relaxed font-light">
          Legendary quality. European craftsmanship.
          Timeless design and innovation.
        </p>

      </motion.section>



      {/* ================= PARALLAX IMAGE ================= */}

      <section className="relative h-[85vh] overflow-hidden">

        <motion.img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6"
          alt="Furniture interior"
          style={{ y }}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="px-32 text-white max-w-3xl"
          >

            <h2
              className="text-6xl mb-8 font-light"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Of elegance and enduring value
            </h2>

            <p className="text-lg font-light">
              Originals made in Europe.
              Built to last generations.
            </p>

          </motion.div>

        </div>

      </section>



      {/* ================= CATEGORY GRID ================= */}

      <section className="py-40 px-12 bg-white">

  <div className="grid md:grid-cols-3 gap-16 max-w-7xl mx-auto">

    {[
      {
        title: "Sofas",
        img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
      },
      {
        title: "Chairs",
        img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
      },
      {
        title: "Beds",
        img: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87"
      }
    ].map((item, index) => (

      <motion.div
        key={index}
        whileHover={{ scale: 1.03 }}
        onClick={() => navigate(`/ProductList?category=${item.title}`)}
        className="group relative overflow-hidden cursor-pointer"
      >

        <img
          src={item.img}
          alt={item.title}
          className="w-full h-[550px] object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute bottom-12 left-12 text-white">

          <h3 className="text-3xl tracking-[6px] font-light">
            {item.title}
          </h3>

        </div>

      </motion.div>

    ))}

  </div>

</section>



      {/* ================= SOCIAL SECTION ================= */}

      <section className="py-40 px-16 bg-white">

        <div className="text-center mb-20">

          <h2
            className="text-6xl font-light tracking-wide"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Social · Trends · Editorial
          </h2>

          <p className="mt-6 text-gray-600 text-lg font-light">
            Follow us for new ideas, trends and inspiration.
          </p>

        </div>



        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-16">

          {[
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6"
          ].map((img, index) => (

            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer"
            >

              <img
                src={img}
                alt="Furniture inspiration"
                className="w-full h-[350px] object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition duration-500"></div>

            </div>

          ))}

        </div>

      </section>


    </>
  );

}