import React from 'react';
import { Activity, Laptop, Printer, Wifi, ChevronRight, Server } from 'lucide-react';

export default function Hero({ setActiveTab }) {
  const statusItems = [
    { name: 'Systems & Desktops', status: 'Operational', color: 'hsl(142, 72%, 50%)', icon: Laptop },
    { name: 'Network Infrastructure', status: 'Operational', color: 'hsl(142, 72%, 50%)', icon: Wifi },
    { name: 'Office Printer Systems', status: 'Operational', color: 'hsl(142, 72%, 50%)', icon: Printer },
  ];

  return (
    <section className="animate-slide-in" style={{
      padding: '80px 0 60px 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background glowing decorations */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'hsla(190, 100%, 48%, 0.05)',
        filter: 'blur(80px)',
        pointerEvents: 'none',
        zIndex: -1
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '10%',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        background: 'hsla(263, 90%, 64%, 0.05)',
        filter: 'blur(100px)',
        pointerEvents: 'none',
        zIndex: -1
      }} />

      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '48px',
        alignItems: 'center'
      }} className="hero-grid-hack">
        {/* Hero Left Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 12px',
            borderRadius: '20px',
            background: 'rgba(0, 229, 255, 0.06)',
            border: '1px solid rgba(0, 229, 255, 0.15)',
            width: 'fit-content'
          }}>
            <Activity size={14} color="hsl(190, 100%, 48%)" className="animate-pulse-glow" />
            <span style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              color: 'hsl(190, 100%, 48%)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase'
            }}>
              24/7 Enterprise Support Active
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            lineHeight: 1.1,
            fontWeight: 800,
            background: 'linear-gradient(135deg, #ffffff 30%, #93c5fd 90%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Reliable IT Support for Systems, Networks & Printers
          </h1>

          <p style={{
            fontSize: '1.125rem',
            color: 'hsl(var(--text-secondary))',
            maxWidth: '560px',
            lineHeight: 1.7
          }}>
            Minimize downtime and maximize productivity. Ram IT Services delivers end-to-end management, troubleshooting, and fast resolution for all your workplace technology.
          </p>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px',
            marginTop: '8px'
          }}>
            <button
              onClick={() => setActiveTab('ticket')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 28px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, hsl(190, 100%, 48%), hsl(263, 90%, 64%))',
                color: '#050b18',
                border: 'none',
                fontWeight: 700,
                fontSize: '1rem',
                boxShadow: '0 4px 25px rgba(0, 229, 255, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 229, 255, 0.45)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 25px rgba(0, 229, 255, 0.3)';
              }}
            >
              Get Support Now
              <ChevronRight size={18} />
            </button>
            <button
              onClick={() => setActiveTab('services')}
              style={{
                padding: '14px 28px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.03)',
                color: 'white',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                fontWeight: 600,
                fontSize: '1rem',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              Explore Our Services
            </button>
          </div>
        </div>

        {/* Hero Right Status Panel */}
        <div className="animate-float" style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          width: '100%',
          maxWidth: '520px',
          margin: '0 auto'
        }}>
          <div className="glass-card" style={{ padding: '24px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              paddingBottom: '12px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Server size={18} color="hsl(190, 100%, 48%)" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>System Dashboard</h3>
              </div>
              <div style={{
                fontSize: '0.8rem',
                color: 'hsl(var(--text-muted))',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'hsl(142, 72%, 50%)',
                  display: 'inline-block'
                }} />
                All Systems Normal
              </div>
            </div>

            {/* Service Indicators */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {statusItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.04)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '34px',
                        height: '34px',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        color: 'hsl(190, 100%, 48%)'
                      }}>
                        <Icon size={18} />
                      </div>
                      <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>{item.name}</span>
                    </div>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: item.color,
                      background: 'rgba(34, 197, 94, 0.1)',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      {item.status}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Response Time Indicator */}
            <div style={{
              marginTop: '20px',
              padding: '16px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.03), rgba(147, 51, 234, 0.03))',
              border: '1px solid rgba(0, 229, 255, 0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Average Response Time</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'hsl(190, 100%, 48%)', marginTop: '2px' }}>&lt; 15 Minutes</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Active Techs Online</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'white', marginTop: '2px' }}>12 Experts</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-grid-hack {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 48px;
          align-items: center;
        }
        @media (max-width: 991px) {
          .hero-grid-hack {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 40px;
          }
          .hero-grid-hack > div {
            align-items: center !important;
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
}
