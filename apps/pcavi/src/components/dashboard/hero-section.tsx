'use client';

/**
 * HeroSection — Section d'accueil personnalisée du Dashboard
 */

import Link from 'next/link';
import { PenSquare, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  userName: string;
  pendingCount: number;
}

export function HeroSection({ userName, pendingCount }: HeroSectionProps) {
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Bonjour' : currentHour < 18 ? 'Bon après-midi' : 'Bonsoir';

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#E8F4FC] via-white to-[#F0F8FF] border border-[#2273BB]/10 p-6 lg:p-8 mb-6">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#2273BB]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-[#D4A437]/5 rounded-full blur-2xl translate-y-1/2" />
      
      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
            {greeting}, <span className="text-[#2273BB]">{userName}</span>
          </h2>
          <p className="mt-2 text-gray-600 max-w-xl">
            {pendingCount > 0 ? (
              <>
                Vous avez <span className="font-semibold text-amber-600">{pendingCount} dépêche{pendingCount > 1 ? 's' : ''}</span> en attente de validation.
                Consultez votre tableau de bord pour suivre l'activité.
              </>
            ) : (
              <>Bienvenue sur votre espace de travail. Toutes vos dépêches sont à jour.</>
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/rediger"
            className="btn btn-primary group"
          >
            <PenSquare className="h-4 w-4" />
            Nouvelle dépêche
            <ArrowRight className="h-4 w-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
          </Link>
          {pendingCount > 0 && (
            <Link
              href="/depeches/a-valider"
              className="btn btn-secondary"
            >
              Voir les validations ({pendingCount})
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

