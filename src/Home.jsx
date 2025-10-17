import { motion } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Footer from "./Footer";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* 🌟 Hero Section */}
      <section
        className="relative flex flex-col justify-center items-center text-center overflow-hidden h-[50vh] sm:h-[60vh] md:h-[70vh]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1350&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 drop-shadow-lg px-4"
        >
          Welcome to Fashion World
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative z-10 mt-4 text-base sm:text-lg md:text-xl text-gray-300 max-w-xl sm:max-w-2xl px-4"
        >
          Discover top fashion brands and explore timeless styles that define
          elegance and beauty.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="relative z-10 mt-6 sm:mt-8 bg-yellow-400 text-black font-semibold px-6 sm:px-8 py-2 sm:py-3 rounded-full hover:bg-yellow-300 transition duration-300 shadow-md"
        >
          Explore Now
        </motion.button>
      </section>

      {/* 🛍 Carousel Section */}
      <div className="py-12 sm:py-16">
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-400 mb-8 sm:mb-10 tracking-wide px-4">
          Explore Top Fashion Brands
        </h2>
        <Carousels />
        <Footer />
      </div>
    </div>
  );
}

export function Carousels() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 2,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: { slidesToShow: 3, slidesToScroll: 2 },
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  return (
    <div className="w-11/12 md:w-4/5 lg:w-3/4 m-auto">
      <Slider {...settings}>
        {data.map((d, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-b from-black via-neutral-900 to-black border border-yellow-500 rounded-2xl shadow-lg text-white mx-2 p-4"
          >
            <div className="flex justify-center items-center mb-4">
              <img
                src={d.img}
                alt={d.name}
                className="h-36 sm:h-40 md:h-44 w-36 sm:w-40 md:w-44 rounded-full object-cover border-4 border-yellow-500 shadow-md"
              />
            </div>
            <div className="flex flex-col justify-center items-center gap-2 sm:gap-3 px-2 sm:px-3">
              <p className="text-xl sm:text-2xl md:text-2xl font-semibold text-yellow-400 uppercase tracking-wide text-center">
                {d.name}
              </p>
              <p className="text-xs sm:text-sm md:text-sm text-gray-300 text-center line-clamp-4">
                {d.review}
              </p>
              <button className="mt-2 sm:mt-3 bg-yellow-400 text-black font-semibold px-4 sm:px-6 py-1.5 sm:py-2 rounded-xl hover:bg-yellow-300 transition duration-300">
                Explore More
              </button>
            </div>
          </motion.div>
        ))}
      </Slider>
    </div>
  );
}

const data = [
  {
    name: "Sana Safinaz",
    img: "sana-safinaz.jpeg",
    review:
      "Sana Safinaz offers elegance and luxury through refined designs, perfect for modern fashion enthusiasts.",
  },
  {
    name: "Asim Jofa",
    img: "asim-jofa.jpeg",
    review:
      "Asim Jofa is known for its regal and timeless collections that blend tradition with sophistication.",
  },
  {
    name: "Khaadi",
    img: "khaadi.jpeg",
    review:
      "Khaadi celebrates craftsmanship and vibrant colors, reflecting the beauty of handmade artistry.",
  },

  {
    name: "Bonanza Satrangi",
    img: "bonanza-satrangi.jpeg",
    review:
      "Bonanza Satrangi captures heritage with a twist of modern fashion — elegant, colorful, and bold.",
  },
  {
    name: "Beechtree",
    img: "download-beechtree.jpeg",
    review:
      "Beechtree defines minimalistic fashion with fresh, chic designs perfect for every occasion.",
  },
];
