import React, { useState } from 'react';
import { Ticket, Send, CheckCircle2, Copy, ArrowRight, AlertTriangle } from 'lucide-react';

export default function TicketPortal({ onTicketCreated, setActiveTab, setTrackedId }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'systems',
    severity: 'medium',
    description: ''
  });

  const [errors, setErrors] = useState({});
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [copied, setCopied] = useState(false);

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.description.trim()) {
      tempErrors.description = 'Please describe your technical issue';
    } else if (formData.description.trim().length < 15) {
      tempErrors.description = 'Please provide a bit more detail (at least 15 characters)';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear field-specific error as they type
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Generate standard random Ticket ID
      const randomId = `RAM-${Math.floor(1000 + Math.random() * 9000)}`;
      const newTicket = {
        id: randomId,
        date: new Date().toLocaleDateString(),
        status: 'Submitted',
        ...formData
      };
      
      // Save to parent state
      onTicketCreated(newTicket);
      
      // Render success screen
      setSubmittedTicket(newTicket);
    }
  };

  const copyToClipboard = () => {
    if (submittedTicket) {
      navigator.clipboard.writeText(submittedTicket.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleTrackTicket = () => {
    if (submittedTicket) {
      setTrackedId(submittedTicket.id);
      setActiveTab('tracker');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      category: 'systems',
      severity: 'medium',
      description: ''
    });
    setSubmittedTicket(null);
    setErrors({});
  };

  if (submittedTicket) {
    return (
      <section className="animate-slide-in" style={{ padding: '80px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="glass-card" style={{
            width: '100%',
            maxWidth: '600px',
            padding: '40px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              background: 'rgba(34, 197, 94, 0.1)',
              color: 'hsl(142, 72%, 50%)',
              border: '1px solid rgba(34, 197, 94, 0.25)',
              boxShadow: '0 0 25px rgba(34, 197, 94, 0.15)'
            }}>
              <CheckCircle2 size={36} />
            </div>

            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '8px' }}>Support Ticket Created!</h2>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.95rem' }}>
                Your ticket has been logged in our queue. A technician will review it shortly.
              </p>
            </div>

            {/* Ticket Info Card */}
            <div style={{
              width: '100%',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              borderRadius: '12px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              textAlign: 'left'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))', fontWeight: 500 }}>TICKET REF ID</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <code style={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: 'hsl(190, 100%, 48%)',
                    fontFamily: 'monospace',
                    letterSpacing: '0.05em'
                  }}>{submittedTicket.id}</code>
                  <button 
                    onClick={copyToClipboard}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: copied ? 'hsl(142, 72%, 50%)' : 'hsl(var(--text-secondary))',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                    title="Copy Ticket ID"
                  >
                    <Copy size={16} />
                  </button>
                </div>
              </div>

              <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.06)' }} />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', display: 'block', marginBottom: '2px' }}>CATEGORY</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, textTransform: 'capitalize' }}>{submittedTicket.category}</span>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', display: 'block', marginBottom: '2px' }}>SEVERITY</span>
                  <span style={{ 
                    fontSize: '0.85rem', 
                    fontWeight: 700, 
                    textTransform: 'uppercase',
                    color: submittedTicket.severity === 'urgent' ? 'hsl(0, 84%, 60%)' : 
                           submittedTicket.severity === 'high' ? 'hsl(38, 92%, 50%)' : 'white'
                  }}>{submittedTicket.severity}</span>
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', display: 'block', marginBottom: '2px' }}>ISSUE SUMMARY</span>
                <p style={{ fontSize: '0.85rem', color: 'hsl(var(--text-secondary))', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {submittedTicket.description}
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              width: '100%',
              marginTop: '8px'
            }}>
              <button
                onClick={handleTrackTicket}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '14px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, hsl(190, 100%, 48%), hsl(263, 90%, 64%))',
                  color: '#050b18',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: '1rem',
                  boxShadow: '0 4px 20px rgba(0, 229, 255, 0.2)',
                  transition: 'all 0.3s ease',
                  width: '100%'
                }}
              >
                Track Ticket Live
                <ArrowRight size={18} />
              </button>
              
              <button
                onClick={resetForm}
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  color: 'white',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease',
                  width: '100%'
                }}
              >
                File Another Request
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="animate-slide-in" style={{ padding: '80px 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="glass-card" style={{
          width: '100%',
          maxWidth: '650px',
          padding: '40px'
        }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            marginBottom: '30px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '48px',
              height: '48px',
              borderRadius: '10px',
              background: 'rgba(0, 229, 255, 0.08)',
              color: 'hsl(190, 100%, 48%)',
              border: '1px solid rgba(0, 229, 255, 0.15)'
            }}>
              <Ticket size={24} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Create Support Ticket</h2>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem' }}>
                Describe your issue and we'll dispatch an engineer immediately.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }} className="form-grid-hack">
              {/* Name */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'hsl(var(--text-secondary))' }}>Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  style={{ borderColor: errors.name ? 'hsl(var(--destructive))' : 'hsl(var(--border))' }}
                />
                {errors.name && <span style={{ fontSize: '0.75rem', color: 'hsl(var(--destructive))', fontWeight: 500 }}>{errors.name}</span>}
              </div>

              {/* Email */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'hsl(var(--text-secondary))' }}>Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. john@company.com"
                  style={{ borderColor: errors.email ? 'hsl(var(--destructive))' : 'hsl(var(--border))' }}
                />
                {errors.email && <span style={{ fontSize: '0.75rem', color: 'hsl(var(--destructive))', fontWeight: 500 }}>{errors.email}</span>}
              </div>
            </div>

            {/* Selects Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {/* Category */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'hsl(var(--text-secondary))' }}>Support Category</label>
                <select name="category" value={formData.category} onChange={handleChange}>
                  <option value="systems">Systems & Desktops</option>
                  <option value="printers">Printer Support</option>
                  <option value="network">Network & Wi-Fi</option>
                  <option value="other">Other / General IT</option>
                </select>
              </div>

              {/* Severity */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'hsl(var(--text-secondary))' }}>Priority Severity</label>
                <select name="severity" value={formData.severity} onChange={handleChange}>
                  <option value="low">Low (General Query)</option>
                  <option value="medium">Medium (Standard Glitch)</option>
                  <option value="high">High (Workflow Affected)</option>
                  <option value="urgent">Urgent (System Down!)</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'hsl(var(--text-secondary))' }}>Describe the Problem</label>
              <textarea 
                name="description" 
                value={formData.description}
                onChange={handleChange}
                placeholder="Please describe what is happening, error messages, and any troubleshooting you have attempted..."
                rows={5}
                style={{ 
                  borderColor: errors.description ? 'hsl(var(--destructive))' : 'hsl(var(--border))',
                  resize: 'vertical'
                }}
              />
              {errors.description && <span style={{ fontSize: '0.75rem', color: 'hsl(var(--destructive))', fontWeight: 500 }}>{errors.description}</span>}
            </div>

            {/* Warning for Urgent */}
            {formData.severity === 'urgent' && (
              <div style={{
                display: 'flex',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '8px',
                background: 'rgba(239, 68, 68, 0.08)',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                color: 'hsl(0, 84%, 60%)',
                fontSize: '0.8rem',
                lineHeight: 1.4
              }}>
                <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  <strong>Urgent Severity selected:</strong> This triggers our priority on-call dispatch. Please ensure your contact details are accurate and your lines are open.
                </span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '14px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, hsl(190, 100%, 48%), hsl(190, 100%, 40%))',
                color: '#050b18',
                border: 'none',
                fontWeight: 700,
                fontSize: '1rem',
                boxShadow: '0 4px 20px rgba(0, 229, 255, 0.25)',
                transition: 'all 0.3s ease',
                marginTop: '10px'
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
              <Send size={16} />
              Submit Support Ticket
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @media (min-width: 576px) {
          .form-grid-hack {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
