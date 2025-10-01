import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { LanguageSelector } from '@/components/ui/language-selector';
import { ArrowRight, Shield } from 'lucide-react';
import simhasthLogo from '@/assets/simhastha_logo.png';
import hackathonBadge from '@/assets/Hackathon.png';
import { LanguageCode, useTranslation } from '@/context/TranslationContext';

interface OnboardingProps {
  onComplete: (language: LanguageCode) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const { language, setLanguage, t, tArray } = useTranslation();
  const navigate = useNavigate();

  const handleNext = () => {
    onComplete(language); // context language is already updated
  };

  const handleAdminLogin = () => {
    try {
      localStorage.setItem('adminAuth', JSON.stringify({ isAuthenticated: true, role: 'admin', ts: Date.now() }));
    } catch {}
    navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen-safe bg-gradient-to-br from-saffron-light via-background to-sky-blue-light flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-32 right-16 w-40 h-40 bg-secondary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-success/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="w-full max-w-sm sm:max-w-md space-y-6 sm:space-y-8 animate-fade-in relative z-10">
        {/* Logo and Title */}
        <div className="text-center space-y-4 sm:space-y-6">
          <div className="relative flex justify-center">
            <div className="relative group">
              <img 
                src={simhasthLogo} 
                alt="Simhasth Saathi Logo" 
                className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl shadow-medium transition-transform duration-300 group-hover:scale-105"
                loading="eager"
              />
              <div className="absolute -bottom-2 -right-2 bg-primary rounded-full p-1.5 sm:p-2 shadow-soft transition-transform duration-300 group-hover:scale-110">
                <Shield className="h-3 w-3 sm:h-4 sm:w-4 text-primary-foreground" />
              </div>
            </div>
            <div className="absolute -top-3 -left-3 bg-card/90 rounded-md p-1 shadow-soft backdrop-blur-sm left-[36px] top-[-40px] sm:left-[40px] sm:top-[-45px]">
                <img
                  src={hackathonBadge}
                  alt="Hackathon Badge"
                  className="h-[40px] w-[80px] sm:h-[50px] sm:w-[100px] object-contain"
                  loading="eager"
                />
              </div>
          </div>
          
          <div className="space-y-2 sm:space-y-3">
            <h1 className="text-responsive-2xl font-bold text-foreground text-saffron-dark font-heading">
              {t('welcomeTitle')}
            </h1>
            <p className="text-muted-foreground text-responsive-base leading-relaxed max-w-sm mx-auto">
              {t('welcomeSubtitle')}
            </p>
          </div>
        </div>

        {/* Enhanced Language Selection with Gradient */}
        <Card className="p-6 sm:p-8 border-2 border-card-border shadow-elegant bg-gradient-card backdrop-blur-sm rounded-2xl transition-all duration-300 hover:shadow-strong hover:scale-[1.01]">
          <div className="space-y-4 sm:space-y-5">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-xl mb-3 shadow-soft">
                <span className="text-2xl">🌐</span>
              </div>
              <h3 className="text-responsive-lg font-bold text-foreground mb-1 font-heading">
                {t('chooseLanguage')}
              </h3>
              <p className="text-xs text-muted-foreground">Select your preferred language</p>
            </div>
            
            <LanguageSelector
              selectedLanguage={language}
              onLanguageChange={setLanguage}
            />
          </div>
        </Card>

        {/* Enhanced Action Buttons with Gradients */}
        <div className="space-y-3">
          <Button
            onClick={handleNext}
            size="lg"
            className="w-full min-h-button bg-gradient-primary hover:opacity-90 text-white shadow-elegant focus-ring touch-button transition-all duration-200 hover:scale-[1.02] font-semibold group"
            aria-label="Continue to next step"
          >
            <span className="flex items-center justify-center gap-3 text-responsive-sm">
              {t('next')}
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </Button>

          <Button
            onClick={handleAdminLogin}
            variant="outline"
            size="lg"
            className="w-full min-h-button border-2 border-primary/30 hover:bg-primary/10 hover:border-primary text-primary shadow-soft focus-ring touch-button transition-all duration-200 hover:scale-[1.02] font-medium"
            aria-label={t('adminLogin')}
          >
            <span className="flex items-center justify-center gap-3 text-responsive-sm">
              <Shield className="h-4 w-4 sm:h-5 sm:w-5" />
              {t('adminLogin')}
            </span>
          </Button>
        </div>

        {/* Enhanced Features with Cards */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {tArray('features').map((feature, index) => (
            <Card 
              key={index} 
              className="text-center p-3 sm:p-4 border-2 border-card-border shadow-soft hover:shadow-medium hover:scale-105 transition-all duration-200 group cursor-pointer bg-gradient-card"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="text-2xl sm:text-3xl mb-2 transition-transform duration-200 group-hover:scale-125 group-hover:rotate-12">
                {['🗺️', '🚨', '🛡️'][index]}
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-tight font-medium">{feature}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
