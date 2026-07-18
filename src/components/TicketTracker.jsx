import React, { useState, useEffect } from 'react';
import { Search, Loader, ShieldCheck, User, Calendar, AlertCircle } from 'lucide-react';

// Preset mock tickets to allow the user to test the tracking system out of the box
const MOCK_TICKETS = {
  'RAM-8821': {
    id: 'RAM-8821',
    name: 'Sarah Connor',
    email: 'sarah@cyberdyne.com',
    category: 'systems',
    severity: 'high',
    description: 'Workstation experiencing repeated blue screen (BSOD) crashes after the recent Windows Update. Logs show memory management errors.',
    date: '07/10/2026',
    status: 'In Progress',
    technician: 'Marcus Wright (Senior Systems Specialist)',
    eta: 'Today, 2:00 PM'
  },
  'RAM-4432': {
    id: 'RAM-4432',
    name: 'Miles Dyson',
    email: 'miles@cyberdyne.com',
    category: 'printers',
    severity: 'medium',
    description: 'Departmental multi-function printer is refusing to process scanner outputs. Scanning to email returns network timeout codes.',
    date: '07/09/2026',
    status: 'Resolved',
    technician: 'John Connor (Printer Network Support)',
    eta: 'Completed'
  },
  'RAM-1002': {
    id: 'RAM-1002',
    name: 'John Connor',
    email: 'leader@resistance.net',
    category: 'network',
    severity: 'urgent',
    description: 'Office router is dropping WAN connectivity periodically every 20-30 minutes. Threat of complete disruption.',
    date: '07/11/2026',
    status: 'Under Review',
    technician: 'T-800 (Security & Network Specialist)',
    eta: 'Within 30 mins'
  }
};

const STEPS = [
  { label: 'Submitted', desc: 'Ticket logged in database' },
  { label: 'Under Review', desc: 'Assigned to triage team' },
  { label: 'Technician Assigned', desc: 'Expert allocated to problem' },
  { label: 'In Progress', desc: 'Fix is actively being applied' },
  { label: 'Resolved', desc: 'Work complete & verified' }
];

export default function TicketTracker({ submittedTickets = [], trackedId, setTrackedId }) {
  const [searchId, setSearchId] = useState(trackedId || '');
  const [activeTicket, setActiveTicket] = useState(null);
  const [searching, setSearching] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle setting active ticket when trackedId prop changes (e.g. from Ticket Success portal)
  useEffect(() => {
    if (trackedId) {
      setSearchId(trackedId);
      handleSearch(trackedId);
    }
  }, [trackedId, submittedTickets]);

  const handleSearch = (idToSearch) => {
    const id = (idToSearch || searchId).trim().toUpperCase();
    if (!id) {
      setErrorMsg('Please enter a ticket reference ID');
      setActiveTicket(null);
      return;
    }

    setSearching(true);
    setErrorMsg('');

    // Simulate database lookup latency
    setTimeout(() => {
      // Check in user submitted tickets first
      let ticket = submittedTickets.find(t => t.id.toUpperCase() === id);
      
      // If not found, check mock preset tickets
      if (!ticket) {
        ticket = MOCK_TICKETS[id];
      }

      if (ticket) {
        setActiveTicket(ticket);
        setErrorMsg('');
      } else {
        setErrorMsg(`No ticket found matching reference ID "${id}"`);
        setActiveTicket(null);
      }
      setSearching(false);
    }, 800);
  };

  const getStepIndex = (status) => {
    switch (status.toLowerCase()) {
      case 'submitted': return 0;
      case 'under review': return 1;
      case 'assigned':
      case 'technician assigned': return 2;
      case 'in progress': return 3;
      case 'resolved':
      case 'completed': return 4;
      default: return 0;
    }
  };

  const currentStepIdx = activeTicket ? getStepIndex(activeTicket.status) : 0;

  return (
    <section className="animate-slide-in" style={{ padding: '80px 0' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {/* Search Panel Card */}
        <div className="glass-card" style={{
          width: '100%',
          maxWidth: '650px',
          padding: '30px',
          marginBottom: '30px'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '10px' }}>Track Support Ticket</h2>
          <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem', marginBottom: '24px' }}>
            Check the real-time resolution status of your support request.
          </p>

          {/* Search bar */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ position: 'relative', flexGrow: 1 }}>
              <Search size={18} color="hsl(var(--text-muted))" style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)'
              }} />
              <input
                type="text"
                placeholder="Enter Ticket ID (e.g. RAM-8821)"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                style={{
                  width: '100%',
                  paddingLeft: '44px',
                  textTransform: 'uppercase'
                }}
              />
            </div>
            <button
              onClick={() => handleSearch()}
              disabled={searching}
              style={{
                padding: '0 24px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, hsl(190, 100%, 48%), hsl(190, 100%, 40%))',
                color: '#050b18',
                border: 'none',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                opacity: searching ? 0.7 : 1
              }}
            >
              {searching ? <Loader className="animate-pulse-glow" size={16} /> : 'Search'}
            </button>
          </div>

          {errorMsg && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: 'hsl(0, 84%, 60%)',
              fontSize: '0.85rem',
              marginTop: '12px',
              fontWeight: 500
            }}>
              <AlertCircle size={14} />
              {errorMsg}
            </div>
          )}

          {/* Preset options */}
          <div style={{ marginTop: '20px' }}>
            <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Try Clicking a Demo Ticket ID:
            </span>
            <div style={{ display: 'flex', gap: '10px', marginTop: '8px', flexWrap: 'wrap' }}>
              {Object.keys(MOCK_TICKETS).map((id) => (
                <button
                  key={id}
                  onClick={() => {
                    setSearchId(id);
                    setTrackedId(id);
                    handleSearch(id);
                  }}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: 'hsl(190, 100%, 48%)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(0, 229, 255, 0.06)';
                    e.currentTarget.style.borderColor = 'rgba(0, 229, 255, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  }}
                >
                  {id} ({MOCK_TICKETS[id].status})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Tracking Status Details */}
        {activeTicket && (
          <div className="glass-card animate-slide-in" style={{
            width: '100%',
            maxWidth: '650px',
            padding: '30px'
          }}>
            {/* Header info */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              paddingBottom: '20px',
              marginBottom: '30px',
              flexWrap: 'wrap',
              gap: '16px'
            }}>
              <div>
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'hsl(190, 100%, 48%)',
                  background: 'rgba(0, 229, 255, 0.08)',
                  padding: '4px 10px',
                  borderRadius: '12px',
                  display: 'inline-block',
                  marginBottom: '8px'
                }}>
                  {activeTicket.id}
                </span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{activeTicket.name}</h3>
                <span style={{ fontSize: '0.85rem', color: 'hsl(var(--text-secondary))' }}>Category: <strong style={{ textTransform: 'capitalize' }}>{activeTicket.category}</strong></span>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: activeTicket.status === 'Resolved' || activeTicket.status === 'Completed' ? 'hsl(142, 72%, 50%)' :
                         activeTicket.status === 'In Progress' ? 'hsl(190, 100%, 48%)' : 'hsl(38, 92%, 50%)',
                  background: activeTicket.status === 'Resolved' || activeTicket.status === 'Completed' ? 'rgba(34, 197, 94, 0.08)' :
                              activeTicket.status === 'In Progress' ? 'rgba(0, 229, 255, 0.08)' : 'rgba(245, 158, 11, 0.08)',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  border: `1px solid ${activeTicket.status === 'Resolved' || activeTicket.status === 'Completed' ? 'rgba(34, 197, 94, 0.15)' :
                                       activeTicket.status === 'In Progress' ? 'rgba(0, 229, 255, 0.15)' : 'rgba(245, 158, 11, 0.15)'}`,
                  display: 'inline-block',
                  marginBottom: '6px'
                }}>
                  {activeTicket.status}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Submitted: {activeTicket.date}</div>
              </div>
            </div>

            {/* Stepper progress */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              position: 'relative',
              paddingLeft: '32px',
              marginBottom: '30px'
            }}>
              {/* Stepper background line */}
              <div style={{
                position: 'absolute',
                left: '11px',
                top: '12px',
                bottom: '12px',
                width: '2px',
                background: 'rgba(255, 255, 255, 0.06)'
              }} />
              
              {/* Stepper active line */}
              <div style={{
                position: 'absolute',
                left: '11px',
                top: '12px',
                height: `${(currentStepIdx / (STEPS.length - 1)) * 100}%`,
                width: '2px',
                background: 'linear-gradient(to bottom, hsl(190, 100%, 48%), hsl(263, 90%, 64%))',
                boxShadow: '0 0 10px rgba(0, 229, 255, 0.5)',
                transition: 'height 0.6s ease'
              }} />

              {/* Stepper items */}
              {STEPS.map((step, idx) => {
                const isCompleted = idx < currentStepIdx;
                const isActive = idx === currentStepIdx;
                const isPending = idx > currentStepIdx;

                let nodeBg = 'rgba(15, 23, 42, 1)';
                let nodeBorder = 'rgba(255, 255, 255, 0.08)';
                let labelColor = 'hsl(var(--text-muted))';

                if (isActive) {
                  nodeBg = 'hsl(190, 100%, 48%)';
                  nodeBorder = 'hsl(190, 100%, 48%)';
                  labelColor = 'white';
                } else if (isCompleted) {
                  nodeBg = 'hsl(263, 90%, 64%)';
                  nodeBorder = 'hsl(263, 90%, 64%)';
                  labelColor = 'hsl(var(--text-primary))';
                }

                return (
                  <div key={idx} style={{ position: 'relative', display: 'flex', gap: '16px' }}>
                    {/* Circle Node */}
                    <div style={{
                      position: 'absolute',
                      left: '-32px',
                      top: '4px',
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: nodeBg,
                      border: `2px solid ${nodeBorder}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isActive ? '0 0 12px hsl(190, 100%, 48% / 0.5)' : 'none',
                      transition: 'all 0.3s ease',
                      zIndex: 2
                    }}>
                      {isCompleted && (
                        <span style={{ fontSize: '10px', fontWeight: 800, color: '#050b18' }}>✓</span>
                      )}
                      {isActive && (
                        <span style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: '#050b18',
                          display: 'inline-block'
                        }} />
                      )}
                    </div>

                    {/* Step description */}
                    <div>
                      <h4 style={{
                        fontSize: '0.95rem',
                        fontWeight: isActive || isCompleted ? 600 : 500,
                        color: labelColor,
                        transition: 'color 0.3s ease'
                      }}>
                        {step.label}
                      </h4>
                      <p style={{
                        fontSize: '0.8rem',
                        color: isActive ? 'hsl(var(--text-secondary))' : 'hsl(var(--text-muted))'
                      }}>{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Engineer Assignment Details */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              padding: '20px'
            }}>
              <h4 style={{
                fontSize: '0.8rem',
                color: 'hsl(var(--text-muted))',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '12px',
                fontWeight: 700
              }}>
                Engineer & Dispatch Logs
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
                  <User size={16} color="hsl(190, 100%, 48%)" />
                  <span>
                    <strong style={{ color: 'hsl(var(--text-muted))' }}>Technician:</strong>{' '}
                    {activeTicket.technician || 'Allocating based on priority...'}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
                  <Calendar size={16} color="hsl(190, 100%, 48%)" />
                  <span>
                    <strong style={{ color: 'hsl(var(--text-muted))' }}>Est. Resolution:</strong>{' '}
                    {activeTicket.eta || 'Calculating...'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
