'use client';

/**
 * Page d'authentification Admin AVI
 * Accès restreint - Portail de diffusion
 * Design distinct mais cohérent avec PCAVI
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, AlertCircle, Globe, Shield } from 'lucide-react';
import { cn } from '@avi/ui';

type Language = 'fr' | 'en';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [language, setLanguage] = useState<Language>('fr');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError(language === 'fr' ? 'Veuillez remplir tous les champs' : 'Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      setError(language === 'fr' ? 'Adresse email invalide' : 'Invalid email address');
      return;
    }

    setIsLoading(true);

    // Simulation de l'authentification (mock)
    setTimeout(() => {
      if (email === 'admin@avi.gov.cm' && password === 'admin') {
        router.push('/');
      } else {
        setError(
          language === 'fr' 
            ? 'Identifiants incorrects. Veuillez réessayer.' 
            : 'Incorrect credentials. Please try again.'
        );
        setIsLoading(false);
      }
    }, 1500);
  };

  const texts = {
    fr: {
      title: 'Portail de Diffusion',
      subtitle: 'Administration AVI',
      emailLabel: 'Adresse email',
      emailPlaceholder: 'votre.nom@avi.gov.cm',
      passwordLabel: 'Mot de passe',
      passwordPlaceholder: '••••••••',
      loginButton: 'Se connecter',
      loggingIn: 'Connexion en cours...',
      forgotPassword: 'Mot de passe oublié ?',
      footer: 'Agence de Presse Gouvernementale - Accès restreint',
      accessNote: 'Accès réservé aux éditeurs de diffusion',
    },
    en: {
      title: 'Broadcast Portal',
      subtitle: 'AVI Administration',
      emailLabel: 'Email address',
      emailPlaceholder: 'your.name@avi.gov.cm',
      passwordLabel: 'Password',
      passwordPlaceholder: '••••••••',
      loginButton: 'Sign in',
      loggingIn: 'Signing in...',
      forgotPassword: 'Forgot password?',
      footer: 'Government Press Agency - Restricted access',
      accessNote: 'Access reserved for broadcast editors',
    },
  };

  const t = texts[language];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      </div>

      {/* Access note bar */}
      <div className="relative z-10 bg-cyan-500/10 backdrop-blur-sm border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center justify-center gap-2 text-xs text-cyan-300">
            <Shield className="h-3 w-3" />
            <span className="font-medium">{t.accessNote}</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8 relative z-10">
        <div className="w-full max-w-md">
          {/* Auth card */}
          <div className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-8 py-8 text-center relative">
              {/* Accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
              
              {/* Logo */}
              <div className="flex justify-center mb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-cyan-600 shadow-lg shadow-cyan-500/30">
                  <span className="text-2xl font-bold text-white">AVI</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-2xl font-bold text-white mb-1">
                {t.title}
              </h1>
              <p className="text-sm text-slate-300">
                {t.subtitle}
              </p>
            </div>

            {/* Form */}
            <div className="px-8 py-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Error message */}
                {error && (
                  <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg animate-fade-in">
                    <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                )}

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    {t.emailLabel}
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      className={cn(
                        'w-full pl-11 pr-4 py-3 rounded-lg border border-gray-300 bg-white',
                        'focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none',
                        'transition-all text-gray-900 placeholder:text-gray-400',
                        error && !email && 'border-red-300 focus:ring-red-500 focus:border-red-500'
                      )}
                      disabled={isLoading}
                      autoFocus
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    {t.passwordLabel}
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <Lock className="h-5 w-5" />
                    </div>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t.passwordPlaceholder}
                      className={cn(
                        'w-full pl-11 pr-12 py-3 rounded-lg border border-gray-300 bg-white',
                        'focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none',
                        'transition-all text-gray-900 placeholder:text-gray-400',
                        error && !password && 'border-red-300 focus:ring-red-500 focus:border-red-500'
                      )}
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      disabled={isLoading}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Forgot password */}
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    className="text-sm text-cyan-600 hover:text-cyan-700 font-medium transition-colors"
                    disabled={isLoading}
                  >
                    {t.forgotPassword}
                  </button>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading || !email || !password}
                  className={cn(
                    'w-full py-3 px-4 rounded-lg font-semibold text-white transition-all',
                    'bg-gradient-to-r from-cyan-600 to-cyan-500',
                    'hover:from-cyan-500 hover:to-cyan-600',
                    'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500',
                    'disabled:opacity-50 disabled:cursor-not-allowed',
                    'shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                  )}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      {t.loggingIn}
                    </span>
                  ) : (
                    t.loginButton
                  )}
                </button>

                {/* Test credentials */}
                <div className="mt-6 p-3 bg-cyan-50 border border-cyan-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-cyan-600 shrink-0 mt-0.5" />
                    <div className="text-xs text-cyan-800">
                      <p className="font-medium mb-1">Test credentials (mock):</p>
                      <p className="font-mono">admin@avi.gov.cm / admin</p>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-100" />

            {/* Footer */}
            <div className="px-8 py-4 bg-gray-50 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Globe className="h-4 w-4" />
                <span>{language === 'fr' ? 'Français' : 'English'}</span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-400">{language === 'fr' ? 'EN' : 'FR'}</span>
              </button>
            </div>
          </div>

          {/* Info below card */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-400">
              {t.footer}
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Version 1.0.0 - © 2024 AVI
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
