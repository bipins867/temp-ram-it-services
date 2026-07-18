import React, { useState } from 'react';
import { Shield, Menu, X, Ticket, HelpCircle, Activity } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Activity },
    { id: 'services', label: 'Services', icon: Shield },
    { id: 'ticket', label: 'New Ticket', icon: Ticket },
    { id: 'tracker', label: 'Track Ticket', icon: Ticket },
    { id: 'faq', label: 'Support FAQs', icon: HelpCircle }
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setIsOpen(false);
    
    // Smooth scroll to top when changing tab
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      width: '100%',
      background: 'rgba(10, 15, 30, 0.7)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '72px'
      }}>
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            userSelect: 'none'
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, hsl(190, 100%, 48%), hsl(263, 90%, 64%))',
            boxShadow: '0 0 15px rgba(0, 229, 255, 0.3)'
          }}>
            <Shield size={22} color="#050b18" strokeWidth={2.5} />
          </div>
          <div>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.25rem',
              letterSpacing: '-0.02em',
              background: 'linear-gradient(to right, #ffffff, #93c5fd)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              RAM <span style={{ color: 'hsl(190, 100%, 48%)' }}>IT</span>
            </span>
            <div style={{
              fontSize: '0.65rem',
              color: 'hsl(var(--text-muted))',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              marginTop: '-4px',
              fontWeight: 600
            }}>
              Support Services
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div style={{ display: 'none', gap: '8px' }} className="md-flex-hack">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  transition: 'all 0.3s ease',
                  background: isActive ? 'rgba(0, 229, 255, 0.08)' : 'transparent',
                  color: isActive ? 'hsl(190, 100%, 48%)' : 'hsl(var(--text-secondary))',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.color = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.color = 'hsl(var(--text-secondary))';
                }}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Action Button */}
        <div style={{ display: 'none' }} className="md-flex-hack">
          <button
            onClick={() => handleNavClick('ticket')}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, hsl(190, 100%, 48%), hsl(190, 100%, 40%))',
              color: '#050b18',
              border: 'none',
              fontWeight: 600,
              fontSize: '0.9rem',
              boxShadow: '0 4px 20px rgba(0, 229, 255, 0.25)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 6px 24px rgba(0, 229, 255, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 229, 255, 0.25)';
            }}
          >
            Support Portal
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: 'white',
            cursor: 'pointer'
          }}
          className="md-hidden-hack"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '72px',
          left: 0,
          right: 0,
          background: 'rgba(10, 15, 30, 0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '16px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          zIndex: 49
        }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  background: isActive ? 'rgba(0, 229, 255, 0.08)' : 'transparent',
                  color: isActive ? 'hsl(190, 100%, 48%)' : 'hsl(var(--text-secondary))',
                  border: 'none',
                  textAlign: 'left',
                  fontSize: '1rem',
                  fontWeight: 500,
                  width: '100%'
                }}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => handleNavClick('ticket')}
            style={{
              padding: '12px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, hsl(190, 100%, 48%), hsl(263, 90%, 64%))',
              color: '#050b18',
              border: 'none',
              fontWeight: 600,
              fontSize: '1rem',
              width: '100%',
              marginTop: '8px'
            }}
          >
            Create Ticket
          </button>
        </div>
      )}

      {/* Media Query Hack styles injected via style element */}
      <style>{`
        @media (min-width: 768px) {
          .md-flex-hack { display: flex !important; }
          .md-hidden-hack { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
