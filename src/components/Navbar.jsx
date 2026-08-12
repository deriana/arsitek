import { useState, useEffect } from 'react';
import { companyProfile } from '../data/companyData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'Tentang Kami' },
    { href: '#services', label: 'Layanan' },
    { href: '#legality', label: 'Legalitas' },
    { href: '#portfolio', label: 'Portofolio' },
    { href: '#estimator', label: 'Kalkulator RAB' },
    { href: '#contact', label: 'Kontak' },
  ];

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      transition: 'all 0.3s ease',
      padding: '14px 0',
      backgroundColor: scrolled ? 'transparent' : 'rgba(18, 20, 23, 0.95)',
      backdropFilter: scrolled ? 'none' : 'blur(12px)',
      borderBottom: scrolled ? '1px solid transparent' : '1px solid rgba(38,38,38,0.8)',
    }}>
      <div style={{
        maxWidth: '80rem',
        margin: '0 auto',
        padding: '0 1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
      }}>
        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          <img
            src="/images/logo.png"
            alt="Sekawan Steel Design Logo"
            style={{ height: '44px', width: 'auto', objectFit: 'contain', transition: 'transform 0.3s' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          />
        </a>

        {/* Desktop Nav Pill */}
        <nav style={{
          display: 'none',
          alignItems: 'center',
          backgroundColor: 'rgba(23, 23, 23, 0.9)',
          border: '1px solid #262626',
          borderRadius: '9999px',
          padding: '8px 24px',
          gap: '24px',
        }} className="nav-desktop">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontSize: '0.75rem',
                fontWeight: 500,
                color: '#d4d4d4',
                whiteSpace: 'nowrap',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#ffffff'}
              onMouseLeave={e => e.currentTarget.style.color = '#d4d4d4'}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div style={{ display: 'none', alignItems: 'center', gap: '10px', flexShrink: 0 }} className="nav-actions">
          <a
            href={`https://wa.me/${companyProfile.phone1_raw}?text=Halo%20Sekawan%20Steel%20Design,%20saya%20ingin%20konsultasi%20proyek.`}
            target="_blank"
            rel="noreferrer"
            style={{
              backgroundColor: '#ffffff',
              color: '#121417',
              fontWeight: 700,
              fontSize: '0.72rem',
              padding: '8px 18px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              whiteSpace: 'nowrap',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#e5e5e5'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#ffffff'}
          >
            <i className="fa-brands fa-whatsapp" style={{ color: '#16a34a', fontSize: '0.85rem' }}></i>
            <span>Konsultasi Gratis</span>
          </a>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyProfile.address)}`}
            target="_blank"
            rel="noreferrer"
            style={{
              backgroundColor: '#1c1e21',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.72rem',
              padding: '8px 18px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              border: '1px solid #404040',
              whiteSpace: 'nowrap',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#262626'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#1c1e21'}
          >
            <i className="fa-solid fa-map-location-dot" style={{ color: '#c59b27', fontSize: '0.85rem' }}></i>
            <span>Lokasi</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="mobile-menu-btn"
          style={{
            display: 'flex',
            color: '#e5e5e5',
            padding: '8px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <i className="fa-solid fa-bars" style={{ fontSize: '1.5rem' }}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          backgroundColor: '#121417',
          borderBottom: '1px solid #262626',
          padding: '12px 24px 24px',
        }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                display: 'block',
                padding: '10px 0',
                borderBottom: '1px solid rgba(38,38,38,0.6)',
                fontSize: '0.75rem',
                color: '#d4d4d4',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#ffffff'}
              onMouseLeave={e => e.currentTarget.style.color = '#d4d4d4'}
            >
              {link.label}
            </a>
          ))}
          <div style={{ paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <a
              href={`https://wa.me/${companyProfile.phone1_raw}?text=Halo%20Sekawan%20Steel%20Design,%20saya%20ingin%20konsultasi%20proyek.`}
              target="_blank"
              rel="noreferrer"
              style={{
                backgroundColor: '#c59b27',
                color: '#ffffff',
                textAlign: 'center',
                fontWeight: 700,
                padding: '12px 16px',
                borderRadius: '9999px',
                fontSize: '0.75rem',
              }}
            >
              <i className="fa-brands fa-whatsapp" style={{ marginRight: '6px' }}></i>
              Konsultasi via WhatsApp
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyProfile.address)}`}
              target="_blank"
              rel="noreferrer"
              style={{
                backgroundColor: '#171717',
                color: '#ffffff',
                textAlign: 'center',
                fontWeight: 700,
                padding: '12px 16px',
                borderRadius: '9999px',
                border: '1px solid #404040',
                fontSize: '0.75rem',
              }}
            >
              <i className="fa-solid fa-map-location-dot" style={{ color: '#c59b27', marginRight: '6px' }}></i>
              Lokasi Maps
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 1024px) {
          .nav-desktop { display: flex !important; }
          .nav-actions { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
        @media (min-width: 640px) {
          .nav-actions { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
