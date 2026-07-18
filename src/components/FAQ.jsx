import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, AlertCircle, Laptop, Printer, Wifi, Info } from 'lucide-react';

const FAQ_DATA = [
  {
    category: 'systems',
    categoryIcon: Laptop,
    question: 'My laptop is running extremely slow. What should I try first?',
    answer: 'Before raising a ticket, try these steps: 1) Perform a full system restart, which clears active RAM bottlenecks. 2) Close unused background software and excessive browser tabs. 3) Verify if your local disk drive has at least 15% free space. If it continues to freeze, file a Systems ticket so we can inspect for background malware or failing hardware.'
  },
  {
    category: 'printers',
    categoryIcon: Printer,
    question: 'The office printer shows as offline. How do I reconnect?',
    answer: 'First, check that the printer is powered on and does not display any physical error screens (paper jams, empty toner). Second, verify if you are connected to the correct office network. Lastly, on Windows, search for "Printers & Scanners", select the printer, open the print queue, and make sure "Use Printer Offline" under the printer menu is unchecked.'
  },
  {
    category: 'network',
    categoryIcon: Wifi,
    question: 'My internet keeps dropping. How can I fix connection lag?',
    answer: 'Turn your computer\'s Wi-Fi adapter off and back on. If connected to a docking station, check if the physical Ethernet cable is clicked in. If other colleagues are experiencing the same issue, the primary gateway router may need a reset—please log a Network ticket immediately so our network engineer can audit the switch logs.'
  },
  {
    category: 'systems',
    categoryIcon: Laptop,
    question: 'How do I backup my files securely?',
    answer: 'We provide automated cloud syncing through our Enterprise OneDrive / Google Workspace setup. Ensure your sync application is logged in and displays a green tick icon. For critical localized data, we can provision external backup hardware. Submit a ticket if you need assistance configuring local sync folders.'
  },
  {
    category: 'general',
    categoryIcon: Info,
    question: 'What details should I provide when filing a support ticket?',
    answer: 'To help our engineers resolve your issue faster, please include: 1) What specific software/hardware you were using. 2) The exact wording of any error messages. 3) Whether the issue is affecting you only or your entire team. 4) Any troubleshooting actions you already attempted.'
  }
];

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleAccordion = (idx) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  const filteredFaqs = FAQ_DATA.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="animate-slide-in" style={{ padding: '80px 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '50px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 2.5rem)',
            fontWeight: 800,
            background: 'linear-gradient(to right, #ffffff, #93c5fd)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Support Knowledge Base
          </h2>
          <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '1rem' }}>
            Search quick fixes and answers to common printer, network, and system inquiries.
          </p>
        </div>

        {/* Search Input */}
        <div className="glass-card" style={{
          padding: '16px 24px',
          marginBottom: '30px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <Search size={20} color="hsl(190, 100%, 48%)" />
          <input
            type="text"
            placeholder="Search FAQs (e.g. printer, network, slow...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              border: 'none',
              background: 'transparent',
              padding: '4px 0',
              fontSize: '1rem',
              color: 'white',
              boxShadow: 'none',
              borderRadius: 0
            }}
          />
        </div>

        {/* Accordions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, idx) => {
              const isExpanded = expandedIndex === idx;
              const CategoryIcon = faq.categoryIcon;

              return (
                <div 
                  key={idx}
                  className="glass-card"
                  style={{
                    overflow: 'hidden',
                    borderColor: isExpanded ? 'hsla(var(--primary), 0.3)' : 'rgba(255, 255, 255, 0.07)',
                    background: isExpanded ? 'rgba(15, 23, 42, 0.6)' : 'rgba(15, 23, 42, 0.45)',
                  }}
                >
                  {/* Trigger Header */}
                  <button
                    onClick={() => toggleAccordion(idx)}
                    style={{
                      width: '100%',
                      padding: '20px 24px',
                      background: 'transparent',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'left',
                      color: 'white',
                      gap: '16px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexGrow: 1 }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.03)',
                        color: 'hsl(190, 100%, 48%)',
                        border: '1px solid rgba(255, 255, 255, 0.06)'
                      }}>
                        <CategoryIcon size={18} />
                      </div>
                      <span style={{ fontSize: '1rem', fontWeight: 600, lineHeight: 1.4 }}>
                        {faq.question}
                      </span>
                    </div>
                    <div style={{ color: 'hsl(var(--text-muted))' }}>
                      {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </button>

                  {/* Panel Details */}
                  {isExpanded && (
                    <div style={{
                      padding: '0 24px 24px 74px',
                      color: 'hsl(var(--text-secondary))',
                      fontSize: '0.925rem',
                      lineHeight: 1.6,
                      animation: 'slide-in 0.3s ease-out forwards',
                    }}>
                      <div style={{
                        paddingTop: '12px',
                        borderTop: '1px solid rgba(255, 255, 255, 0.06)'
                      }}>
                        {faq.answer}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '40px',
              color: 'hsl(var(--text-muted))',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px'
            }}>
              <AlertCircle size={32} color="hsl(var(--text-muted))" />
              <span>No answers found matching "{searchTerm}". Try general terms or file a ticket.</span>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
