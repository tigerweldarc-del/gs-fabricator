import {
  useState,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import {
  Building2,
  Factory,
  Warehouse,
  Layers,
  Wrench,
  Flame,
  Zap,
  Settings,
  Star,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  CheckCircle,
  Award,
  Clock,
  Users,
  Globe,
  Shield,
  Send,
  Instagram,
  Twitter,
  Linkedin,
  Facebook,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  "Home",
  "About Us",
  "Services",
  "Projects",
  "Industries",
  "Gallery",
  "Testimonials",
  "Contact",
];

const SERVICES = [
  {
    icon: Building2,
    title: "PEB Buildings",
    desc: "Pre-engineered building structures with precision engineering for industrial and commercial applications at scale.",
  },
  {
    icon: Factory,
    title: "Heavy Fabrication",
    desc: "Robust heavy steel fabrication for critical infrastructure, bridges, and large-scale industrial projects.",
  },
  {
    icon: Warehouse,
    title: "Industrial Sheds",
    desc: "Durable and spacious industrial sheds engineered for manufacturing, storage, and logistics operations.",
  },
  {
    icon: Layers,
    title: "Structural Steel Work",
    desc: "Complete structural steelwork solutions from design to erection for any scale of construction project.",
  },
  {
    icon: Wrench,
    title: "Pipe Fabrication",
    desc: "Precision pipe fabrication for process plants, oil & gas, petrochemical, and utility systems.",
  },
  {
    icon: Flame,
    title: "Welding Services",
    desc: "Certified welding operations — MIG, TIG, SMAW — meeting stringent quality and safety standards.",
  },
  {
    icon: Zap,
    title: "CNC Plasma Cutting",
    desc: "High-precision CNC plasma and laser cutting for complex profiles, plates, and custom steel components.",
  },
  {
    icon: Settings,
    title: "Custom Fabrication",
    desc: "Tailored fabrication solutions designed to exact specifications for unique and complex industrial requirements.",
  },
];

const WHY_CHOOSE = [
  {
    icon: Award,
    title: "10+ Years Experience",
    desc: "Over a decade delivering world-class steel fabrication across diverse industries pan India.",
  },
  {
    icon: Users,
    title: "Skilled Engineers",
    desc: "Certified engineers, welders, and project managers with deep domain expertise on every project.",
  },
  {
    icon: Shield,
    title: "Premium Quality",
    desc: "Every project adheres to stringent quality control — tested, inspected, and certified to ISO standards.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    desc: "Disciplined project management ensures we never compromise on your construction deadlines.",
  },
  {
    icon: Settings,
    title: "Advanced Machinery",
    desc: "State-of-the-art CNC machines, plasma cutters, and fabrication equipment for superior output.",
  },
  {
    icon: Globe,
    title: "Pan India Service",
    desc: "Operational presence across India with turnkey project delivery capabilities nationwide.",
  },
];

const PROJECTS = [
  {
    title: "Factory Building Complex",
    category: "Industrial Construction",
    img: "https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?w=800&h=600&fit=crop&auto=format",
    location: "Faridabad, Haryana",
    area: "80,000 sq ft",
  },
  {
    title: "Large-Scale Warehouse",
    category: "PEB Structure",
    img: "https://images.unsplash.com/photo-1694885169342-909981fb408a?w=800&h=600&fit=crop&auto=format",
    location: "Chennai, Tamil Nadu",
    area: "1,20,000 sq ft",
  },
  {
    title: "CNC Plasma Precision Work",
    category: "Steel Fabrication",
    img: "https://images.unsplash.com/photo-1735494033576-9c882e80504c?w=800&h=600&fit=crop&auto=format",
    location: "Ahmedabad, Gujarat",
    area: "Custom Components",
  },
  {
    title: "Industrial Plant Structure",
    category: "Structural Steel",
    img: "https://images.unsplash.com/photo-1474674556023-efef886fa147?w=800&h=600&fit=crop&auto=format",
    location: "Hyderabad, Telangana",
    area: "60,000 sq ft",
  },
];

const STATS = [
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 150, suffix: "+", label: "Happy Clients" },
  { value: 50, suffix: "+", label: "Expert Engineers" },
  { value: 10, suffix: "+", label: "Years Experience" },
];

const TESTIMONIALS = [
  {
    name: "Rajesh Mehta",
    role: "Managing Director, Mehta Industries",
    text: "G.S. Fabricators delivered our 50,000 sq ft factory structure two weeks ahead of schedule. The quality of their structural steel work is unmatched — we have already engaged them for our second facility.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format",
  },
  {
    name: "Priya Sharma",
    role: "CEO, Sharma Logistics",
    text: "Their PEB building expertise transformed our warehouse project completely. Professional team, precise execution, and outstanding post-delivery support. Highly recommend to any large-scale industrial client.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format",
  },
  {
    name: "Suresh Patel",
    role: "VP Projects, Patel Steel Corp",
    text: "We have been partnering with G.S. Fabricators for 6 years across 12 projects. Their consistent quality, competitive pricing, and technical depth make them our first choice for any fabrication requirement.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format",
  },
];

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useAnimatedCounter(
  target: number,
  duration: number,
  active: boolean,
) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration, active]);
  return value;
}

function useIntersection(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useIntersection();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
      style={{
        transitionDelay: visible ? `${delay}ms` : "0ms",
      }}
    >
      {children}
    </div>
  );
}

function StatCounter({
  stat,
  active,
  delay,
}: {
  stat: (typeof STATS)[0];
  active: boolean;
  delay: number;
}) {
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(t);
  }, [active, delay]);
  const value = useAnimatedCounter(stat.value, 2200, started);
  return (
    <div className="text-center">
      <div className="font-display font-black text-5xl lg:text-7xl text-white leading-none mb-3">
        {value}
        <span className="text-orange-500">{stat.suffix}</span>
      </div>
      <div className="text-gray-400 text-xs font-bold tracking-[0.2em] uppercase">
        {stat.label}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [statsActive, setStatsActive] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStatsActive(true);
      },
      { threshold: 0.4 },
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
  const [darkMode, setDarkMode] = useState(true); // default dark रखने के लिए true
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* ── NAV ───────────────────────────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo & Dark Mode Wrapper */}
            <div className="flex items-center gap-4 shrink-0">
              <a
                href="#home"
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-orange-500 rounded flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <span className="text-white font-black text-sm leading-none">
                    GS
                  </span>
                </div>
                <div className="leading-none">
                  <div className="text-white font-black text-base tracking-wider leading-tight">
                    G.S. FABRICATORS
                  </div>
                  <div className="text-orange-400 text-[9px] font-bold tracking-[0.18em] uppercase">
                    Steel Structures & PEB
                  </div>
                </div>
              </a>

              {/* Mode Toggle Button */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all flex items-center gap-2 text-sm font-medium"
              >
                {darkMode ? "☀️ Light" : "🌙 Dark"}
              </button>
            </div>

            {/* Desktop links */}
            <div className="hidden xl:flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-gray-300 hover:text-orange-400 text-xs font-semibold tracking-wide uppercase transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <a
              href="#contact"
              className="hidden xl:inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded text-xs font-black tracking-widest uppercase transition-all duration-200 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-px shrink-0"
            >
              GET FREE QUOTE
            </a>

            {/* Mobile toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="xl:hidden text-white p-2 hover:text-orange-400 transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* BG image */}
        <div
          className="absolute inset-0 bg-[#06101a] bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?w=1920&h=1080&fit=crop&auto=format")',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#ADD8E6]/97 via-[#ADD8E6]/75 to-[#ADD8E6]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#ADD8E6] via-transparent to-transparent" />
        </div>

        {/* Left accent stripe */}
        <div className="absolute top-0 left-0 w-[3px] h-full bg-gradient-to-b from-transparent via-orange-500 to-transparent opacity-70" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <div className="max-w-4xl">
            {/* Pill */}
            <div className="inline-flex items-center gap-2.5 bg-orange-500/10 border border-orange-500/25 rounded-full px-4 py-1.5 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              <span className="text-orange-400 text-[10px] font-black tracking-[0.25em] uppercase">
                Premium Industrial Fabrication
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display font-black text-[clamp(3rem,9vw,7rem)] text-white leading-[0.9] tracking-tight mb-7 text-[96px]">
              FABRICATION {""}
              <span className="text-orange-500">STRONGER</span>
              <br />
              STRUCTURES
              <br />
              <span className="text-white/40"></span>
            </h1>

            {/* Subheading */}
            <p className="text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl text-[#595d69]">
              Experts in PEB Buildings, Heavy Steel Fabrication,
              Industrial Structures &amp; Custom Engineering
              Solutions. Trusted by 150+ clients across India.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded text-sm font-black tracking-widest uppercase transition-all duration-200 shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5"
              >
                GET FREE QUOTE <ArrowRight size={16} />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/25 text-white px-8 py-4 rounded text-sm font-black tracking-widest uppercase transition-all duration-200 backdrop-blur-sm"
              >
                VIEW PROJECTS <ArrowRight size={16} />
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 pt-7 border-t border-white/10">
              {[
                "ISO Certified",
                "Pan India Service",
                "10+ Years Experience",
                "500+ Projects",
              ].map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-2"
                >
                  <CheckCircle
                    size={14}
                    className="text-orange-500 shrink-0"
                  />
                  <span className="text-gray-400 text-xs font-semibold">
                    {b}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 animate-bounce">
          <span className="text-white-600 text-[15px] font-bold tracking-[0.2em] uppercase">
            Scroll
          </span>
          <ChevronDown size={20} className="text-white-600" />
        </div>
      </section>

      {/* ── ORANGE BAND ───────────────────────────────────────────────────── */}
      <div className="bg-orange-500 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-orange-400/30">
            {[
              "500+ Projects Delivered",
              "150+ Happy Clients",
              "50+ Expert Engineers",
              "Pan India Presence",
            ].map((item) => (
              <div key={item} className="text-center py-1">
                <span className="font-display font-black text-white text-base lg:text-lg tracking-wide">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── SERVICES ──────────────────────────────────────────────────────── */}
      <section
        id="services"
        className="py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
              <span className="text-orange-400 text-[10px] font-black tracking-[0.25em] uppercase">
                What We Do
              </span>
            </div>
            <h2 className="font-display font-black text-4xl lg:text-6xl text-white tracking-tight mb-4">
              OUR{" "}
              <span className="text-orange-500">EXPERTISE</span>
            </h2>
            <p className="text-gray-400 text-base lg:text-lg max-w-2xl mx-auto">
              From PEB buildings to precision CNC cutting — we
              deliver end-to-end fabrication solutions
              engineered for durability and performance.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service, i) => {
              const Icon = service.icon;
              return (
                <FadeIn key={i} delay={i * 60}>
                  <div className="group bg-card border border-border rounded-xl p-6 hover:border-orange-500/35 hover:bg-[#1a2d45] transition-all duration-300 hover:-translate-y-1.5 h-full cursor-default">
                    <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-500/20 transition-colors duration-300">
                      <Icon
                        size={22}
                        className="text-orange-500"
                      />
                    </div>
                    <h3 className="text-white font-bold text-sm mb-2 tracking-wide">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-xs leading-relaxed">
                      {service.desc}
                    </p>
                    <div className="mt-5 flex items-center gap-1 text-orange-500 text-[10px] font-black tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      LEARN MORE <ArrowRight size={11} />
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────────────── */}
      <section id="about-us" className="py-24 bg-[#0a1525]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image column */}
            <FadeIn>
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden bg-card aspect-[4/3] shadow-2xl shadow-black/40">
                  <img
                    src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&h=600&fit=crop&auto=format"
                    alt="Skilled welder working at G.S. Fabricators facility"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1525]/70 to-transparent" />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-6 -right-6 bg-orange-500 rounded-xl p-5 shadow-2xl shadow-orange-500/40">
                  <div className="font-display font-black text-white text-3xl leading-none">
                    10+
                  </div>
                  <div className="text-orange-100 text-[10px] font-bold tracking-widest uppercase mt-1">
                    YEARS OF
                    <br />
                    EXCELLENCE
                  </div>
                </div>
                {/* ISO badge */}
                <div className="absolute -top-4 -left-4 bg-card border border-orange-500/30 rounded-xl p-3 shadow-xl">
                  <Shield
                    size={18}
                    className="text-orange-500 mb-1"
                  />
                  <div className="text-white text-xs font-black leading-none">
                    ISO
                  </div>
                  <div className="text-gray-500 text-[9px] font-semibold mt-0.5">
                    CERTIFIED
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Content column */}
            <FadeIn delay={150}>
              <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
                <span className="text-orange-400 text-[10px] font-black tracking-[0.25em] uppercase">
                  Why Choose Us
                </span>
              </div>
              <h2 className="font-display font-black text-4xl lg:text-6xl text-white tracking-tight mb-5 leading-[0.95]">
                PRECISION MEETS
                <br />
                <span className="text-orange-500">
                  EXCELLENCE
                </span>
              </h2>
              <p className="text-gray-400 text-sm lg:text-base leading-relaxed mb-8">
                With a decade of hands-on experience and a team
                of certified engineers, G.S. Fabricators has
                earned the trust of industrial leaders across
                India. We combine advanced machinery with
                skilled craftsmanship to deliver structures that
                stand the test of time.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WHY_CHOOSE.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-start gap-3"
                    >
                      <div className="w-9 h-9 bg-orange-500/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border border-orange-500/10">
                        <Icon
                          size={16}
                          className="text-orange-500"
                        />
                      </div>
                      <div>
                        <div className="text-white font-bold text-xs tracking-wide mb-0.5">
                          {item.title}
                        </div>
                        <div className="text-gray-500 text-xs leading-relaxed">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ──────────────────────────────────────────────────────── */}
      <section
        id="projects"
        className="py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
              <span className="text-orange-400 text-[10px] font-black tracking-[0.25em] uppercase">
                Our Work
              </span>
            </div>
            <h2 className="font-display font-black text-4xl lg:text-6xl text-white tracking-tight mb-4">
              FEATURED{" "}
              <span className="text-orange-500">PROJECTS</span>
            </h2>
            <p className="text-gray-400 text-base lg:text-lg max-w-2xl mx-auto">
              Each project reflects our commitment to structural
              integrity, precision craftsmanship, and on-time
              delivery across India.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROJECTS.map((project, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="group relative rounded-xl overflow-hidden bg-card aspect-[3/4] cursor-pointer shadow-xl shadow-black/30">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />
                  <div className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/8 transition-colors duration-500" />

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="text-orange-400 text-[9px] font-black tracking-[0.2em] uppercase mb-1.5">
                      {project.category}
                    </div>
                    <h3 className="font-display text-white font-black text-lg leading-tight mb-2">
                      {project.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-gray-400 text-[10px]">
                        <MapPin size={10} />
                        {project.location}
                      </div>
                      <div className="text-gray-500 text-[10px] font-semibold">
                        {project.area}
                      </div>
                    </div>
                  </div>

                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/40">
                      <ArrowRight
                        size={14}
                        className="text-white"
                      />
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="text-center mt-10">
            <button className="inline-flex items-center gap-2 border border-border hover:border-orange-500/30 text-gray-400 hover:text-white px-8 py-3.5 rounded-lg text-xs font-black tracking-widest uppercase transition-all duration-200">
              VIEW ALL PROJECTS <ArrowRight size={14} />
            </button>
          </FadeIn>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────────────── */}
      <div
        ref={statsRef}
        className="py-20 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #060e1a 0%, #152338 50%, #060e1a 100%)",
        }}
      >
        {/* Decorative lines */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(249,115,22,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.4) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-4">
            {STATS.map((stat, i) => (
              <StatCounter
                key={i}
                stat={stat}
                active={statsActive}
                delay={i * 150}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── TESTIMONIALS ──────────────────────────────────────────────────── */}
      <section id="testimonials" className="py-24 bg-[#0a1525]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
              <span className="text-orange-400 text-[10px] font-black tracking-[0.25em] uppercase">
                Client Feedback
              </span>
            </div>
            <h2 className="font-display font-black text-4xl lg:text-6xl text-white tracking-tight mb-4">
              WHAT CLIENTS{" "}
              <span className="text-orange-500">SAY</span>
            </h2>
            <p className="text-gray-400 text-base lg:text-lg max-w-xl mx-auto">
              Trusted by industry leaders across India for over
              a decade of consistent, quality delivery.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="bg-card border border-border rounded-xl p-6 hover:border-orange-500/20 transition-all duration-300 h-full flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map(
                      (_, j) => (
                        <Star
                          key={j}
                          size={13}
                          className="text-orange-500 fill-orange-500"
                        />
                      ),
                    )}
                  </div>
                  {/* Quote mark */}
                  <div className="font-display font-black text-orange-500/25 text-6xl leading-none mb-2 select-none">
                    "
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1 mb-6">
                    {t.text}
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-border">
                    <img
                      src={t.img}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover bg-[#1e3352] shrink-0"
                    />
                    <div>
                      <div className="text-white font-bold text-sm">
                        {t.name}
                      </div>
                      <div className="text-gray-500 text-xs mt-0.5">
                        {t.role}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ───────────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
              <span className="text-orange-400 text-[10px] font-black tracking-[0.25em] uppercase">
                Get In Touch
              </span>
            </div>
            <h2 className="font-display font-black text-4xl lg:text-6xl text-white tracking-tight mb-4">
              START YOUR{" "}
              <span className="text-orange-500">PROJECT</span>
            </h2>
            <p className="text-gray-400 text-base lg:text-lg max-w-2xl mx-auto">
              Get a free consultation and quote from our
              engineering team. We respond within 24 hours.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Form */}
            <FadeIn className="lg:col-span-3">
              {submitted ? (
                <div className="bg-card border border-green-500/20 rounded-xl p-14 text-center">
                  <CheckCircle
                    size={48}
                    className="text-green-500 mx-auto mb-4"
                  />
                  <h3 className="font-display font-black text-white text-3xl mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Thank you for reaching out. Our engineering
                    team will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-card border border-border rounded-xl p-8 space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-gray-500 text-[10px] font-black tracking-widest uppercase block mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            name: e.target.value,
                          })
                        }
                        placeholder="Your full name"
                        className="w-full bg-[#0d1b2a] border border-border rounded-lg px-4 py-3 text-white text-sm placeholder-gray-700 focus:outline-none focus:border-orange-500/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-gray-500 text-[10px] font-black tracking-widest uppercase block mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            email: e.target.value,
                          })
                        }
                        placeholder="you@company.com"
                        className="w-full bg-[#0d1b2a] border border-border rounded-lg px-4 py-3 text-white text-sm placeholder-gray-700 focus:outline-none focus:border-orange-500/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-gray-500 text-[10px] font-black tracking-widest uppercase block mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            phone: e.target.value,
                          })
                        }
                        placeholder="+91 95182 41521"
                        className="w-full bg-[#0d1b2a] border border-border rounded-lg px-4 py-3 text-white text-sm placeholder-gray-700 focus:outline-none focus:border-orange-500/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-gray-500 text-[10px] font-black tracking-widest uppercase block mb-2">
                        Service Required
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            service: e.target.value,
                          })
                        }
                        className="w-full bg-[#0d1b2a] border border-border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500/50 transition-colors"
                      >
                        <option value="">
                          Select a service
                        </option>
                        {SERVICES.map((s) => (
                          <option key={s.title} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-500 text-[10px] font-black tracking-widest uppercase block mb-2">
                      Project Details *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          message: e.target.value,
                        })
                      }
                      placeholder="Tell us about your project requirements, location, approximate area, and timeline..."
                      className="w-full bg-[#0d1b2a] border border-border rounded-lg px-4 py-3 text-white text-sm placeholder-gray-700 focus:outline-none focus:border-orange-500/50 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg font-black text-xs tracking-widest uppercase transition-all duration-200 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 flex items-center justify-center gap-2"
                  >
                    SEND MESSAGE <Send size={15} />
                  </button>
                </form>
              )}
            </FadeIn>

            {/* Contact info + map */}
            <FadeIn
              delay={150}
              className="lg:col-span-2 space-y-4"
            >
              {[
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+91 95182 41521",
                  sub: "Mon–Sat, 9 AM to 6 PM IST",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: "Rajkumarraju111@gmail.com",
                  sub: "We respond within 24 hours",
                },
                {
                  icon: MapPin,
                  label: "Office Address",
                  value: "",
                  sub: "Faridabad, Haryana — 121004",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="bg-card border border-border rounded-xl p-5 flex items-start gap-4 hover:border-orange-500/20 transition-colors duration-200"
                  >
                    <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center shrink-0">
                      <Icon
                        size={17}
                        className="text-orange-500"
                      />
                    </div>
                    <div>
                      <div className="text-gray-600 text-[9px] font-black tracking-widest uppercase mb-0.5">
                        {item.label}
                      </div>
                      <div className="text-white font-bold text-sm">
                        {item.value}
                      </div>
                      <div className="text-gray-500 text-xs mt-0.5">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Map placeholder */}
              <div className="bg-card border border-border rounded-xl overflow-hidden aspect-video relative">
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center mb-3 border border-orange-500/30">
                    <MapPin
                      size={20}
                      className="text-orange-500"
                    />
                  </div>
                  <span className="text-white font-bold text-sm mb-0.5">
                    G.S. Fabricators
                  </span>
                  <span className="text-gray-500 text-xs mb-3">
                    Faridabad, Haryana
                  </span>
                  <a
                    href="https://maps.app.goo.gl/4YTiqn8VdDTWBH2t6"
                    className="bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 text-orange-400 text-[10px] font-black tracking-widest uppercase px-4 py-2 rounded-lg transition-colors duration-200"
                  >
                    OPEN IN GOOGLE MAPS
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="bg-[#06101a] border-t border-border pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 bg-orange-500 rounded flex items-center justify-center shadow-lg shadow-orange-500/20">
                  <span className="text-white font-black text-sm">
                    GS
                  </span>
                </div>
                <div className="leading-tight">
                  <div className="text-white font-black text-sm tracking-wider">
                    G.S. FABRICATORS
                  </div>
                  <div className="text-orange-400 text-[9px] font-bold tracking-[0.15em] uppercase">
                    Structures & PEB
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-xs leading-relaxed mb-5">
                Leading manufacturer of industrial fabrication,
                PEB structures, and heavy steel solutions.
                Building stronger structures since 2014.
              </p>
              <div className="flex gap-2">
                {[Facebook, Instagram, Linkedin, Twitter].map(
                  (Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-8 h-8 bg-card hover:bg-orange-500 border border-border hover:border-orange-500 rounded flex items-center justify-center transition-all duration-200 group"
                    >
                      <Icon
                        size={13}
                        className="text-gray-500 group-hover:text-white transition-colors"
                      />
                    </a>
                  ),
                )}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-black text-xs tracking-widest uppercase mb-5">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-gray-600 hover:text-orange-400 text-xs transition-colors flex items-center gap-1.5"
                    >
                      <ChevronRight
                        size={11}
                        className="text-gray-700"
                      />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-black text-xs tracking-widest uppercase mb-5">
                Our Services
              </h4>
              <ul className="space-y-2.5">
                {SERVICES.map((s) => (
                  <li key={s.title}>
                    <a
                      href="#services"
                      className="text-gray-600 hover:text-orange-400 text-xs transition-colors flex items-center gap-1.5"
                    >
                      <ChevronRight
                        size={11}
                        className="text-gray-700"
                      />
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-black text-xs tracking-widest uppercase mb-5">
                Contact Us
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    size={13}
                    className="text-orange-500 mt-0.5 shrink-0"
                  />
                  <span className="text-gray-600 text-xs leading-relaxed">
                    NH-19 Delhi Agra Road, Near Johar Petrol
                    Pump, Sikri, Faridabad, Haryana 121004
                    <br />
                    Faridabad, Haryana — 121004
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone
                    size={13}
                    className="text-orange-500 shrink-0"
                  />
                  <span className="text-gray-600 text-xs">
                    +91 95182 41521
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail
                    size={13}
                    className="text-orange-500 shrink-0"
                  />
                  <span className="text-gray-600 text-xs">
                    Rajkumarraju111@gmail.com
                  </span>
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 bg-card border border-orange-500/20 rounded-lg px-3 py-2">
                <Shield size={13} className="text-orange-500" />
                <span className="text-gray-400 text-[10px] font-bold">
                  ISO 9001:2015 Certified
                </span>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-700 text-xs">
              © 2024 G.S. Fabricators. All rights reserved.
            </p>
            <div className="flex gap-6">
              {[
                "Privacy Policy",
                "Terms of Service",
                "Sitemap",
              ].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-gray-700 hover:text-gray-400 text-xs transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}