import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import TicketPortal from './components/TicketPortal';
import TicketTracker from './components/TicketTracker';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [submittedTickets, setSubmittedTickets] = useState([]);
  const [trackedId, setTrackedId] = useState('');

  const handleTicketCreated = (newTicket) => {
    setSubmittedTickets((prev) => [newTicket, ...prev]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <Hero setActiveTab={setActiveTab} />
            <div style={{
              height: '1px',
              background: 'linear-gradient(to right, transparent, rgba(0, 229, 255, 0.15), transparent)',
              margin: '20px 0'
            }} />
            <Services setActiveTab={setActiveTab} />
          </>
        );
      case 'services':
        return <Services setActiveTab={setActiveTab} />;
      case 'ticket':
        return (
          <TicketPortal 
            onTicketCreated={handleTicketCreated} 
            setActiveTab={setActiveTab} 
            setTrackedId={setTrackedId} 
          />
        );
      case 'tracker':
        return (
          <TicketTracker 
            submittedTickets={submittedTickets} 
            trackedId={trackedId} 
            setTrackedId={setTrackedId} 
          />
        );
      case 'faq':
        return <FAQ />;
      default:
        return <Hero setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      background: 'hsl(var(--bg-dark))',
      color: 'white',
      overflowX: 'hidden'
    }}>
      {/* Dynamic Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main style={{ flexGrow: 1 }}>
        {renderContent()}
      </main>

      {/* Corporate footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
