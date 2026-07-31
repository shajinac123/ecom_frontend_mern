
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  Sparkles,
  ShoppingBag,
  Zap,
} from "lucide-react";

function CarouselPage() {
  // ==========================================
  // OFFERS
  // ==========================================
  const offers = [
    {
      badge: "🔥 MEGA SALE",
      title: "Fashion Fiesta",
      subtitle:
        "Upgrade your wardrobe with trending styles and premium fashion at amazing prices.",
      discount: "50%",
      discountText: "OFF",
      button: "Shop Fashion",
      link: "/",
      smallText: "On selected fashion products",

      // PURPLE / PINK
      bg: "from-purple-800 via-fuchsia-600 to-pink-500",
      glow1: "bg-pink-300/30",
      glow2: "bg-purple-300/30",
      accent: "text-pink-100",
      badgeIcon: "text-yellow-300",
      cardBg: "bg-pink-950/20",
      cardBorder: "border-pink-200/20",
      cardAccent: "text-pink-100",
      buttonBg: "bg-white text-purple-700",
      progress: "from-pink-300 to-purple-500",
      progressWidth: "w-[82%]",
      percentage: "82%",
    },

    {
      badge: "⚡ FLASH DEAL",
      title: "Big Savings",
      subtitle:
        "Grab your favourite products before the offer ends and enjoy incredible savings.",
      discount: "40%",
      discountText: "OFF",
      button: "Shop Now",
      link: "/",
      smallText: "Limited-time exclusive deals",

      // RED / ORANGE
      bg: "from-red-800 via-orange-600 to-amber-500",
      glow1: "bg-yellow-300/30",
      glow2: "bg-red-300/30",
      accent: "text-yellow-100",
      badgeIcon: "text-yellow-200",
      cardBg: "bg-red-950/20",
      cardBorder: "border-yellow-200/20",
      cardAccent: "text-yellow-100",
      buttonBg: "bg-white text-red-700",
      progress: "from-yellow-300 to-red-500",
      progressWidth: "w-[68%]",
      percentage: "68%",
    },

    {
      badge: "✨ SPECIAL OFFER",
      title: "Weekend Shopping",
      subtitle:
        "Fresh styles, better prices and exciting deals made specially for your weekend.",
      discount: "30%",
      discountText: "OFF",
      button: "Explore Deals",
      link: "/",
      smallText: "Weekend exclusive collection",

      // GREEN / TEAL
      bg: "from-emerald-800 via-teal-600 to-cyan-500",
      glow1: "bg-cyan-300/30",
      glow2: "bg-emerald-300/30",
      accent: "text-cyan-100",
      badgeIcon: "text-yellow-200",
      cardBg: "bg-emerald-950/20",
      cardBorder: "border-cyan-200/20",
      cardAccent: "text-cyan-100",
      buttonBg: "bg-white text-emerald-700",
      progress: "from-cyan-300 to-emerald-400",
      progressWidth: "w-[75%]",
      percentage: "75%",
    },
  ];

  const [current, setCurrent] = useState(0);

  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 42,
    seconds: 18,
  });

  // ==========================================
  // AUTO SLIDER
  // ==========================================
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % offers.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // ==========================================
  // COUNTDOWN
  // ==========================================
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;

          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;

            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
            }
          }
        }

        return {
          hours,
          minutes,
          seconds,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const offer = offers[current];

  const formatTime = (value) =>
    String(value).padStart(2, "0");

  return (
    <section className="w-full px-2 sm:px-4 py-4">

      {/* ==========================================
          MAIN OFFER BANNER
      ========================================== */}
      <div
        className={`
          relative
          overflow-hidden
          rounded-[28px]
          min-h-[360px]
          md:min-h-[430px]
          bg-gradient-to-br
          ${offer.bg}
          shadow-2xl
          transition-all
          duration-700
        `}
      >

        {/* ==========================================
            BACKGROUND GLOW 1
        ========================================== */}
        <div
          className={`
            absolute
            -top-32
            -right-32
            w-80
            h-80
            rounded-full
            blur-3xl
            ${offer.glow1}
          `}
        />

        {/* ==========================================
            BACKGROUND GLOW 2
        ========================================== */}
        <div
          className={`
            absolute
            -bottom-40
            -left-20
            w-96
            h-96
            rounded-full
            blur-3xl
            ${offer.glow2}
          `}
        />

        {/* Additional glow */}
        <div
          className="
            absolute
            top-10
            right-[30%]
            w-24
            h-24
            bg-white/10
            rounded-full
            blur-2xl
          "
        />

        {/* ==========================================
            FLOATING PARTICLES
        ========================================== */}

        <div className="absolute top-10 left-[45%] w-3 h-3 bg-white/70 rounded-full animate-pulse" />

        <div className="absolute bottom-20 right-[35%] w-2 h-2 bg-white rounded-full animate-ping" />

        <div className="absolute top-24 right-[15%] w-4 h-4 bg-white/50 rounded-full animate-bounce" />

        <div className="absolute bottom-16 left-[25%] w-2 h-2 bg-white/60 rounded-full animate-pulse" />

        {/* ==========================================
            CONTENT
        ========================================== */}

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-10 md:py-14">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

            {/* ======================================
                LEFT SIDE
            ====================================== */}

            <div>

              {/* BADGE */}
              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-full
                  bg-white/10
                  border
                  border-white/20
                  backdrop-blur-md
                  text-white
                  text-sm
                  font-semibold
                  shadow-lg
                "
              >
                <Sparkles
                  size={16}
                  className={offer.badgeIcon}
                />

                {offer.badge}
              </div>

              {/* TITLE */}
              <h1
                className="
                  mt-5
                  text-4xl
                  sm:text-5xl
                  md:text-6xl
                  font-black
                  leading-tight
                  text-white
                "
              >
                {offer.title}
              </h1>

              {/* DESCRIPTION */}
              <p
                className="
                  mt-4
                  text-base
                  md:text-lg
                  text-white/80
                  max-w-lg
                  leading-relaxed
                "
              >
                {offer.subtitle}
              </p>

              {/* ==================================
                  DISCOUNT
              ================================== */}

              <div className="mt-6 flex items-end gap-3">

                <span
                  className={`
                    text-6xl
                    md:text-7xl
                    font-black
                    ${offer.accent}
                  `}
                >
                  {offer.discount}
                </span>

                <span
                  className={`
                    text-2xl
                    md:text-3xl
                    font-extrabold
                    ${offer.accent}
                    pb-2
                  `}
                >
                  {offer.discountText}
                </span>

              </div>

              <p className="text-sm text-white/70 mt-1">
                {offer.smallText}
              </p>

              {/* ==================================
                  BUTTONS
              ================================== */}

              <div className="flex flex-wrap gap-3 mt-7">

                <Link
                  to={offer.link}
                  className={`
                    inline-flex
                    items-center
                    gap-2
                    px-6
                    py-3
                    rounded-xl
                    ${offer.buttonBg}
                    font-bold
                    shadow-xl
                    hover:scale-105
                    hover:shadow-2xl
                    transition-all
                  `}
                >
                  <ShoppingBag size={19} />

                  {offer.button}

                  <ArrowRight size={18} />
                </Link>

                <div
                  className="
                    inline-flex
                    items-center
                    gap-2
                    px-5
                    py-3
                    rounded-xl
                    bg-black/10
                    border
                    border-white/20
                    text-white
                    backdrop-blur-md
                  "
                >
                  <Zap
                    size={18}
                    className="text-yellow-300"
                  />

                  Limited Time
                </div>

              </div>

            </div>

            {/* ======================================
                RIGHT OFFER CARD
            ====================================== */}

            <div className="flex justify-center md:justify-end">

              <div
                className={`
                  relative
                  w-full
                  max-w-[390px]
                  ${offer.cardBg}
                  border
                  ${offer.cardBorder}
                  backdrop-blur-xl
                  rounded-[30px]
                  p-6
                  shadow-2xl
                `}
              >

                {/* FLOATING ICON */}

                <div
                  className="
                    absolute
                    -top-5
                    -right-5
                    w-14
                    h-14
                    rounded-2xl
                    bg-white/20
                    border
                    border-white/30
                    backdrop-blur-md
                    flex
                    items-center
                    justify-center
                    shadow-xl
                    rotate-6
                  "
                >
                  <Zap
                    size={27}
                    className="text-white"
                  />
                </div>

                {/* TIMER TITLE */}

                <p
                  className={`
                    text-sm
                    font-semibold
                    ${offer.cardAccent}
                  `}
                >
                  OFFER ENDS IN
                </p>

                {/* ==================================
                    COUNTDOWN
                ================================== */}

                <div className="grid grid-cols-3 gap-3 mt-4">

                  {/* HOURS */}
                  <div
                    className="
                      bg-black/25
                      border
                      border-white/10
                      rounded-2xl
                      p-4
                      text-center
                    "
                  >
                    <p className="text-3xl font-black text-white">
                      {formatTime(timeLeft.hours)}
                    </p>

                    <p className="text-xs text-white/50 mt-1">
                      HOURS
                    </p>
                  </div>

                  {/* MINUTES */}
                  <div
                    className="
                      bg-black/25
                      border
                      border-white/10
                      rounded-2xl
                      p-4
                      text-center
                    "
                  >
                    <p className="text-3xl font-black text-white">
                      {formatTime(timeLeft.minutes)}
                    </p>

                    <p className="text-xs text-white/50 mt-1">
                      MINUTES
                    </p>
                  </div>

                  {/* SECONDS */}
                  <div
                    className="
                      bg-black/25
                      border
                      border-white/10
                      rounded-2xl
                      p-4
                      text-center
                    "
                  >
                    <p className="text-3xl font-black text-white">
                      {formatTime(timeLeft.seconds)}
                    </p>

                    <p className="text-xs text-white/50 mt-1">
                      SECONDS
                    </p>
                  </div>

                </div>

                {/* ==================================
                    OFFER MESSAGE
                ================================== */}

                <div
                  className="
                    mt-5
                    p-4
                    rounded-2xl
                    bg-black/10
                    border
                    border-white/10
                  "
                >

                  <div className="flex items-center gap-3">

                    <div
                      className="
                        w-10
                        h-10
                        rounded-xl
                        bg-white/10
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <Clock3
                        size={20}
                        className="text-white"
                      />
                    </div>

                    <div>

                      <p className="text-white font-bold">
                        Hurry! Don't miss out
                      </p>

                      <p className="text-xs text-white/60 mt-1">
                        Grab this exclusive deal today.
                      </p>

                    </div>

                  </div>

                </div>

                {/* ==================================
                    PROGRESS
                ================================== */}

                <div className="mt-5">

                  <div className="flex justify-between text-xs text-white/60 mb-2">

                    <span>
                      Offer claimed
                    </span>

                    <span>
                      {offer.percentage}
                    </span>

                  </div>

                  <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden">

                    <div
                      className={`
                        h-full
                        ${offer.progressWidth}
                        rounded-full
                        bg-gradient-to-r
                        ${offer.progress}
                        transition-all
                        duration-700
                      `}
                    />

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ==========================================
            SLIDER DOTS
        ========================================== */}

        <div
          className="
            absolute
            bottom-5
            left-1/2
            -translate-x-1/2
            flex
            gap-2
          "
        >

          {offers.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              aria-label={`Go to offer ${index + 1}`}
              className={`
                h-2
                rounded-full
                transition-all
                duration-300
                ${
                  current === index
                    ? "w-8 bg-white"
                    : "w-2 bg-white/40 hover:bg-white/70"
                }
              `}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default CarouselPage;

