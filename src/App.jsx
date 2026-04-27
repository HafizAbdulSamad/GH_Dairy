import React, { useState, useEffect, useContext, createContext, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

const { 
  ShoppingBag, 
  Star, 
  Menu, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  Leaf, 
  Wind, 
  Droplets, 
  MapPin, 
  Award, 
  Clock, 
  Mail, 
  ShieldCheck, 
  Globe 
} = LucideIcons;

// --- UNIQUE BRANDING ---
const BRAND_NAME = "GH DAIRY PRODUCTS";

const COLORS = {
  bg: '#1A2421',       
  accent: '#2D3A35',   
  gold: '#C5A059',     
  text: '#D9C5A3'      
};

const PRODUCTS = [
  { id: 1, name: 'Premium Cave Cheddar', price: 24, image: '🧀', desc: 'GH Dairy ka mashhoor 24-month aged cheddar.' },
  { id: 2, name: 'Pure Jersey Milk', price: 12, image: '🥛', desc: 'Taaza aur garha A2 protein doodh.' },
  { id: 3, name: 'Farm Fresh Butter', price: 15, image: '🧈', desc: 'Traditional tareeqon se bana makhann.' },
  { id: 4, name: 'Velvet Greek Yogurt', price: 10, image: '🥣', desc: 'Malaidaar aur garha dahi.' },
  { id: 5, name: 'Truffle Cheese', price: 35, image: '⚪', desc: 'Premium quality truffles ke saath.' },
  { id: 6, name: 'Organic Cream', price: 18, image: '🍶', desc: 'Meethas aur garhay pan ka perfect balance.' },
];

const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => setCart(prev => prev.map(item => 
    item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
  ));

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));
  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.qty), 0), [cart]);

  return (
    <AppContext.Provider value={{ 
      currentPage, setCurrentPage, 
      cart, addToCart, removeFromCart, updateQty, cartTotal,
      isLoaded
    }}>
      {children}
    </AppContext.Provider>
  );
};

const LuxuryButton = ({ children, onClick, variant = "gold", className = "" }) => {
  const styles = {
    gold: `bg-[#C5A059] text-[#1A2421] hover:bg-[#D9C5A3]`,
    outline: `border-2 border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-[#1A2421]`,
  };
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`px-10 py-4 rounded-none font-serif font-bold tracking-widest transition-all uppercase text-sm ${styles[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

const Navbar = () => {
  const { setCurrentPage, cart, currentPage } = useContext(AppContext);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Home', 'Shop', 'Process', 'Sustainability', 'About', 'Contact'];

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center transition-all duration-500 ${
        scrolled ? 'bg-[#1A2421]/95 backdrop-blur-md border-b border-[#C5A059]/20 py-4' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center gap-12">
        <h1 onClick={() => setCurrentPage('home')} className="text-2xl md:text-3xl font-serif font-black text-[#C5A059] cursor-pointer tracking-tighter">
          {BRAND_NAME}
        </h1>
        <div className="hidden lg:flex gap-6">
          {links.map(l => (
            <button 
              key={l}
              onClick={() => setCurrentPage(l.toLowerCase())}
              className={`text-[10px] tracking-[0.2em] uppercase font-bold text-[#D9C5A3] hover:text-[#C5A059] transition-colors ${currentPage === l.toLowerCase() ? 'text-[#C5A059]' : ''}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-6 text-[#D9C5A3]">
        <div className="relative cursor-pointer hover:text-[#C5A059]" onClick={() => setCurrentPage('cart')}>
          <ShoppingBag size={20} />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#C5A059] text-[#1A2421] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {cart.length}
            </span>
          )}
        </div>
        <Menu className="lg:hidden cursor-pointer" onClick={() => setMobileMenuOpen(true)} />
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-[#1A2421] z-[60] p-10 flex flex-col items-center justify-center gap-8"
          >
            <X className="absolute top-8 right-8 text-[#C5A059] cursor-pointer" size={32} onClick={() => setMobileMenuOpen(false)} />
            {links.map(l => (
              <button 
                key={l}
                onClick={() => { setCurrentPage(l.toLowerCase()); setMobileMenuOpen(false); }}
                className="text-4xl font-serif text-[#D9C5A3] hover:text-[#C5A059]"
              >
                {l}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Home = () => {
  const { setCurrentPage } = useContext(AppContext);
  return (
    <div className="pt-20">
      <section className="min-h-screen flex flex-col justify-center px-10 md:px-20 bg-[#1A2421]">
        <div className="max-w-4xl space-y-8">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-9xl font-serif leading-[0.9] text-[#D9C5A3]"
          >
            Pure <br /> <span className="text-[#C5A059] italic">Freshness.</span>
          </motion.h1>
          <p className="text-[#D9C5A3]/60 text-xl font-light max-w-xl">
            GH Dairy Products: Jahan quality aur sehat ka mel hota hai. Hamari shaan, hamara taaza doodh.
          </p>
          <div className="flex gap-6">
            <LuxuryButton onClick={() => setCurrentPage('shop')}>Abhi Khareedein</LuxuryButton>
            <LuxuryButton variant="outline" onClick={() => setCurrentPage('about')}>Hamari Kahani</LuxuryButton>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-[#2D3A35] grid grid-cols-1 md:grid-cols-3 gap-10 px-10">
        <div className="text-center space-y-4">
          <Award className="mx-auto text-[#C5A059]" size={40} />
          <h3 className="text-[#D9C5A3] font-serif text-2xl">Aala Meyar</h3>
          <p className="text-[#D9C5A3]/50 text-sm">International standards ke mutabiq quality.</p>
        </div>
        <div className="text-center space-y-4 border-x border-[#C5A059]/20">
          <Leaf className="mx-auto text-[#C5A059]" size={40} />
          <h3 className="text-[#D9C5A3] font-serif text-2xl">100% Khalis</h3>
          <p className="text-[#D9C5A3]/50 text-sm">Bina kisi chemical aur milawat ke.</p>
        </div>
        <div className="text-center space-y-4">
          <Clock className="mx-auto text-[#C5A059]" size={40} />
          <h3 className="text-[#D9C5A3] font-serif text-2xl">Taaza Delivery</h3>
          <p className="text-[#D9C5A3]/50 text-sm">Farms se seedha apke ghar tak har roz.</p>
        </div>
      </section>
    </div>
  );
};

const Shop = () => {
  const { addToCart } = useContext(AppContext);
  return (
    <section className="pt-40 min-h-screen px-10 pb-20 bg-[#1A2421]">
      <h2 className="text-5xl font-serif text-[#C5A059] mb-16 text-center">Hamari Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {PRODUCTS.map(p => (
          <div key={p.id} className="bg-[#2D3A35] p-10 border border-[#C5A059]/10 group flex flex-col items-center hover:border-[#C5A059]/40 transition-colors">
            <div className="text-9xl mb-8 group-hover:scale-110 transition-transform duration-500">{p.image}</div>
            <h3 className="text-2xl font-serif text-[#D9C5A3] mb-2">{p.name}</h3>
            <p className="text-[#D9C5A3]/40 text-sm text-center mb-4">{p.desc}</p>
            <p className="text-[#C5A059] font-bold text-xl mb-6">${p.price}.00</p>
            <LuxuryButton className="w-full" onClick={() => addToCart(p)}>Basket mein Dalein</LuxuryButton>
          </div>
        ))}
      </div>
    </section>
  );
};

const ProcessPage = () => (
  <section className="pt-40 px-10 pb-20 bg-[#1A2421] min-h-screen max-w-6xl mx-auto">
    <div className="text-center mb-20 space-y-4">
      <Clock className="mx-auto text-[#C5A059]" size={60} />
      <h2 className="text-6xl font-serif text-[#D9C5A3]">Kamal Ka Safar</h2>
      <p className="text-[#C5A059] tracking-widest uppercase text-xs font-bold">Hamara Process</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
      <div className="space-y-6">
        <h3 className="text-4xl font-serif text-[#C5A059]">01. Tehqeeq aur Intekhab</h3>
        <p className="text-[#D9C5A3]/70 leading-relaxed text-lg">
          GH Dairy mein hum behtreen nasl ki gaayon ka intekhab karte hain jo qudrati ghaas par pali hoti hain.
        </p>
      </div>
      <div className="bg-[#2D3A35] h-64 border border-[#C5A059]/20 flex items-center justify-center text-5xl italic font-serif text-[#C5A059]/10">Quality</div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
      <div className="bg-[#2D3A35] h-64 border border-[#C5A059]/20 flex items-center justify-center text-5xl italic font-serif text-[#C5A059]/10 order-2 md:order-1">Hygienic</div>
      <div className="space-y-6 order-1 md:order-2">
        <h3 className="text-4xl font-serif text-[#C5A059]">02. Packaging</h3>
        <p className="text-[#D9C5A3]/70 leading-relaxed text-lg">
          Hum bilkul hygienic tareeqay se packaging karte hain taake doodh ki tazgi aur maza mehfooz rahe.
        </p>
      </div>
    </div>
  </section>
);

const AboutPage = () => (
  <section className="pt-40 px-10 pb-20 bg-[#1A2421] min-h-screen">
    <div className="max-w-4xl mx-auto text-center space-y-12">
      <Globe className="mx-auto text-[#C5A059]" size={50} />
      <h2 className="text-5xl font-serif text-[#D9C5A3]">GH Dairy Products Heritage</h2>
      <div className="space-y-8 text-[#D9C5A3]/70 text-xl leading-loose font-light">
        <p>
          GH Dairy ka maqsad awam tak khalish doodh aur dairy products pohanchana hai. Hamari buniyad sachaai aur behtreen khidmat par hai.
        </p>
        <p>
          Hum sirf aik karobar nahi, aik khandan hain jo apki sehat ka khayal rakhta hai.
        </p>
      </div>
    </div>
  </section>
);

const ContactPage = () => (
  <section className="pt-40 px-10 pb-20 bg-[#1A2421] min-h-screen">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
      <div className="space-y-10">
        <h2 className="text-6xl font-serif text-[#D9C5A3]">Raabta <br /> <span className="text-[#C5A059]">Karein.</span></h2>
        <p className="text-[#D9C5A3]/50 text-xl">Hamare bare mein mazeed janne ke liye ya order dene ke liye message karein.</p>
        <div className="space-y-6">
          <div className="flex items-center gap-4 text-[#D9C5A3]">
            <Mail className="text-[#C5A059]" />
            <span>info@ghdairy.com</span>
          </div>
          <div className="flex items-center gap-4 text-[#D9C5A3]">
            <MapPin className="text-[#C5A059]" />
            <span>Main Market, Lahore, Pakistan</span>
          </div>
        </div>
      </div>
      <div className="bg-[#2D3A35] p-10 border border-[#C5A059]/20 space-y-6">
        <input type="text" placeholder="Aapka Naam" className="w-full bg-[#1A2421] border border-[#C5A059]/10 p-4 text-[#D9C5A3] outline-none" />
        <input type="email" placeholder="Email" className="w-full bg-[#1A2421] border border-[#C5A059]/10 p-4 text-[#D9C5A3] outline-none" />
        <textarea placeholder="Message" rows="4" className="w-full bg-[#1A2421] border border-[#C5A059]/10 p-4 text-[#D9C5A3] outline-none"></textarea>
        <LuxuryButton className="w-full">Bhej Dein</LuxuryButton>
      </div>
    </div>
  </section>
);

const Cart = () => {
  const { cart, updateQty, removeFromCart, cartTotal, setCurrentPage } = useContext(AppContext);
  return (
    <section className="pt-40 min-h-screen px-10 bg-[#1A2421]">
      <h2 className="text-5xl font-serif text-[#C5A059] mb-12">Aapki Basket</h2>
      {cart.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-[#D9C5A3]/40 text-2xl mb-10">Basket khali hai.</p>
          <LuxuryButton onClick={() => setCurrentPage('shop')}>Khareedari Karein</LuxuryButton>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 max-w-7xl mx-auto">
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={item.id} className="bg-[#2D3A35] p-8 border border-[#C5A059]/10 flex items-center justify-between text-[#D9C5A3]">
                <div className="text-5xl">{item.image}</div>
                <div className="flex-1 px-8 font-serif text-2xl">{item.name}</div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-4">
                    <Minus className="cursor-pointer hover:text-[#C5A059]" size={16} onClick={() => updateQty(item.id, -1)} />
                    <span className="font-bold">{item.qty}</span>
                    <Plus className="cursor-pointer hover:text-[#C5A059]" size={16} onClick={() => updateQty(item.id, 1)} />
                  </div>
                  <div className="font-bold text-[#C5A059]">${item.price * item.qty}</div>
                  <Trash2 className="text-red-900 cursor-pointer" onClick={() => removeFromCart(item.id)} />
                </div>
              </div>
            ))}
          </div>
          <div className="bg-[#2D3A35] p-10 border border-[#C5A059]/20 h-fit text-[#D9C5A3]">
            <h3 className="text-xl font-serif mb-6 uppercase tracking-widest text-[#C5A059]">Total Bill</h3>
            <div className="text-5xl font-serif text-[#C5A059] mb-10">${cartTotal}.00</div>
            <LuxuryButton className="w-full">Order Confirm Karein</LuxuryButton>
          </div>
        </div>
      )}
    </section>
  );
};

const App = () => {
  const { currentPage, isLoaded } = useContext(AppContext);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home />;
      case 'shop': return <Shop />;
      case 'cart': return <Cart />;
      case 'process': return <ProcessPage />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-[#1A2421] selection:bg-[#C5A059] selection:text-[#1A2421]">
      <AnimatePresence>
        {!isLoaded && (
          <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-[#1A2421] flex items-center justify-center">
            <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5 }} className="text-[#C5A059] text-3xl font-serif">
              {BRAND_NAME}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />
      <main>
        <AnimatePresence mode="wait">
          <motion.div key={currentPage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-[#1A2421] border-t border-[#C5A059]/10 py-10 px-10 text-center text-[#D9C5A3]/50">
        <h2 className="text-2xl font-serif text-[#C5A059] mb-4">{BRAND_NAME}</h2>
        <p className="text-sm">© 2024 Sab haq mehfooz hain. Behtreen Quality hamara wada.</p>
      </footer>
    </div>
  );
};

export default function Root() {
  return (
    <AppProvider>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Montserrat:wght@300;400;700&display=swap');
        body { margin: 0; background-color: #1A2421; color: #D9C5A3; font-family: 'Montserrat', sans-serif; }
        .font-serif { font-family: 'Playfair Display', serif; }
      `}</style>
      <App />
    </AppProvider>
  );
}