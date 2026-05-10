"use client";
import { useState, useEffect } from "react";
import { MapPin, Phone, Clock, Star, CheckCircle, Truck, Package, Anchor, ShoppingCart, Store, Map, Flame, Timer } from "lucide-react";

const DUMMY_PHONE = "012-345 6789"; 
const SHOPEE_LINK = "https://shopee.com.my/meefahtackle.os";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main>
      {/* Navbar - Dynamic Transparency */}
      <header style={{ 
        position: 'fixed', 
        top: 0, 
        width: '100%', 
        zIndex: 50, 
        background: isScrolled ? 'var(--bg-glass)' : 'transparent', 
        backdropFilter: isScrolled ? 'blur(12px)' : 'none', 
        borderBottom: isScrolled ? '1px solid var(--border-glass)' : '1px solid transparent',
        transition: 'all 0.3s ease'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 'var(--header-height)' }}>
          <div className="header-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.02em', textShadow: isScrolled ? 'none' : '0 2px 4px rgba(0,0,0,0.5)', whiteSpace: 'nowrap' }}>
            <Anchor className="logo-icon" color="#ffffff" />
            <span>MEEFAH <span style={{ color: '#ee4d2d' }}>TACKLE</span></span>
          </div>
          <nav style={{ display: 'flex', gap: '2rem', textShadow: isScrolled ? 'none' : '0 2px 4px rgba(0,0,0,0.5)', fontWeight: isScrolled ? 400 : 600 }} className="desktop-nav">
            <a href="#brands">Brands</a>
            <a href="#products">Products</a>
            <a href="#locations">Locations</a>
            <a href="#reviews">Reviews</a>
          </nav>
          <div>
            <a href={SHOPEE_LINK} target="_blank" rel="noopener noreferrer" className="shopee-btn header-shopee-btn" style={{ padding: '0.5rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, whiteSpace: 'nowrap' }}>
              <ShoppingCart size={18} className="shopee-icon" /> <span className="shopee-text">Shop on Shopee</span>
            </a>
          </div>
        </div>
      </header>

      {/* Visually Aggressive Hero Section */}
      <section style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        position: 'relative'
      }}>
        {/* Raw Background Image Overlay - No heavy gradient */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          backgroundImage: 'url("/images/hero_fishing_1778298604897.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: -2
        }}></div>
        
        {/* Very subtle vignette to ensure edges aren't too bright */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          background: 'radial-gradient(circle at center, transparent 40%, rgba(5, 11, 20, 0.6) 100%)',
          zIndex: -1
        }}></div>

        {/* Central Glassmorphism Card */}
        <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="glass-panel animate-fade-in-up" style={{
            maxWidth: '900px',
            padding: '4rem 2rem',
            borderRadius: 'var(--radius-lg)',
            textAlign: 'center',
            background: 'rgba(5, 11, 20, 0.4)', // Slightly darker glass for extreme contrast
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#ee4d2d20', border: '1px solid #ee4d2d50', padding: '0.5rem 1.5rem', borderRadius: 'var(--radius-full)', marginBottom: '2rem', color: '#ffc1b2', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
              <Flame size={18} /> High Demand - Selling Fast
            </div>
            
            <h1 style={{ 
              fontSize: 'clamp(3.5rem, 8vw, 6rem)', 
              fontFamily: 'var(--font-heading)',
              fontWeight: 900,
              lineHeight: 1.05,
              marginBottom: '1.5rem',
              color: 'white',
              textShadow: '0 4px 8px rgba(0,0,0,0.5)'
            }}>
              GEAR UP FOR YOUR <br/><span style={{ color: '#ee4d2d' }}>NEXT BIG CATCH</span>
            </h1>
            
            <p style={{ color: '#f8fafc', marginBottom: '3rem', fontSize: '1.25rem', fontWeight: 500, maxWidth: '700px', margin: '0 auto 3rem auto', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
              Melaka's #1 destination for premium rods, high-performance reels, and professional tackle. Visit our flagship stores or shop our flash sales online.
            </p>
            
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <a href={SHOPEE_LINK} target="_blank" rel="noopener noreferrer" className="shopee-btn-pulse" style={{ fontSize: '1.25rem', padding: '1rem 2.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, textTransform: 'uppercase' }}>
                <ShoppingCart size={22} /> Shop Shopee Flash Sale
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-glass)', borderBottom: '1px solid var(--border-glass)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
            {[
              { icon: Timer, title: "Selling Fast!", desc: "High demand items flying off shelves", color: '#ee4d2d30', iconColor: '#ee4d2d' },
              { icon: CheckCircle, title: "Best Price Guarantee", desc: "Unbeatable value for international brands", color: 'var(--brand-blue-glow)', iconColor: 'white' },
              { icon: Truck, title: "Fast Delivery", desc: "Ship out parcel Monday-Sunday", color: 'var(--brand-blue-glow)', iconColor: 'white' },
              { icon: Map, title: "Local Melaka Experts", desc: "Flagship stores in Semabok & Sg Udang", color: 'var(--brand-blue-glow)', iconColor: 'white' }
            ].map((feat, i) => (
              <div key={i} className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transition: 'transform var(--transition-fast)' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: feat.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: feat.iconColor }}>
                  <feat.icon size={28} />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{feat.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products with Local Images and Urgency */}
      <section id="products" className="section" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#ee4d2d', fontWeight: 800, fontSize: '1.125rem', marginBottom: '1rem', border: '1px solid #ee4d2d', padding: '0.25rem 1rem', borderRadius: 'var(--radius-full)' }}>
              <Flame size={20} /> HIGH DEMAND - LIMITED STOCK
            </div>
            <h2 className="heading-lg text-gradient">Professional Fishing Gear</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontSize: '1.125rem' }}>Buy now before they run out! Everything you need for saltwater and freshwater fishing.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { 
                title: "Premium Rods", 
                desc: "Original Shimano, Daiwa, Kuying, and more. Only a few pieces left for top models!", 
                image: "/images/category_rods_1778298638000.png"
              },
              { 
                title: "High-Performance Reels", 
                desc: "Spinning and baitcasting reels from Abu Garcia, Penn, and Bullzen. Stock running low!", 
                image: "/images/category_reels_1778298832898.png"
              },
              { 
                title: "Tackle & Accessories", 
                desc: "Lines, hooks, lures from Rapala and Berkley, and high performance Daiwa grease.", 
                image: "/images/category_accessories_1778298901964.png"
              }
            ].map((cat, i) => (
              <div key={i} className="glass-panel" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', transition: 'transform 0.3s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ height: '240px', backgroundImage: "url('" + cat.image + "')", backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#ee4d2d', color: 'white', fontWeight: 800, padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Timer size={14} /> SELLING FAST
                  </div>
                </div>
                <div style={{ padding: '2rem' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>{cat.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>{cat.desc}</p>
                  <a href={SHOPEE_LINK} target="_blank" rel="noopener noreferrer" className="shopee-btn" style={{ display: 'inline-flex', width: '100%', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 800 }}>
                    Buy Now <ShoppingCart size={18} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Marquee */}
      <section id="brands" className="section" style={{ overflow: 'hidden', padding: '4rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-glass)' }}>
        <h2 className="heading-lg text-gradient" style={{ textAlign: 'center', marginBottom: '3rem' }}>Top Brands We Carry</h2>
        <div style={{ display: 'flex', width: '200%', animation: 'marquee 30s linear infinite' }}>
          {[...Array(2)].map((_, j) => (
            <div key={j} style={{ display: 'flex', width: '100%', justifyContent: 'space-around', alignItems: 'center' }}>
              {['Shimano', 'Daiwa', 'Abu Garcia', 'Penn', 'Rapala', 'Berkley', 'Kuying', 'Bullzen', 'Okuma', 'Yo-Zuri'].map((brand, i) => (
                <div key={i} style={{ padding: '1rem 2rem', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.5, transition: 'opacity 0.3s' }} onMouseOver={(e) => e.currentTarget.style.opacity = 1} onMouseOut={(e) => e.currentTarget.style.opacity = 0.5}>
                  {brand}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Store Locations */}
      <section id="locations" className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="heading-lg text-gradient">Visit Our Flagship Stores in Melaka</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontSize: '1.125rem' }}>Prefer to see it in person? Drop a line, stay a while.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--brand-blue)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--brand-blue)', color: 'white', padding: '0.25rem 1rem', fontSize: '0.75rem', fontWeight: 'bold', borderBottomLeftRadius: 'var(--radius-md)' }}>MAIN BRANCH</div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.5rem' }}>
                <MapPin color="var(--brand-blue)" size={28} style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'white' }}>Semabok, Melaka</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.5 }}>No 1, Jalan SP 1, Taman Semabok Perdana 75150</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: 'rgba(37, 99, 235, 0.1)', borderRadius: 'var(--radius-sm)' }}>
                <Phone size={18} color="var(--brand-blue)" />
                <span style={{ fontWeight: 600, color: 'white' }}>06-2882055</span>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.5rem' }}>
                <MapPin color="var(--text-secondary)" size={24} style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Sg Udang, Melaka</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.5 }}>No 1, Jalan JTH 1, Taman Terendak Heights, 76300</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)' }}>
                <Phone size={18} color="var(--text-secondary)" />
                <span style={{ fontWeight: 600 }}>06-3530667</span>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.5rem' }}>
                <MapPin color="var(--text-secondary)" size={24} style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Shah Alam, Selangor</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.5 }}>No 15 & 17-G, Jalan Tukul P15/P, Seksyen 15, 40200</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)' }}>
                <Phone size={18} color="var(--text-secondary)" />
                <span style={{ fontWeight: 600 }}>03-55244562</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="heading-lg text-gradient">Loved By Melaka Anglers</h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 800 }}>4.3</span>
              <div style={{ display: 'flex', color: 'var(--star-gold)' }}>
                <Star fill="currentColor" /> <Star fill="currentColor" /> <Star fill="currentColor" /> <Star fill="currentColor" /> <Star size={24} color="var(--star-gold)" />
              </div>
              <span style={{ color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>(176 reviews)</span>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { name: "Kittycrystal2921 Baby", time: "6 years ago", review: "The shop full with fishing things. Like shopping mall. Easy to find the material and staff very helpful. So far, this shop is the best.." },
              { name: "Khairul Azhar Abu Bakar", time: "5 years ago", review: "Friendly staff, large choices, prefered shop for my fishing needs." },
              { name: "Ku Hafiq", time: "6 years ago", review: "Best fishing store ever, their workers are very friendly. Plus, the items in the store are arranged, it make me easy to find items." },
              { name: "Dunyazade Escrita", time: "6 years ago", review: "Original Shimano, Daiwa, kuying, Abu Garcia. Rapala, Berkley etc. Wide variety of selection. Might end up buying everythings. Haha" }
            ].map((rev, i) => (
              <div key={i} className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div>
                    <h4 style={{ fontWeight: 600 }}>{rev.name}</h4>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{rev.time}</span>
                  </div>
                  <div style={{ display: 'flex', color: 'var(--star-gold)' }}>
                    <Star fill="currentColor" size={16} /> <Star fill="currentColor" size={16} /> <Star fill="currentColor" size={16} /> <Star fill="currentColor" size={16} /> <Star fill="currentColor" size={16} />
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', fontStyle: 'italic' }}>"{rev.review}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-glass)', padding: '4rem 0 2rem 0', background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.5rem', marginBottom: '1.5rem' }}>
                <Anchor color="#ffffff" />
                <span>MEEFAH <span style={{ color: '#ee4d2d' }}>TACKLE</span></span>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Melaka's ultimate fishing tackle destination. Quality products, best prices, fast delivery.
              </p>
            </div>
            
            <div>
              <h4 style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>Contact Info</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-secondary)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Phone size={18} /> WhatsApp: {DUMMY_PHONE}</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Clock size={18} /> Mon-Sun: 10 A.M - 7 P.M</li>
              </ul>
            </div>
            
            <div>
              <h4 style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>Quick Links</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                <li><a href="#brands" style={{ display: 'inline-block' }} onMouseOver={(e) => e.target.style.color='var(--brand-blue)'} onMouseOut={(e) => e.target.style.color='var(--text-secondary)'}>Brands</a></li>
                <li><a href="#products" style={{ display: 'inline-block' }} onMouseOver={(e) => e.target.style.color='var(--brand-blue)'} onMouseOut={(e) => e.target.style.color='var(--text-secondary)'}>Products</a></li>
                <li><a href={SHOPEE_LINK} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }} onMouseOver={(e) => e.target.style.color='var(--brand-blue)'} onMouseOut={(e) => e.target.style.color='var(--text-secondary)'}><ShoppingCart size={16}/> Shopee Official Store</a></li>
              </ul>
            </div>
          </div>
          
          <div style={{ paddingTop: '2rem', borderTop: '1px solid var(--border-glass)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            <p>&copy; {new Date().getFullYear()} Meefah Tackle Sdn. Bhd. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      {/* Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        .shopee-btn {
          background: #ee4d2d;
          color: white;
          border-radius: var(--radius-full);
          transition: all 0.3s;
          box-shadow: 0 4px 14px 0 rgba(238, 77, 45, 0.4);
        }
        .shopee-btn:hover {
          background: #d73a1e;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px 0 rgba(238, 77, 45, 0.6);
        }
        .shopee-btn-pulse {
          background: #ee4d2d;
          color: white;
          border-radius: var(--radius-full);
          animation: pulse-orange 2s infinite;
        }
        .shopee-btn-pulse:hover {
          background: #d73a1e;
          animation: none;
          transform: scale(1.05);
        }
        @keyframes pulse-orange {
          0% { box-shadow: 0 0 0 0 rgba(238, 77, 45, 0.7); }
          70% { box-shadow: 0 0 0 15px rgba(238, 77, 45, 0); }
          100% { box-shadow: 0 0 0 0 rgba(238, 77, 45, 0); }
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .header-logo { font-size: 1.25rem !important; gap: 0.25rem !important; }
          .logo-icon { width: 20px; height: 20px; }
          .header-shopee-btn { padding: 0.4rem 0.75rem !important; font-size: 0.875rem !important; gap: 0.35rem !important; }
          .shopee-icon { width: 16px; height: 16px; }
        }
        @media (max-width: 400px) {
          .header-logo { font-size: 1.1rem !important; }
          .shopee-text { display: none !important; }
          .header-shopee-btn { padding: 0.5rem !important; }
          .shopee-icon { width: 18px; height: 18px; }
        }
      `}} />
    </main>
  );
}
