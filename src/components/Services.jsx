import React, { useState } from 'react';
import { 
  Laptop, Printer, Wifi, ChevronDown, ChevronUp, CheckCircle, 
  Cpu, HardDrive, Shield, Globe, RefreshCw, Key 
} from 'lucide-react';

export default function Services({ setActiveTab }) {
  const [expandedCard, setExpandedCard] = useState(null);

  const servicesData = [
    {
      id: 'systems',
      title: 'Systems & Desktops',
      icon: Laptop,
      color: 'hsl(190, 100%, 48%)',
      shortDesc: 'Complete diagnostic and troubleshooting support for company workstations, laptops, and server units.',
      longDesc: 'Our certified systems technicians ensure that your workstations and laptops deliver peak performance. We manage everything from system patches to storage upgrades, keeping your staff productive and secure.',
      features: [
        'OS installation, upgrades & troubleshooting (Windows, macOS, Linux)',
        'Comprehensive malware, ransomware & virus removal',
        'System performance optimization & cleanup services',
        'Hardware diagnostics and part replacement (SSD, RAM, Motherboard)',
        'Data recovery, backup systems config, and cloud storage setups',
        'Active Directory & user access management configuration'
      ],
      extraIcons: [Cpu, HardDrive, RefreshCw]
    },
    {
      id: 'printers',
      title: 'Printer Support',
      icon: Printer,
      color: 'hsl(263, 90%, 64%)',
      shortDesc: 'End-to-end setups, wireless linking, driver management, and printer queue optimization.',
      longDesc: 'Don\'t let printing errors halt your business operations. We resolve driver conflicts, configure network sharing, and manage local or multi-function printer operations efficiently.',
      features: [
        'Network printer sharing & wireless setup across local networks',
        'Advanced driver installation, conflict resolution & firmware upgrades',
        'Spooler troubleshooting and print queue clearing',
        'Multi-function printer configuration (Scan-to-Email, Fax, Cloud Print)',
        'Hardware diagnostics (rollers, paper feed, fuser errors)',
        'Plotter & label printer configuration'
      ],
      extraIcons: [HardDrive, RefreshCw, Cpu]
    },
    {
      id: 'network',
      title: 'Network & Connectivity',
      icon: Wifi,
      color: '#ec4899', /* Pink/Magenta accent for networking */
      shortDesc: 'Wi-Fi designs, secure router configurations, firewall management, and speed audits.',
      longDesc: 'A stable, fast, and secure network is the backbone of modern work. We design, optimize, and secure your wired and wireless infrastructure, providing seamless connections both in-office and remotely.',
      features: [
        'Enterprise router, switch & firewall deployment',
        'Wi-Fi mesh system design and dead-zone audits',
        'Secure remote access configuration (VPN & MFA)',
        'IP addressing configuration, DHCP, and DNS maintenance',
        'Broadband speed audits & ISP issue negotiation support',
        'Network cabling checks and patch panel cleanup'
      ],
      extraIcons: [Globe, Shield, Key]
    }
  ];

  const toggleExpand = (id) => {
    if (expandedCard === id) {
      setExpandedCard(null);
    } else {
      setExpandedCard(id);
    }
  };

  return (
    <section id="services-section" className="animate-slide-in" style={{
      padding: '80px 0',
      position: 'relative'
    }}>
      <div className="container">
        {/* Header */}
        <div style={{
          textAlign: 'center',
          maxWidth: '700px',
          margin: '0 auto 60px auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            fontWeight: 800,
            background: 'linear-gradient(to right, #ffffff, #93c5fd)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Support We Provide
          </h2>
          <p style={{
            color: 'hsl(var(--text-secondary))',
            fontSize: '1.05rem',
            lineHeight: 1.6
          }}>
            From simple workplace hardware problems to complex networking setups, our expert engineering team covers it all.
          </p>
        </div>

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '30px'
        }}>
          {servicesData.map((service) => {
            const Icon = service.icon;
            const isExpanded = expandedCard === service.id;
            
            return (
              <div 
                key={service.id} 
                className="glass-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: 'fit-content',
                  overflow: 'hidden',
                  borderColor: isExpanded ? `hsla(var(--primary), 0.4)` : 'rgba(255, 255, 255, 0.07)',
                  background: isExpanded ? 'rgba(15, 23, 42, 0.7)' : 'rgba(15, 23, 42, 0.45)',
                  boxShadow: isExpanded ? `0 16px 40px rgba(0, 229, 255, 0.08)` : '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
                }}
              >
                {/* Header Section */}
                <div style={{
                  padding: '30px 30px 20px 30px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '56px',
                    height: '56px',
                    borderRadius: '12px',
                    background: `rgba(${service.id === 'systems' ? '0, 229, 255' : service.id === 'printers' ? '147, 51, 234' : '236, 72, 153'}, 0.1)`,
                    color: service.color,
                    border: `1px solid rgba(${service.id === 'systems' ? '0, 229, 255' : service.id === 'printers' ? '147, 51, 234' : '236, 72, 153'}, 0.25)`,
                    boxShadow: `0 0 20px rgba(${service.id === 'systems' ? '0, 229, 255' : service.id === 'printers' ? '147, 51, 234' : '236, 72, 153'}, 0.1)`
                  }}>
                    <Icon size={28} />
                  </div>
                  
                  {/* Decorative subicons row */}
                  <div style={{ display: 'flex', gap: '8px', opacity: 0.4 }}>
                    {service.extraIcons.map((SubIcon, sIdx) => (
                      <SubIcon key={sIdx} size={16} color="white" />
                    ))}
                  </div>
                </div>

                {/* Content Section */}
                <div style={{ padding: '0 30px 20px 30px', flexGrow: 1 }}>
                  <h3 style={{
                    fontSize: '1.4rem',
                    fontWeight: 700,
                    marginBottom: '12px',
                    color: 'white'
                  }}>
                    {service.title}
                  </h3>
                  <p style={{
                    color: 'hsl(var(--text-secondary))',
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                    marginBottom: '20px'
                  }}>
                    {service.shortDesc}
                  </p>

                  {/* Expandable Section */}
                  {isExpanded && (
                    <div style={{
                      marginTop: '20px',
                      paddingTop: '20px',
                      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                      animation: 'slide-in 0.4s ease-out forwards'
                    }}>
                      <p style={{
                        color: 'hsl(var(--text-primary))',
                        fontSize: '0.9rem',
                        lineHeight: 1.6,
                        marginBottom: '16px'
                      }}>
                        {service.longDesc}
                      </p>
                      <h4 style={{
                        fontSize: '0.85rem',
                        color: 'hsl(190, 100%, 48%)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '12px',
                        fontWeight: 700
                      }}>
                        Technical Capabilities:
                      </h4>
                      <ul style={{
                        listStyle: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px'
                      }}>
                        {service.features.map((feature, fIdx) => (
                          <li key={fIdx} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                            fontSize: '0.85rem',
                            color: 'hsl(var(--text-secondary))'
                          }}>
                            <CheckCircle size={14} color={service.color} style={{ marginTop: '3px', flexShrink: 0 }} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Footer Expand Button */}
                <div style={{
                  padding: '16px 30px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                  background: 'rgba(0, 0, 0, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <button 
                    onClick={() => toggleExpand(service.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'transparent',
                      border: 'none',
                      color: 'white',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      transition: 'color 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'hsl(190, 100%, 48%)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
                  >
                    {isExpanded ? (
                      <>Hide Details <ChevronUp size={16} /></>
                    ) : (
                      <>View Support Details <ChevronDown size={16} /></>
                    )}
                  </button>

                  <button
                    onClick={() => setActiveTab('ticket')}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '6px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: 'hsl(var(--text-primary))',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = service.color;
                      e.currentTarget.style.borderColor = service.color;
                      e.currentTarget.style.color = '#050b18';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.color = 'hsl(var(--text-primary))';
                    }}
                  >
                    Get Help
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
