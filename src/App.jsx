import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VirtualChallengesSection } from './components/VirtualChallengesSection';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { AthleteAreaSection } from './components/AthleteAreaSection';
import { HallOfFameTicker } from './components/HallOfFameTicker';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PaceCalculator } from './components/PaceCalculator';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { ChallengeModal } from './components/ChallengeModal';
import { ValidateWorkoutModal } from './components/ValidateWorkoutModal';
import { CoachModal } from './components/CoachModal';
import { ToastNotification } from './components/ToastNotification';
import { CookieBanner } from './components/CookieBanner';
import { CookieSettingsModal } from './components/CookieSettingsModal';
import { LegalModal } from './components/LegalModal';
import { FloatingSocialButtons } from './components/FloatingSocialButtons';

export default function App() {
  // State for active challenge progress & gamification
  const [currentDistance, setCurrentDistance] = useState(35.0);
  const [targetDistance, setTargetDistance] = useState(50.0);
  
  // State for sample activity history
  const [workoutHistory, setWorkoutHistory] = useState([
    { sport: 'Corrida de Rua', distance: 10.0, duration: '52', date: 'Hoje, 07:30' },
    { sport: 'Corrida Esteira', distance: 5.0, duration: '27', date: 'Ontem, 18:40' },
    { sport: 'Longão de Domingo', distance: 12.0, duration: '1h 05min', date: 'Há 3 dias' },
    { sport: 'Caminhada Regenerativa', distance: 8.0, duration: '1h 10min', date: 'Há 5 dias' }
  ]);

  // Modal States
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [isChallengeModalOpen, setIsChallengeModalOpen] = useState(false);
  const [isValidationModalOpen, setIsValidationModalOpen] = useState(false);
  const [isCoachModalOpen, setIsCoachModalOpen] = useState(false);
  const [selectedCoachService, setSelectedCoachService] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Legal & LGPD Modals
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState('privacy');
  const [isCookieSettingsOpen, setIsCookieSettingsOpen] = useState(false);

  // Sistema Anti-Cópia & Proteção de Conteúdo FAM RUN
  React.useEffect(() => {
    const handleContextMenu = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      e.preventDefault();
      setToastMessage('🔒 Conteúdo e marcas da FAM RUN protegidos contra cópia.');
    };

    const handleCopyCut = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      e.preventDefault();
      setToastMessage('🔒 A cópia de textos e imagens deste site foi desabilitada.');
    };

    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      // Prevenir Ctrl+C, Cmd+C, Ctrl+U (ver código fonte), Ctrl+S (salvar página), F12 (inspecionar)
      if (
        ((e.ctrlKey || e.metaKey) && ['c', 'C', 'u', 'U', 's', 'S'].includes(e.key)) ||
        e.key === 'F12'
      ) {
        e.preventDefault();
        setToastMessage('🔒 Atalho bloqueado pela proteção de propriedade intelectual.');
      }
    };

    const handleDragStart = (e) => {
      if (e.target.tagName === 'IMG') {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleCopyCut);
    document.addEventListener('cut', handleCopyCut);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('dragstart', handleDragStart);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleCopyCut);
      document.removeEventListener('cut', handleCopyCut);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

  // Handlers
  const handleSelectChallenge = (challenge) => {
    setSelectedChallenge(challenge);
    setIsChallengeModalOpen(true);
  };

  const handleRegisterSuccess = (data) => {
    setToastMessage(`Inscrição confirmada no ${data.challengeTitle}! Bom treino!`);
  };

  const handleWorkoutAdded = (workoutData) => {
    setCurrentDistance(prev => {
      const updated = prev + workoutData.distance;
      return Number(updated.toFixed(1));
    });

    setWorkoutHistory(prev => [
      {
        sport: workoutData.sport,
        distance: workoutData.distance,
        duration: workoutData.duration,
        date: 'Agora mesmo'
      },
      ...prev
    ]);

    if (workoutData.reached100) {
      setToastMessage('🎉 Incrível! Você completou 100% da meta e desbloqueou sua medalha!');
    } else {
      setToastMessage(`+${workoutData.distance} km adicionados ao seu progresso!`);
    }
  };

  const handleOpenAthleteArea = () => {
    const el = document.getElementById('area-atleta');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsValidationModalOpen(true);
    }
  };

  const handleOpenCoachModal = (service = null) => {
    setSelectedCoachService(service);
    setIsCoachModalOpen(true);
  };

  const handleOpenLegalModal = (tab = 'privacy') => {
    setLegalModalTab(tab);
    setIsLegalModalOpen(true);
  };

  const handleSaveCookiePreferences = (prefs) => {
    localStorage.setItem('famrun_cookie_consent', JSON.stringify({
      ...prefs,
      timestamp: new Date().toISOString()
    }));
    setToastMessage('Preferências de cookies salvas com sucesso!');
  };

  const currentProgressPercent = Math.min(Math.round((currentDistance / targetDistance) * 100), 100);

  return (
    <div className="min-h-screen bg-white text-brand-black flex flex-col font-sans selection:bg-brand-green selection:text-black">
      
      {/* Top Fixed Navbar */}
      <Navbar
        onOpenAthleteArea={handleOpenAthleteArea}
        onOpenCoachModal={() => handleOpenCoachModal(null)}
        currentProgress={currentProgressPercent}
      />

      {/* Main Page Flow */}
      <main className="flex-grow">
        
        {/* 1. Hero Section (Nike Run Club Energy) */}
        <HeroSection
          onExploreChallenges={() => {
            const el = document.getElementById('desafios');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenAthleteArea={handleOpenAthleteArea}
          onOpenCoachModal={() => handleOpenCoachModal(null)}
        />

        {/* 2. Virtual Challenges Grid (Brans Eventos Style & E-commerce with 3D Unboxing) */}
        <VirtualChallengesSection
          onSelectChallenge={handleSelectChallenge}
        />

        {/* 3. Coaching Services (Corrida, Ciclismo, Natação, Força, Personal) */}
        <ServicesSection
          onSelectServicePlan={(service) => handleOpenCoachModal(service)}
        />

        {/* 4. How It Works (Simple 4-Step Validation Flow) */}
        <HowItWorksSection
          onOpenAthleteArea={() => setIsValidationModalOpen(true)}
        />

        {/* 5. Gamified Athlete Area & Live Dashboard (Strava Vibes) */}
        <AthleteAreaSection
          currentDistance={currentDistance}
          targetDistance={targetDistance}
          workoutHistory={workoutHistory}
          onOpenValidationModal={() => setIsValidationModalOpen(true)}
          onExploreMoreChallenges={() => {
            const el = document.getElementById('desafios');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 6. Hall of Fame Ticker (Real Athlete Photos & Social Proof) */}
        <HallOfFameTicker />

        {/* 7. Testimonials (Diverse Stories: Senior, Female Cyclist, Triathlete, Teen) */}
        <TestimonialsSection />

        {/* 8. Pace Calculator (Interactive Athletic Tool) */}
        <PaceCalculator />

        {/* 9. FAQ Section */}
        <FAQSection
          onOpenCoachModal={() => handleOpenCoachModal(null)}
        />

      </main>

      {/* Footer */}
      <Footer
        onOpenLegalModal={handleOpenLegalModal}
        onOpenCookieSettings={() => setIsCookieSettingsOpen(true)}
      />

      {/* Challenge Subscription & Checkout Modal (Direct to WhatsApp & PIX) */}
      <ChallengeModal
        challenge={selectedChallenge}
        isOpen={isChallengeModalOpen}
        onClose={() => setIsChallengeModalOpen(false)}
        onRegisterSuccess={handleRegisterSuccess}
      />

      {/* 3-Click Workout Validation Modal with Confetti Celebration */}
      <ValidateWorkoutModal
        isOpen={isValidationModalOpen}
        onClose={() => setIsValidationModalOpen(false)}
        currentDistance={currentDistance}
        targetDistance={targetDistance}
        onWorkoutAdded={handleWorkoutAdded}
      />

      {/* Coaching & WhatsApp Consultation Modal */}
      <CoachModal
        isOpen={isCoachModalOpen}
        onClose={() => setIsCoachModalOpen(false)}
        selectedService={selectedCoachService}
      />

      {/* LGPD Cookie Consent Banner (Bottom Bar) */}
      <CookieBanner
        onOpenSettings={() => setIsCookieSettingsOpen(true)}
        onOpenLegalModal={handleOpenLegalModal}
      />

      {/* Cookie Granular Settings Modal */}
      <CookieSettingsModal
        isOpen={isCookieSettingsOpen}
        onClose={() => setIsCookieSettingsOpen(false)}
        onSavePreferences={handleSaveCookiePreferences}
      />

      {/* Legal & Privacy Policy Modal (Strava Style Layout) */}
      <LegalModal
        isOpen={isLegalModalOpen}
        onClose={() => setIsLegalModalOpen(false)}
        initialTab={legalModalTab}
      />

      {/* Toast Notification Alert */}
      {toastMessage && (
        <ToastNotification
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
      )}

      {/* Floating Animated WhatsApp & Instagram Buttons for High Retention & Conversions */}
      <FloatingSocialButtons />

    </div>
  );
}
