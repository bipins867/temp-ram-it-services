import React from 'react';
import { Shield, Phone, Mail, Clock, MapPin } from 'lucide-react';

export default function Footer({ setActiveTab }) {
  const handleLinkClick = (id) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      background: 'rgba(5, 8, 16, 0.95)',
      borderTop: '1px solid rgba(255, 255, 255, 0.06)',
      padding: '60px 0 30px 0',
      marginTop: 'auto',
      position: 'relative',
      zIndex: 10
    }}>
      <div className="container">
        
        {/* Footer Top Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '50px'
        }}>
          
          {/* Column 1: Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, hsl(190, 100%, 48%), hsl(263, 90%, 64%))'
              }}>
                <Shield size={18} color="#050b18" strokeWidth={2.5} />
              </div>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.1rem',
                color: 'white'
              }}>
                RAM <span style={{ color: 'hsl(190, 100%, 48%)' }}>IT</span> Support
              </span>
            </div>
            <p style={{
              fontSize: '0.875rem',
              color: 'hsl(var(--text-secondary))',
              lineHeight: 1.6
            }}>
              Delivering secure, rapid, and premium corporate IT solutions. We ensure your workstations, networks, and office printing processes run at maximum uptime.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'white', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { id: 'home', label: 'Dashboard Home' },
                { id: 'services', label: 'Technical Services' },
                { id: 'ticket', label: 'Create Support Ticket' },
                { id: 'tracker', label: 'Track Ticket Progress' },
                { id: 'faq', label: 'Search Knowledge Base' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    color: 'hsl(var(--text-secondary))',
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                    transition: 'color 0.2s ease',
                    width: 'fit-content'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'hsl(190, 100%, 48%)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'hsl(var(--text-secondary))'}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Contact details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'white', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>Emergency Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.875rem', color: 'hsl(var(--text-secondary))' }}>
                <Phone size={16} color="hsl(190, 100%, 48%)" />
                <span>+1 (800) 555-RAM-IT (24/7 Hot)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.875rem', color: 'hsl(var(--text-secondary))' }}>
                <Mail size={16} color="hsl(190, 100%, 48%)" />
                <span>support@ramitservices.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.875rem', color: 'hsl(var(--text-secondary))' }}>
                <MapPin size={16} color="hsl(190, 100%, 48%)" />
                <span>100 Technology Plaza, Suite 400</span>
              </div>
            </div>
          </div>

          {/* Column 4: Hours */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'white', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>Dispatch Hours</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.875rem', color: 'hsl(var(--text-secondary))' }}>
                <Clock size={16} color="hsl(190, 100%, 48%)" style={{ marginTop: '2px' }} />
                <div>
                  <strong style={{ color: 'white', display: 'block' }}>Weekdays</strong>
                  8:00 AM - 6:00 PM EST
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.875rem', color: 'hsl(var(--text-secondary))' }}>
                <Clock size={16} color="hsl(190, 100%, 48%)" style={{ marginTop: '2px' }} />
                <div>
                  <strong style={{ color: 'white', display: 'block' }}>Saturdays</strong>
                  9:00 AM - 1:00 PM EST
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Divider */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '0.75rem',
          color: 'hsl(var(--text-muted))'
        }}>
          <div>
            © {new Date().getFullYear()} Ram IT Services LLC. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
            <span style={{ cursor: 'pointer' }}>Terms of Service</span>
            <span style={{ cursor: 'pointer' }}>SLA Agreements</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
