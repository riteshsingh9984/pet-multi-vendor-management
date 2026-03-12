import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ToastProvider, useToast } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { PawPrint, Bell, LogOut, User as UserIcon, ShoppingBag, Plus, Play, CheckCircle, HeartPulse, ShieldCheck, Stethoscope, MapPin, Phone, Mail, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import heroBg from './assets/hero-bg.png';
import SweenyAI from './components/SweenyAI';

function Header() {
  const { addToast } = useToast();
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [locationCity, setLocationCity] = useState('Select City / Pincode');

  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (user) {
      fetchNotifications();
    } else {
      setNotifications([]);
      setShowNotifications(false);
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const res = await fetch(`http://localhost:8080/api/notifications/user/${user.id}`);
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
      }
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
    }
  };

  const markAsRead = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/notifications/${id}/read`, { method: 'PUT' });
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } catch (err) {
      console.error("Failed to mark as read:", err);
    }
  };

  const markAllRead = () => {
    notifications.filter(n => !n.read).forEach(n => markAsRead(n.id));
  };

  const unseenCount = notifications.filter(n => !n.read).length;

  const isHome = location.pathname === '/';
  const headerMode = !isHome ? 'normal' : isScrolled ? 'scrolled' : 'transparent';

  const isDarkBg = headerMode === 'transparent' || headerMode === 'scrolled';
  const textColor = isDarkBg ? 'text-white' : 'text-text-primary';
  const logoColor = isDarkBg ? 'text-white' : 'text-primary';
  const btnOutlineClass = isDarkBg
    ? 'border border-white text-white hover:bg-white hover:text-primary'
    : 'btn-outline';

  return (
    <header className={`header ${headerMode}`}>
      <nav className="w-full max-w-[1400px] mx-auto flex justify-between items-center px-6 lg:px-12">
        <Link to="/" className={`flex items-center gap-2 font-bold text-2xl transition-colors ${logoColor}`}>
          <PawPrint size={28} /> Pet Care
        </Link>
        <div className="flex items-center gap-6">

          {/* Location Selector (Zigly Inspiration) */}
          <div
            onClick={() => {
              const city = window.prompt("Enter your City or Pincode for tailored delivery:", locationCity === 'Select City / Pincode' ? '' : locationCity);
              if (city) setLocationCity(city);
            }}
            className={`hidden md:flex items-center gap-1 text-sm font-medium transition-colors ${textColor} cursor-pointer hover:opacity-80`}
          >
            <MapPin size={18} />
            <span>{locationCity}</span>
          </div>

          {user ? (
            <div className={`flex items-center gap-4 transition-colors ${textColor}`}>

              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className={`btn p-2 transition-colors ${isDarkBg ? 'text-white hover:text-primary-light' : 'btn-ghost'}`}
                  title="Notifications"
                >
                  <Bell size={20} />
                  {unseenCount > 0 && (
                    <span className="notification-badge">{unseenCount}</span>
                  )}
                </button>

                {/* Dropdown */}
                {showNotifications && (
                  <div className="notification-dropdown">
                    <div className="notification-header">
                      <span>Notifications</span>
                      {unseenCount > 0 && (
                        <button onClick={markAllRead} className="text-xs text-primary hover:underline bg-transparent border-none cursor-pointer">
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="notification-list">
                      {notifications.length === 0 ? (
                        <div className="p-4 text-center text-sm text-secondary">No notifications yet.</div>
                      ) : (
                        notifications.map(n => (
                          <div
                            key={n.id}
                            className={`notification-item ${!n.read ? 'unread' : ''}`}
                            onClick={() => !n.read && markAsRead(n.id)}
                          >
                            <div className="notification-item-message">{n.message}</div>
                            <div className="flex justify-between items-center text-xs">
                              <span className="notification-item-time">{new Date(n.createdAt).toLocaleDateString()}</span>
                              {!n.read && <span className="text-primary font-bold">New</span>}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              <span className="text-sm font-medium flex items-center gap-1">
                <UserIcon size={16} /> {user.name}
              </span>
              <button onClick={logout} className={`btn flex items-center gap-1 transition-colors ${btnOutlineClass}`}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className={`btn transition-colors ${btnOutlineClass}`}>Log in</Link>
              <Link to="/signup" className={`btn transition-colors ${isDarkBg ? 'bg-primary text-white hover:bg-primary-hover border border-primary' : 'btn-primary'}`}>Sign up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

function Home() {
  const { addToast } = useToast();
  const { user } = useAuth();

  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:8080/api/products');
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        }
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };

    const fetchBrands = async () => {
      try {
        const res = await fetch('http://localhost:8080/api/brands');
        if (res.ok) {
          const data = await res.json();
          setBrands(data);
        }
      } catch (err) {
        console.error("Failed to fetch brands", err);
      }
    };

    Promise.all([fetchProducts(), fetchBrands()]).finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-surface flex flex-col relative">
      {/* Dynamic Hero Section - Full Width Dewi Style */}
      <div className="hero-section" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content mx-auto" style={{ maxWidth: '800px' }}>
          <h1 className="hero-title">Plan. Launch. Grow. With Pet Care.</h1>
          <p className="hero-subtitle">Premium organic food, natural healthcare, and joyful moments. Everything your best friend needs, in harmony with nature.</p>

          <div className="flex justify-center flex-wrap gap-4 mt-8">
            {!user ? (
              <Link to="/signup" className="btn btn-primary text-base px-8 py-3" style={{ borderRadius: '50px' }}>Get Started</Link>
            ) : (
              <Link to="/" className="btn btn-primary text-base px-8 py-3" style={{ borderRadius: '50px' }}>View Dashboard</Link>
            )}
            <a href="#about" className="btn btn-outline text-base px-6 py-3 bg-transparent text-white border-white hover:bg-white hover:text-primary flex items-center gap-2" style={{ borderRadius: '50px' }}>
              <Play size={20} /> Watch Video
            </a>
          </div>
        </div>
      </div>

      <main className="w-full flex-grow">

        {/* About Section */}
        <section id="about" className="section w-full max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="about-grid">
            <div className="about-image" data-aos="fade-right">
              <img src={heroBg} className="w-full rounded-2xl shadow-xl" alt="Happy pets" style={{ objectFit: 'cover', height: '400px' }} />
            </div>
            <div className="about-content text-left" data-aos="fade-left">
              <h3 className="text-3xl font-bold text-primary mb-4">Voluptatem dignissimos provident quasi corporis voluptates sit assumenda.</h3>
              <p className="italic text-secondary mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
                magna aliqua.
              </p>
              <ul>
                <li><CheckCircle size={20} /> Ullamco laboris nisi ut aliquip ex ea commodo consequat.</li>
                <li><CheckCircle size={20} /> Duis aute irure dolor in reprehenderit in voluptate velit.</li>
                <li><CheckCircle size={20} /> Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur.</li>
              </ul>
              <p className="text-secondary mt-4">
                Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
              </p>
            </div>
          </div>
        </section>

        {/* Shop by Pet / Breed Section */}
        <section className="section bg-white w-full">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
            <div className="section-title">
              <h2>Shop by Pet</h2>
              <p>Find what your pet loves</p>
            </div>

            <div className="flex flex-wrap justify-center gap-8 md:gap-12 mt-8">
              {[
                { name: 'Dogs', img: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { name: 'Cats', img: 'https://images.pexels.com/photos/45201/kitty-cat-kitten-pet-45201.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { name: 'Birds', img: 'https://images.pexels.com/photos/1661179/pexels-photo-1661179.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { name: 'Small Pets', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Pearl_Winter_White_Russian_Dwarf_Hamster_-_Front.jpg/400px-Pearl_Winter_White_Russian_Dwarf_Hamster_-_Front.jpg' },
                { name: 'Aquatic', img: 'https://images.pexels.com/photos/847393/pexels-photo-847393.jpeg?auto=compress&cs=tinysrgb&w=400' }
              ].map((pet) => (
                <div key={pet.name} className="flex flex-col items-center cursor-pointer group">
                  <div className="overflow-hidden border-4 border-transparent group-hover:border-primary transition-all duration-300 shadow-md" style={{ width: '160px', height: '160px', borderRadius: '50%' }}>
                    <img
                      src={pet.img}
                      alt={pet.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      style={{ borderRadius: '50%', width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <h4 className="mt-4 font-bold text-lg text-text-primary group-hover:text-primary transition-colors">{pet.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Top Brands Section */}
        <section className="section bg-surface w-full">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-left">
            <div className="section-title">
              <h2>Top Brands</h2>
              <p>Trusted Nutrition & Care</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {brands.map((brand) => (
                <div key={brand.id} className="icon-box">
                  <div className="icon">
                    {brand.logoUrl ? (
                      <img src={brand.logoUrl} alt={brand.name} className="w-full h-full object-cover rounded-full" />
                    ) : (
                      <span className="font-bold text-2xl" style={{ margin: 'auto' }}>{brand.name.charAt(0)}</span>
                    )}
                  </div>
                  <h4>{brand.name}</h4>
                  <p>Certified nutrition and healthcare product distributions verified by our veterinary network.</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section section-bg w-full">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-left">
            <div className="section-title">
              <h2>Services</h2>
              <p>Premium Pet Care</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="icon-box">
                <div className="icon"><HeartPulse size={36} /></div>
                <h4>Veterinary Nutrition</h4>
                <p>Expert-curated organic meal plans tailored to your pet's specific breed, age, and dietary requirements.</p>
              </div>
              <div className="icon-box">
                <div className="icon"><ShieldCheck size={36} /></div>
                <h4>Verified Specialists</h4>
                <p>Connect with a network of certified veterinarians, trusted groomers, and professional pet sitters in your area.</p>
              </div>
              <div className="icon-box">
                <div className="icon"><Stethoscope size={36} /></div>
                <h4>24/7 Telehealth</h4>
                <p>Access round-the-clock emergency vet consultations directly through your dashboard for peace of mind.</p>
              </div>

              <div className="icon-box">
                <div className="icon"><PawPrint size={36} /></div>
                <h4>Premium Grooming & Spa</h4>
                <p>Book luxury mobile grooming services that come directly to your door, using only organic shampoos and treatments.</p>
              </div>
              <div className="icon-box">
                <div className="icon"><Play size={36} /></div>
                <h4>Behavioral Training Classes</h4>
                <p>Access our library of on-demand professional dog training videos or book live sessions with certified behaviorists.</p>
              </div>
              <div className="icon-box">
                <div className="icon"><ShoppingBag size={36} /></div>
                <h4>Eco-Friendly Toys & Gear</h4>
                <p>Shop our marketplace for sustainable, non-toxic pet toys, biodegradable waste bags, and ergonomic harnesses.</p>
              </div>

              {/* Zigly Inspired Services */}
              <div className="icon-box">
                <div className="icon"><MapPin size={36} /></div>
                <h4>Experience Centers</h4>
                <p>Visit our state-of-the-art omnichannel pet care clinics and salons located across major metropolitan cities.</p>
              </div>
              <div className="icon-box">
                <div className="icon"><CheckCircle size={36} /></div>
                <h4>Pet Events & Community</h4>
                <p>Join our massive weekend 'Furry Fiestas', pet networking events, and local adoption drives near you.</p>
              </div>
              <div className="icon-box">
                <div className="icon"><HeartPulse size={36} /></div>
                <h4>Physiotherapy & Rehab</h4>
                <p>Expert post-op care, hydrotherapy, and winter joint pain management for senior pets to keep them active.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section w-full max-w-[1400px] mx-auto px-6 lg:px-12">
          {user && (
            <div className="card p-8 mt-4 bg-primary-light border-primary mb-8" style={{ textAlign: 'left' }}>
              <h2 className="text-2xl mb-2 text-primary">Welcome back, {user.name}!</h2>
              <p className="mb-4">You are logged in as a <strong>{user.role}</strong>.</p>
              <div className="flex gap-4">
                <button className="btn btn-primary" onClick={() => addToast({ title: 'Success', message: 'Ready to order', type: 'success' })}>
                  View Orders
                </button>
              </div>
            </div>
          )}

          <div className="mt-12 text-left">
            <div className="section-title">
              <h2>Marketplace</h2>
              <p>Featured Products</p>
            </div>

            <div className="flex justify-end items-center mb-6">
              {user?.role === 'VENDOR' && (
                <button className="btn btn-primary flex items-center gap-1 text-sm py-2">
                  <Plus size={16} /> Add Product
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="flex justify-center p-12"><div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin"></div></div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product, index) => (
                  <div key={product.id} className="icon-box flex flex-col p-0 overflow-hidden">
                    <img src={`https://picsum.photos/seed/pet${index}/400/300`} alt={product.title} className="w-full h-48 object-cover" />
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex gap-2 mb-2">
                        {product.petCategory && (
                          <span className="bg-primary-light text-primary text-xs font-bold px-2 py-1 rounded-full">{product.petCategory.toUpperCase()}</span>
                        )}
                        {product.productCategory && (
                          <span className="bg-gray-100 text-secondary text-xs font-bold px-2 py-1 rounded-full">{product.productCategory.toUpperCase()}</span>
                        )}
                      </div>
                      <h4 className="text-primary mt-2">{product.title}</h4>
                      <p className="flex-grow text-sm mb-4">{product.description}</p>
                      <div className="flex justify-between items-center mt-auto border-t border-gray-100 pt-4">
                        <span className="text-xl font-bold">${product.price.toFixed(2)}</span>
                        <button className="btn btn-outline py-1 px-4 text-sm" onClick={() => addToast({ title: 'Added to cart', message: `${product.title} added.`, type: 'success' })}>
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-12 card border-dashed border-2 border-gray-300">
                <p className="text-secondary">No products available in the catalog yet.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer styled with Green Background, Top Map, Bottom Left Social, Bottom Right Address */}
      <footer id="contact" className="bg-primary text-white pt-12">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col gap-10">

          {/* Top Section: Map iframe */}
          <div className="w-full rounded-2xl overflow-hidden shadow-2xl bg-white p-2">
            <iframe
              title="Office Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12097.433213460943!2d-74.0062269!3d40.7101282!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xb89d1fe6bc499443!2sDowntown+Conference+Center!5e0!3m2!1smk!2sbg!4v1539943755621"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: '1rem' }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

          {/* Bottom Section: Social Left, Address Right */}
          <div className="flex flex-col md:flex-row items-end mt-4 w-full" style={{ marginBottom: '5vh' }}>

            {/* Left Side: Brand & Social Icons (Strictly 75%) */}
            <div className="flex flex-col gap-6 text-left shrink-0" style={{ flexBasis: '75%', width: '75%', paddingRight: '2rem' }}>
              <div>
                <h3 className="text-3xl font-extrabold mb-2 flex items-center gap-2 text-white">
                  <PawPrint size={32} /> Pet Care HQ
                </h3>
                <p className="text-primary-light max-w-sm text-sm">
                  Connecting pet parents with verified vendors offering food, healthcare, toys, grooming, accessories, and services across dogs, cats, birds, small pets, and aquatic species.
                </p>
              </div>

              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors"><Twitter size={20} /></a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors"><Facebook size={20} /></a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors"><Instagram size={20} /></a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors"><Linkedin size={20} /></a>
              </div>
            </div>

            {/* Right Side: Address & Contact Details (Strictly 25%) */}
            <div className="flex flex-col gap-5 text-right shrink-0 items-end" style={{ flexBasis: '25%', width: '25%' }}>

              <div className="flex flex-col items-start md:items-end">
                <h5 className="font-bold text-white uppercase tracking-wider text-sm mb-1">Our Location</h5>
                <div className="flex items-center gap-2 text-primary-light">
                  <p>123 Organic Pet Avenue, NY 10012, USA</p>
                  <MapPin size={18} className="hidden md:block opacity-70" />
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end">
                <h5 className="font-bold text-white uppercase tracking-wider text-sm mb-1">Email Us</h5>
                <div className="flex items-center gap-2 text-primary-light">
                  <p>hello@petcare-organic.com</p>
                  <Mail size={18} className="hidden md:block opacity-70" />
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end">
                <h5 className="font-bold text-white uppercase tracking-wider text-sm mb-1">Call Us</h5>
                <div className="flex items-center gap-2 text-primary-light">
                  <p>+1 5589 55488 55</p>
                  <Phone size={18} className="hidden md:block opacity-70" />
                </div>
              </div>

            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
          <SweenyAI />
        </Router>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
