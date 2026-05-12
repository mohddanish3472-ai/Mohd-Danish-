import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef, useState, type ReactNode } from "react";

type MenuItem = {
  name: string;
  price: string;
};

type MenuCategory = {
  category: string;
  items: MenuItem[];
};

type Feature = {
  title: string;
  description: string;
  icon: ReactNode;
};

type Dish = {
  name: string;
  description: string;
  price: string;
  glow: string;
};

const navItems = ["Home", "About", "Menu", "Gallery", "Contact"] as const;

const features: Feature[] = [
  {
    title: "Open Air Seating",
    description:
      "Bamboo roof, warm walls, and a night breeze that slows everything down.",
    icon: <LanternIcon />,
  },
  {
    title: "Budget Friendly",
    description:
      "Full meals under ₹300 for two — premium mood, pocket-friendly prices.",
    icon: <CoinIcon />,
  },
  {
    title: "Night Vibes",
    description:
      "Fairy lights, low music, steam, and conversations that linger past midnight.",
    icon: <MoonIcon />,
  },
  {
    title: "Tea & Snacks",
    description:
      "Fresh chai pours, desi bites, momos and comfort food for every hour.",
    icon: <CupIcon />,
  },
  {
    title: "Friends Hangout",
    description:
      "The kind of place where plans start, stories unfold, and memories stay warm.",
    icon: <PeopleIcon />,
  },
];

const dishes: Dish[] = [
  {
    name: "Steamed Momos",
    description:
      "Soft, steaming, and perfect for long conversations after sunset.",
    price: "₹60",
    glow: "from-amber-400/40 via-orange-400/15 to-transparent",
  },
  {
    name: "Burgers",
    description: "Comforting, juicy, and made for that first shared bite.",
    price: "₹80",
    glow: "from-orange-400/35 via-rose-400/15 to-transparent",
  },
  {
    name: "Loaded Fries",
    description:
      "Golden crunch with just enough heat to light up the table.",
    price: "₹70",
    glow: "from-yellow-300/35 via-amber-500/15 to-transparent",
  },
  {
    name: "Cold Coffee",
    description:
      "Smooth, dark, and mellow like a late-night pause between stories.",
    price: "₹60",
    glow: "from-slate-300/25 via-amber-200/10 to-transparent",
  },
  {
    name: "Lemon Tea",
    description: "Bright, calming, and exactly what the evening asked for.",
    price: "₹25",
    glow: "from-lime-300/25 via-amber-300/10 to-transparent",
  },
];

const fullMenu: MenuCategory[] = [
  {
    category: "Beverages",
    items: [
      { name: "Tea (Chai)", price: "₹15" },
      { name: "Special Tea", price: "₹25" },
      { name: "Lemon Tea", price: "₹25" },
      { name: "Green Tea", price: "₹30" },
      { name: "Coffee", price: "₹30" },
      { name: "Cold Coffee", price: "₹60" },
      { name: "Milk Shake", price: "₹70" },
      { name: "Lassi", price: "₹40" },
      { name: "Fresh Lime Soda", price: "₹35" },
      { name: "Cold Drink", price: "₹30" },
    ],
  },
  {
    category: "Momos",
    items: [
      { name: "Steamed Momos", price: "₹60" },
      { name: "Fried Momos", price: "₹70" },
      { name: "Tandoori Momos", price: "₹90" },
      { name: "Kurkure Momos", price: "₹80" },
      { name: "Afghani Momos", price: "₹90" },
      { name: "Gravy Momos", price: "₹100" },
    ],
  },
  {
    category: "Burgers & Rolls",
    items: [
      { name: "Veg Burger", price: "₹60" },
      { name: "Crispy Burger", price: "₹80" },
      { name: "Paneer Burger", price: "₹90" },
      { name: "Egg Roll", price: "₹50" },
      { name: "Paneer Roll", price: "₹70" },
      { name: "Chicken Roll", price: "₹80" },
    ],
  },
  {
    category: "Fries & Snacks",
    items: [
      { name: "French Fries", price: "₹60" },
      { name: "Peri Peri Fries", price: "₹70" },
      { name: "Loaded Fries", price: "₹80" },
      { name: "Bread Pakora", price: "₹30" },
      { name: "Samosa", price: "₹15" },
      { name: "Spring Roll", price: "₹60" },
    ],
  },
  {
    category: "Noodles & Maggi",
    items: [
      { name: "Plain Maggi", price: "₹40" },
      { name: "Masala Maggi", price: "₹50" },
      { name: "Cheese Maggi", price: "₹60" },
      { name: "Veg Noodles", price: "₹70" },
      { name: "Egg Noodles", price: "₹80" },
      { name: "Chicken Noodles", price: "₹100" },
    ],
  },
  {
    category: "Sandwich & Toast",
    items: [
      { name: "Veg Sandwich", price: "₹50" },
      { name: "Grilled Sandwich", price: "₹60" },
      { name: "Club Sandwich", price: "₹80" },
      { name: "Cheese Toast", price: "₹50" },
      { name: "Paneer Sandwich", price: "₹70" },
    ],
  },
];

export default function App() {
  const atmosphereRef = useRef<HTMLDivElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenuCategory, setActiveMenuCategory] = useState(0);

  const { scrollYProgress } = useScroll({
    target: atmosphereRef,
    offset: ["start end", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const imageY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const textParallax = useTransform(scrollYProgress, [0, 1], [26, -14]);

  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, index) => ({
        left: `${(index * 37) % 100}%`,
        top: `${(index * 19) % 100}%`,
        size: 2 + (index % 4),
        duration: 10 + (index % 6),
        delay: (index % 7) * 0.6,
      })),
    []
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#090604] text-[#f9eddf] antialiased selection:bg-amber-300/25 selection:text-amber-50">
      <AmbientBackdrop />

      {/* ──── NAVBAR ──── */}
      <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/40 px-4 py-3 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:px-5">
          <a href="#home" className="flex items-center gap-3 text-white">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-200/20 bg-[radial-gradient(circle_at_35%_35%,rgba(255,216,153,0.95),rgba(199,128,45,0.8)_45%,rgba(62,32,12,0.9)_100%)] shadow-[0_0_32px_rgba(255,166,52,0.35)]">
              <span className="text-sm font-semibold tracking-[0.35em] text-[#201208]">
                B
              </span>
            </div>
            <div className="leading-none">
              <div className="font-display text-base font-semibold tracking-[0.28em] uppercase text-[#fff6e8]">
                Baithak
              </div>
              <div className="text-[0.68rem] uppercase tracking-[0.38em] text-amber-100/50">
                Restro Cafe
              </div>
            </div>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink key={item} href={`#${item.toLowerCase()}`}>
                {item}
              </NavLink>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-amber-100/70 md:hidden"
            aria-label="Menu"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              {menuOpen ? (
                <path
                  d="M6 6l12 12M6 18L18 6"
                  strokeLinecap="round"
                />
              ) : (
                <>
                  <path d="M4 7h16" strokeLinecap="round" />
                  <path d="M4 12h16" strokeLinecap="round" />
                  <path d="M4 17h16" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>

          <a
            href="#contact"
            className="hidden rounded-full border border-amber-200/20 bg-amber-200/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-50 transition duration-300 hover:border-amber-200/40 hover:bg-amber-200/15 hover:text-white sm:inline-flex"
          >
            Visit Tonight
          </a>
        </nav>

        {/* Mobile dropdown */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-2 w-full max-w-7xl rounded-2xl border border-white/10 bg-black/80 p-4 backdrop-blur-2xl md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-amber-100/70 transition hover:bg-white/5 hover:text-white"
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </header>

      <main>
        {/* ──── HERO ──── */}
        <section id="home" className="relative min-h-screen overflow-hidden">
          <motion.div
            style={{ y: heroY }}
            className="absolute inset-0 bg-cover bg-center"
            aria-hidden="true"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/baithak-entrance.jpg')",
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,198,110,0.22),transparent_32%),linear-gradient(180deg,rgba(5,3,2,0.18)_0%,rgba(5,3,2,0.42)_30%,rgba(5,3,2,0.86)_72%,rgba(5,3,2,0.95)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,8,6,0.82)_0%,rgba(11,8,6,0.36)_44%,rgba(11,8,6,0.12)_100%)]" />
          </motion.div>

          <div
            className="absolute inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              style={{ y: glowY }}
              className="absolute -left-16 top-20 h-72 w-72 rounded-full bg-amber-400/12 blur-3xl"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute right-[-6rem] top-1/3 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl"
              animate={{ scale: [1, 1.12, 1], x: [0, -10, 0] }}
              transition={{
                duration: 11,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.08)_100%)]" />
            {particles.map((particle, index) => (
              <motion.span
                key={index}
                className="absolute rounded-full bg-amber-100/80 shadow-[0_0_10px_rgba(255,205,120,0.65)]"
                style={{
                  left: particle.left,
                  top: particle.top,
                  width: particle.size,
                  height: particle.size,
                }}
                animate={{
                  y: [0, -26, 0],
                  opacity: [0.14, 0.9, 0.16],
                }}
                transition={{
                  duration: particle.duration,
                  repeat: Infinity,
                  delay: particle.delay,
                  ease: "easeInOut",
                }}
              />
            ))}

            <motion.div
              className="absolute bottom-0 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,184,82,0.2),rgba(255,184,82,0.06)_38%,transparent_72%)] blur-3xl"
              animate={{
                opacity: [0.42, 0.75, 0.42],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-end px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:items-center lg:pb-20">
            <div className="grid w-full items-end gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <motion.div
                className="max-w-3xl"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                <p className="mb-5 text-[0.72rem] uppercase tracking-[0.52em] text-amber-100/55">
                  Jamia Nagar, Okhla, New Delhi
                </p>
                <motion.h1
                  style={{ perspective: 1400 }}
                  className="font-display text-5xl leading-[0.92] tracking-[0.02em] text-[#fff5e6] sm:text-7xl lg:text-[6.5rem]"
                  animate={{ y: [0, -6, 0], rotateX: [0, 4, 0] }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <span className="block drop-shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
                    Baithak
                  </span>
                  <span className="mt-1 block bg-gradient-to-r from-amber-100 via-orange-200 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_12px_35px_rgba(255,168,60,0.35)]">
                    Restro Cafe
                  </span>
                </motion.h1>
                <p className="mt-7 max-w-xl text-base leading-8 text-[#f3dfc2]/82 sm:text-lg">
                  Where nights become memories — wrapped in bamboo light, desi
                  warmth, and the kind of atmosphere that makes every
                  conversation feel cinematic.
                </p>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 px-7 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#201208] shadow-[0_0_36px_rgba(255,164,51,0.35)] transition duration-300"
                  >
                    Visit Us
                  </motion.a>
                  <motion.a
                    href="#menu"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center rounded-full border border-white/14 bg-white/7 px-7 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#fff7ea] shadow-[0_0_30px_rgba(255,255,255,0.08)] backdrop-blur-md transition duration-300 hover:border-amber-100/25 hover:bg-white/10"
                  >
                    Explore Menu
                  </motion.a>
                </div>

                {/* Quick Info Pills */}
                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="rounded-full border border-amber-100/15 bg-amber-100/5 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-amber-100/50">
                    Opens 8:30 AM
                  </span>
                  <span className="rounded-full border border-amber-100/15 bg-amber-100/5 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-amber-100/50">
                    ₹300 for two
                  </span>
                  <span className="rounded-full border border-amber-100/15 bg-amber-100/5 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-amber-100/50">
                    North Indian
                  </span>
                </div>
              </motion.div>

              <motion.div
                className="relative hidden min-h-[520px] items-end justify-end lg:flex"
                initial={{ opacity: 0, scale: 0.92, rotateY: -12 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{
                  duration: 1.2,
                  ease: "easeOut",
                  delay: 0.25,
                }}
              >
                <div className="absolute inset-x-8 bottom-24 top-10 rounded-[2.25rem] border border-white/10 bg-white/5 shadow-[0_28px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl" />
                <motion.div
                  className="absolute left-10 top-12 h-44 w-44 rounded-full border border-amber-200/20 bg-amber-200/8 blur-sm"
                  animate={{ scale: [1, 1.08, 1], x: [0, 10, 0] }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="absolute right-8 top-32 h-64 w-64 rounded-full border border-orange-200/10 bg-orange-300/10 blur-2xl"
                  animate={{ scale: [1, 1.12, 1], y: [0, -10, 0] }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <div className="absolute inset-14 rounded-[1.75rem] bg-[linear-gradient(180deg,rgba(255,244,227,0.07),rgba(255,244,227,0.02))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <div className="flex h-full flex-col justify-between rounded-[1.35rem] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(255,215,153,0.16),transparent_38%),linear-gradient(180deg,rgba(19,12,8,0.3),rgba(8,5,4,0.75))] p-6">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.42em] text-amber-100/45">
                      <span>Open air glow</span>
                      <span>Since Jamia</span>
                    </div>
                    <div className="space-y-5">
                      <div className="h-px w-full bg-gradient-to-r from-transparent via-amber-200/40 to-transparent" />
                      <div className="grid gap-4 sm:grid-cols-2">
                        <HeroMicroPanel
                          title="Warm lights"
                          copy="Amber bulbs, bamboo shadows, and a cinematic breeze."
                        />
                        <HeroMicroPanel
                          title="₹15 Chai"
                          copy="Where the best things in life begin with one cup."
                        />
                      </div>
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.38em] text-amber-100/35">
                          Tonight feels
                        </p>
                        <p className="mt-2 font-display text-3xl text-amber-50">
                          Soft, glowing, alive.
                        </p>
                      </div>
                      <div className="h-24 w-24 rounded-full border border-amber-100/10 bg-[radial-gradient(circle,rgba(255,210,140,0.82),rgba(199,122,32,0.22)_55%,rgba(25,12,6,0)_72%)] shadow-[0_0_36px_rgba(255,174,68,0.32)]" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ──── FEATURE HIGHLIGHTS ──── */}
        <section
          id="about"
          className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <SectionHeading
            eyebrow="Why Baithak"
            title="Designed for warm nights and long conversations."
            copy="Each detail leans into mood, comfort, and the feeling of being somewhere special — without trying too hard."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} delay={index * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.34)] backdrop-blur-xl">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-100/15 bg-amber-100/8 text-amber-100 shadow-[0_0_24px_rgba(255,184,82,0.14)]">
                      {feature.icon}
                    </div>
                    <h3 className="mt-8 font-display text-2xl text-[#fff3e0]">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#efdbc0]/74">
                      {feature.description}
                    </p>
                  </div>
                  <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-amber-100/20 to-transparent" />
                </div>
              </FeatureCard>
            ))}
          </div>
        </section>

        {/* ──── ATMOSPHERE ──── */}
        <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Atmosphere"
            title="Some cafes serve food. Baithak serves memories."
            copy="A rustic open-air retreat with desi warmth, bamboo roofing, warm-lit walls and the feeling that the night can stretch a little longer."
          />

          <div
            ref={atmosphereRef}
            className="mt-12 grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch"
          >
            <motion.div
              style={{ y: imageY }}
              className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/images/baithak-night.jpg')",
                }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,6,4,0.16),rgba(9,6,4,0.56)_72%,rgba(9,6,4,0.92))]" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="max-w-md rounded-[1.5rem] border border-white/10 bg-black/20 p-5 backdrop-blur-xl">
                  <p className="text-xs uppercase tracking-[0.4em] text-amber-100/45">
                    Evening ritual
                  </p>
                  <p className="mt-3 font-display text-2xl text-[#fff2db]">
                    Bamboo light, chai steam, and that familiar pause
                    before the first sip.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              style={{ y: textParallax }}
              className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(30,19,12,0.76),rgba(12,8,6,0.86))] p-7 shadow-[0_30px_80px_rgba(0,0,0,0.48)] sm:p-10"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,184,82,0.12),transparent_36%)]" />
              <div className="relative flex h-full flex-col justify-between gap-10">
                <div>
                  <p className="text-xs uppercase tracking-[0.46em] text-amber-100/45">
                    Why it lingers
                  </p>
                  <p className="mt-6 font-display text-4xl leading-tight text-[#fff3de] sm:text-5xl">
                    Cozy conversations, nostalgic flavors, and a night
                    mood that feels almost film-like.
                  </p>
                  <p className="mt-6 max-w-xl text-base leading-8 text-[#f1dcc2]/78 sm:text-lg">
                    Baithak Restro Cafe brings together open-air desi cafe
                    charm and a premium, cinematic finish — so every
                    detail feels warm, intimate, and unforgettable.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <Metric label="Mood" value="Warm & emotional" />
                  <Metric label="Best time" value="After dusk" />
                  <Metric label="For two" value="Approx ₹300" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ──── FOOD PREVIEW ──── */}
        <section
          id="menu"
          className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <SectionHeading
            eyebrow="Menu Preview"
            title="Comfort food with a cinematic glow."
            copy="A preview of the dishes that keep the table warm, the mood easy, and the night moving forward."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {dishes.map((dish, index) => (
              <GlowCard key={dish.name} delay={index * 0.08}>
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${dish.glow} opacity-80 blur-2xl`}
                />
                <div className="relative flex h-full flex-col justify-between rounded-[1.85rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="h-3 w-3 rounded-full bg-amber-200 shadow-[0_0_20px_rgba(255,201,116,0.7)]" />
                      <span className="text-[0.65rem] uppercase tracking-[0.4em] text-amber-100/38">
                        House favorite
                      </span>
                    </div>
                    <h3 className="mt-10 font-display text-3xl text-[#fff3e1]">
                      {dish.name}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#f0d8b7]/74">
                      {dish.description}
                    </p>
                  </div>

                  <div className="mt-12 flex items-end justify-between">
                    <div>
                      <p className="font-display text-2xl text-amber-200">
                        {dish.price}
                      </p>
                    </div>
                    <span className="text-2xl text-amber-100/35">
                      0{index + 1}
                    </span>
                  </div>
                </div>
              </GlowCard>
            ))}
          </div>

          {/* ──── FULL MENU ──── */}
          <motion.div
            className="mt-16"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(24,15,9,0.82),rgba(10,7,5,0.95))] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.42)] sm:p-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.46em] text-amber-100/45">
                    Full Menu
                  </p>
                  <h3 className="mt-2 font-display text-3xl text-[#fff3e0] sm:text-4xl">
                    Everything on the table.
                  </h3>
                </div>
                <div className="hidden h-16 w-16 items-center justify-center rounded-full border border-amber-100/10 bg-[radial-gradient(circle,rgba(255,210,140,0.72),rgba(199,122,32,0.15)_56%,transparent_72%)] shadow-[0_0_28px_rgba(255,177,73,0.18)] sm:flex">
                  <CupIcon />
                </div>
              </div>

              {/* Category Tabs */}
              <div className="mt-8 flex flex-wrap gap-2">
                {fullMenu.map((cat, i) => (
                  <button
                    key={cat.category}
                    onClick={() => setActiveMenuCategory(i)}
                    className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] transition duration-300 ${
                      activeMenuCategory === i
                        ? "border border-amber-200/30 bg-amber-200/15 text-amber-50"
                        : "border border-white/8 bg-white/5 text-amber-100/45 hover:bg-white/8 hover:text-amber-100/70"
                    }`}
                  >
                    {cat.category}
                  </button>
                ))}
              </div>

              {/* Menu Items Grid */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {fullMenu[activeMenuCategory].items.map((item) => (
                  <motion.div
                    key={item.name}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center justify-between rounded-xl border border-white/8 bg-white/4 px-5 py-4 backdrop-blur-sm transition duration-200 hover:border-amber-100/15 hover:bg-white/6"
                  >
                    <span className="text-sm text-[#f3dfc2]/85">
                      {item.name}
                    </span>
                    <span className="ml-4 font-display text-lg text-amber-200/90">
                      {item.price}
                    </span>
                  </motion.div>
                ))}
              </div>

              <p className="mt-6 text-center text-xs text-amber-100/30">
                Prices may vary. Digital payments accepted.
              </p>
            </div>
          </motion.div>
        </section>

        {/* ──── NIGHT VIBES / GALLERY ──── */}
        <section
          id="gallery"
          className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,5,3,0.82),rgba(20,13,9,0.96))]" />
          <motion.div
            className="absolute -left-24 top-16 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl"
            animate={{ y: [0, -25, 0], scale: [1, 1.05, 1] }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute right-[-8rem] top-1/2 h-[28rem] w-[28rem] rounded-full bg-orange-300/10 blur-3xl"
            animate={{ y: [0, 25, 0], scale: [1, 1.08, 1] }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Night Vibes"
              title="Fairy lights, silhouettes, and slow music in the air."
              copy="A deep evening ambience designed to feel immersive, social, and softly cinematic."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <motion.div
                className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.42)]"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,205,120,0.14),transparent_36%)]" />
                <div className="relative flex min-h-[360px] flex-col justify-between">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.42em] text-amber-100/42">
                    <span>Soft music</span>
                    <span>Low light</span>
                  </div>

                  {/* Music Visualizer */}
                  <div className="mt-8 flex items-end justify-center gap-2 px-2">
                    {[34, 58, 72, 46, 64, 82, 58, 38].map(
                      (height, index) => (
                        <motion.span
                          key={index}
                          className="w-3 rounded-full bg-gradient-to-t from-amber-500 via-amber-200 to-[#fff7ea] shadow-[0_0_22px_rgba(255,181,78,0.45)]"
                          style={{ height }}
                          animate={{
                            height: [
                              height,
                              height + 32,
                              height + 6,
                              height,
                            ],
                          }}
                          transition={{
                            duration: 1.8 + (index % 3) * 0.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.08,
                          }}
                        />
                      )
                    )}
                  </div>

                  <div className="mt-10 flex items-end justify-between gap-4">
                    <div className="relative h-40 w-56">
                      <SilhouetteGroup />
                    </div>
                    <div className="max-w-sm rounded-[1.4rem] border border-white/10 bg-black/20 p-4 backdrop-blur-xl">
                      <p className="text-xs uppercase tracking-[0.38em] text-amber-100/40">
                        After sunset
                      </p>
                      <p className="mt-3 text-base leading-7 text-[#f4e1c7]/82">
                        Fairy lights shimmer while the room moves at the
                        pace of conversation.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(30,19,12,0.76),rgba(11,7,5,0.92))] p-7 shadow-[0_30px_80px_rgba(0,0,0,0.42)] sm:p-10"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.95, ease: "easeOut" }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,189,94,0.1),transparent_52%)]" />
                <div className="relative space-y-8">
                  <p className="text-xs uppercase tracking-[0.45em] text-amber-100/45">
                    Immersive evening
                  </p>
                  <p className="font-display text-4xl leading-tight text-[#fff3df] sm:text-5xl">
                    The air glows, the tea steams, and the night feels
                    carefully composed.
                  </p>
                  <p className="max-w-xl text-base leading-8 text-[#f2dcc0]/78 sm:text-lg">
                    This is the kind of place where people lean back,
                    lower their voice, and stay a little longer than they
                    planned because the ambience makes leaving feel
                    optional.
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <NightNote
                      title="Ambient lights"
                      copy="Warm strings woven above wooden frames and bamboo beams."
                    />
                    <NightNote
                      title="Relaxed rhythm"
                      copy="A slow pulse of music, steam, friends, and laughter."
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Gallery row of images */}
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {[
                {
                  src: "/images/baithak-hero.png",
                  label: "The cozy entrance",
                },
                {
                  src: "/images/baithak-entrance.jpg",
                  label: "Warm bamboo lights",
                },
                {
                  src: "/images/baithak-atmosphere.png",
                  label: "Night hangout",
                },
              ].map((img, i) => (
                <motion.div
                  key={img.label}
                  className="group relative h-64 overflow-hidden rounded-2xl border border-white/10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.1,
                    ease: "easeOut",
                  }}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${img.src}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-amber-100/50">
                      {img.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ──── CONTACT ──── */}
        <section
          id="contact"
          className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
        >
          <div className="rounded-[2.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(24,15,9,0.88),rgba(10,7,5,0.95))] px-6 py-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:px-10 sm:py-12">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
              <div>
                <p className="text-xs uppercase tracking-[0.46em] text-amber-100/45">
                  Visit Us
                </p>
                <p className="mt-5 font-display text-4xl leading-tight text-[#fff4e1] sm:text-5xl">
                  One day these nights will become memories.
                </p>
                <p className="mt-5 max-w-2xl text-base leading-8 text-[#f2ddc2]/76 sm:text-lg">
                  Come find us after sunset — or any time the mood
                  strikes.
                </p>

                <div className="mt-8 space-y-4">
                  <ContactRow icon={<SocialPin />} label="Address">
                    78, Industrial Estate, Okhla Phase 3
                    <br />
                    Jamia Nagar, Okhla, New Delhi — 110020
                  </ContactRow>
                  <ContactRow icon={<PhoneIcon />} label="Phone">
                    <a
                      href="tel:+918826474926"
                      className="text-amber-200/90 transition hover:text-amber-100"
                    >
                      +91 88264 74926
                    </a>
                  </ContactRow>
                  <ContactRow icon={<ClockIcon />} label="Hours">
                    Opens at 8:30 AM — Late Night
                  </ContactRow>
                  <ContactRow icon={<CoinIcon />} label="Payment">
                    Cash &amp; Digital payments accepted
                  </ContactRow>
                </div>
              </div>

              <div className="flex flex-col items-start gap-6 lg:items-end lg:text-right">
                {/* Google Maps Embed */}
                <div className="w-full overflow-hidden rounded-2xl border border-white/10">
                  <iframe
                    title="Baithak Restro Cafe Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.3!2d77.2668!3d28.5499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDMzJzAwLjAiTiA3N8KwMTYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
                    width="100%"
                    height="220"
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <div className="flex items-center gap-3 text-amber-100/70">
                  <SocialIcon
                    label="Instagram"
                    href="https://instagram.com"
                  />
                  <SocialIcon
                    label="WhatsApp"
                    href="https://wa.me/918826474926"
                  />
                  <SocialIcon
                    label="Google Maps"
                    href="https://maps.google.com/?q=Baithak+Cafe+And+Restro+Okhla+Phase+3+New+Delhi"
                  />
                </div>
                <p className="max-w-sm text-sm leading-7 text-[#f1dcc3]/60">
                  A cinematic cafe experience for warm nights, nostalgic
                  conversations, and memory-making after dark.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ──── FOOTER ──── */}
      <footer className="border-t border-white/8 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-200/15 bg-[radial-gradient(circle_at_35%_35%,rgba(255,216,153,0.85),rgba(199,128,45,0.7)_45%,rgba(62,32,12,0.85)_100%)]">
                <span className="text-xs font-semibold tracking-[0.3em] text-[#201208]">
                  B
                </span>
              </div>
              <div className="text-xs uppercase tracking-[0.38em] text-amber-100/35">
                Baithak Restro Cafe
              </div>
            </div>
            <p className="font-display text-sm italic text-amber-100/30">
              "One day these nights will become memories."
            </p>
            <p className="text-[0.65rem] uppercase tracking-[0.3em] text-amber-100/25">
              Jamia Nagar, Okhla, New Delhi
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ──── Sub-Components ──── */

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <motion.div
      className="max-w-3xl"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <p className="text-xs uppercase tracking-[0.5em] text-amber-100/45">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-tight text-[#fff2df] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-8 text-[#efdbc1]/76 sm:text-lg">
        {copy}
      </p>
    </motion.div>
  );
}

function NavLink({ href, children }: { href: string; children: string }) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -2 }}
      className="relative rounded-full px-4 py-2 text-sm font-medium text-[#f8ead5]/72 transition duration-300 hover:text-white"
    >
      {children}
    </motion.a>
  );
}

function GlowCard({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      className="group relative min-h-[330px] [perspective:1200px]"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      whileHover={{ y: -8 }}
    >
      <motion.div
        className="relative h-full rounded-[1.85rem]"
        whileHover={{ rotateX: 8, rotateY: -8, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function FeatureCard({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      className="group relative min-h-[310px] [perspective:1200px]"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      whileHover={{ y: -8 }}
    >
      <motion.div
        className="relative h-full rounded-[1.75rem]"
        whileHover={{ rotateX: 6, rotateY: -6, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-lg">
      <p className="text-[0.65rem] uppercase tracking-[0.42em] text-amber-100/36">
        {label}
      </p>
      <p className="mt-3 font-display text-2xl text-[#fff1de]">{value}</p>
    </div>
  );
}

function HeroMicroPanel({
  title,
  copy,
}: {
  title: string;
  copy: string;
}) {
  return (
    <div className="rounded-[1.2rem] border border-white/10 bg-black/20 p-4 backdrop-blur-lg">
      <p className="text-[0.66rem] uppercase tracking-[0.42em] text-amber-100/38">
        {title}
      </p>
      <p className="mt-3 text-sm leading-7 text-[#f2ddc2]/74">{copy}</p>
    </div>
  );
}

function NightNote({ title, copy }: { title: string; copy: string }) {
  return (
    <div className="rounded-[1.35rem] border border-white/10 bg-white/5 p-5 backdrop-blur-lg">
      <p className="text-[0.66rem] uppercase tracking-[0.42em] text-amber-100/38">
        {title}
      </p>
      <p className="mt-3 text-sm leading-7 text-[#f1dbc2]/74">{copy}</p>
    </div>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber-100/12 bg-amber-100/5 text-amber-100/60">
        {icon}
      </div>
      <div>
        <p className="text-[0.65rem] uppercase tracking-[0.4em] text-amber-100/38">
          {label}
        </p>
        <p className="mt-1 text-sm leading-7 text-[#f2ddc2]/80">
          {children}
        </p>
      </div>
    </div>
  );
}

function SocialIcon({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ y: -3, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-100/12 bg-white/5 text-amber-100/75 shadow-[0_0_18px_rgba(255,180,78,0.18)] backdrop-blur-lg transition duration-300 hover:border-amber-100/25 hover:bg-amber-100/10 hover:text-white"
    >
      {label === "Instagram" ? (
        <SocialInstagram />
      ) : label === "WhatsApp" ? (
        <SocialChat />
      ) : (
        <SocialPin />
      )}
    </motion.a>
  );
}

function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,194,112,0.08),transparent_26%),radial-gradient(circle_at_20%_20%,rgba(255,136,54,0.08),transparent_18%),linear-gradient(180deg,rgba(7,4,3,1),rgba(11,7,5,1))]" />
      <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,transparent_96%,rgba(255,255,255,0.03)_100%)] opacity-20" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.12] [mask-image:radial-gradient(circle_at_center,black,transparent_82%)]" />
    </div>
  );
}

function SilhouetteGroup() {
  return (
    <div className="absolute inset-0 flex items-end justify-center gap-4">
      <div className="relative h-24 w-12">
        <div className="absolute left-1/2 top-0 h-10 w-10 -translate-x-1/2 rounded-full bg-black/80" />
        <div className="absolute bottom-0 left-1/2 h-16 w-8 -translate-x-1/2 rounded-t-[2rem] rounded-b-[1rem] bg-black/85" />
      </div>
      <div className="relative -mb-2 h-28 w-14">
        <div className="absolute left-1/2 top-0 h-11 w-11 -translate-x-1/2 rounded-full bg-black/82" />
        <div className="absolute bottom-0 left-1/2 h-20 w-9 -translate-x-1/2 rounded-t-[2rem] rounded-b-[1rem] bg-black/88" />
      </div>
      <div className="relative h-20 w-11">
        <div className="absolute left-1/2 top-0 h-9 w-9 -translate-x-1/2 rounded-full bg-black/78" />
        <div className="absolute bottom-0 left-1/2 h-14 w-7 -translate-x-1/2 rounded-t-[1.8rem] rounded-b-[0.9rem] bg-black/84" />
      </div>
    </div>
  );
}

/* ──── SVG Icons ──── */

function LanternIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-amber-100">
      <path d="M12 3v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M8 7h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M7 7c0 3 1.7 5 5 5s5-2 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M9 12h6l1 7H8l1-7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M12 17v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function CoinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-amber-100">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9.5 11h5a1.8 1.8 0 0 1 0 3.6H11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M12 7.5v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-amber-100">
      <path d="M16.5 15.5A7.5 7.5 0 1 1 8.5 4a6.2 6.2 0 0 0 8 11.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M18 6v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19.5 7.5h-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CupIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-amber-100">
      <path d="M7 9h10v5a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5V9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M17 10h1.4a2.1 2.1 0 0 1 0 4.2H17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M9 6c0 1 .8 1.2.8 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 5.6c0 1 .8 1.2.8 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M15 6c0 1 .8 1.2.8 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-amber-100">
      <path d="M9.5 11.5a2.3 2.3 0 1 0-4.6 0 2.3 2.3 0 0 0 4.6 0Z" stroke="currentColor" strokeWidth="1.7" />
      <path d="M19.1 11.5a2.3 2.3 0 1 0-4.6 0 2.3 2.3 0 0 0 4.6 0Z" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.5 18c.4-2.3 2-4 4.2-4s3.8 1.7 4.2 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M12.4 18c.4-2.1 1.8-3.5 3.6-3.5 1.7 0 3.2 1.4 3.6 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-amber-100">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-amber-100">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SocialInstagram() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <rect x="5" y="5" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="16.5" cy="7.5" r="0.9" fill="currentColor" />
    </svg>
  );
}

function SocialChat() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M6.5 18.5 5 22l3.9-1.4A8.3 8.3 0 1 0 6.5 18.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9.3 10.2c1.1 2.3 2.9 3.9 5.2 4.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function SocialPin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M12 21s5.5-4.7 5.5-10a5.5 5.5 0 1 0-11 0c0 5.3 5.5 10 5.5 10Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="1.9" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}
