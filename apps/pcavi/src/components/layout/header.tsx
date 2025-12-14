'use client';

/**
 * Header — Barre supérieure PCAVI
 * Design institutionnel moderne avec gradient et accent doré
 */

import { Bell, Menu, ChevronRight, User, LogOut, Settings, Search } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@avi/ui';

interface HeaderProps {
  title: string;
  breadcrumb?: { label: string; href?: string }[];
  onMenuClick: () => void;
  variant?: 'default' | 'minimal';
}

export function Header({ title, breadcrumb, onMenuClick, variant = 'default' }: HeaderProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const notifications = [
    { id: 1, message: 'Nouvelle dépêche à valider', time: 'Il y a 5 min', unread: true },
    { id: 2, message: 'Dépêche #124 approuvée par le Directeur', time: 'Il y a 1h', unread: true },
    { id: 3, message: 'Commentaire sur la dépêche #120', time: 'Il y a 3h', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  if (variant === 'minimal') {
    return (
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-white/95 backdrop-blur-sm px-4 lg:px-6 border-b border-gray-100">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-sm text-gray-500">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs text-gray-400">
            <span className="h-2 w-2 rounded-full bg-gray-300" />
            Non sauvegardé
          </span>
        </div>
      </header>
    );
  }

  return (
    <>
      {/* Header principal avec gradient */}
      <header className="sticky top-0 z-30">
        {/* Bande gradient */}
        <div className="gradient-header h-16 flex items-center justify-between px-4 lg:px-6">
          {/* Left section */}
          <div className="flex items-center gap-4">
            {/* Menu burger mobile */}
            <button
              onClick={onMenuClick}
              className="rounded-lg p-2 text-white/80 hover:bg-white/10 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Title & Breadcrumb */}
            <div>
              {breadcrumb && breadcrumb.length > 0 && (
                <nav className="mb-0.5 flex items-center text-xs text-white/60">
                  {breadcrumb.map((item, index) => (
                    <span key={index} className="flex items-center">
                      {index > 0 && <ChevronRight className="mx-1 h-3 w-3" />}
                      {item.href ? (
                        <a href={item.href} className="hover:text-white transition-colors">
                          {item.label}
                        </a>
                      ) : (
                        <span className="text-white/80">{item.label}</span>
                      )}
                    </span>
                  ))}
                </nav>
              )}
              <h1 className="text-lg font-semibold text-white lg:text-xl">
                {title}
              </h1>
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-1">
            {/* Search button */}
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="rounded-lg p-2.5 text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowUserMenu(false);
                }}
                className="relative rounded-lg p-2.5 text-white/70 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-full mt-2 w-80 rounded-xl border border-gray-200 bg-white shadow-lg animate-fade-in overflow-hidden">
                  <div className="border-b border-gray-100 px-4 py-3 flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Notifications</h3>
                    <span className="text-xs text-[#2273BB] hover:underline cursor-pointer">Tout marquer comme lu</span>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={cn(
                          'px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-0',
                          notif.unread && 'bg-blue-50/50'
                        )}
                      >
                        <div className="flex gap-3">
                          {notif.unread && (
                            <span className="mt-1.5 h-2 w-2 rounded-full bg-[#2273BB] shrink-0" />
                          )}
                          <div className={cn(!notif.unread && 'ml-5')}>
                            <p className="text-sm text-gray-700">{notif.message}</p>
                            <p className="mt-1 text-xs text-gray-400">{notif.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-100 px-4 py-2.5 bg-gray-50">
                    <a
                      href="#"
                      className="text-xs font-medium text-[#2273BB] hover:underline"
                    >
                      Voir toutes les notifications →
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Separator */}
            <div className="mx-2 h-8 w-px bg-white/20" />

            {/* User menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowUserMenu(!showUserMenu);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-white/10 transition-colors"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-semibold text-white ring-2 ring-white/30">
                  JD
                </div>
                <div className="hidden text-left lg:block">
                  <p className="text-sm font-medium text-white">Jean Dupont</p>
                  <p className="text-xs text-white/60">Rédacteur principal</p>
                </div>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-gray-200 bg-white py-2 shadow-lg animate-fade-in overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-medium text-gray-900">Jean Dupont</p>
                    <p className="text-xs text-gray-500">jean.dupont@mincom.cm</p>
                  </div>
                  <div className="py-1">
                    <a
                      href="#"
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <User className="h-4 w-4 text-gray-400" />
                      Mon profil
                    </a>
                    <a
                      href="/parametres"
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <Settings className="h-4 w-4 text-gray-400" />
                      Paramètres
                    </a>
                  </div>
                  <div className="border-t border-gray-100 pt-1">
                    <button className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                      <LogOut className="h-4 w-4" />
                      Déconnexion
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Ligne d'accent dorée */}
        <div className="h-0.5 bg-gradient-to-r from-[#D4A437] via-[#E8C068] to-[#D4A437]" />
      </header>

      {/* Search overlay */}
      {showSearch && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-24 animate-fade-in">
          <div className="w-full max-w-2xl mx-4 bg-white rounded-xl shadow-2xl animate-slide-up">
            <div className="p-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher une dépêche, un utilisateur, une entité..."
                  className="w-full pl-12 pr-4 py-4 text-lg border-0 focus:outline-none focus:ring-0"
                  autoFocus
                />
              </div>
            </div>
            <div className="border-t border-gray-100 px-4 py-3">
              <p className="text-xs text-gray-400">
                Appuyez sur <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-600">Échap</kbd> pour fermer
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowSearch(false)}
            className="fixed inset-0 z-[-1]"
          />
        </div>
      )}

      {/* Click outside to close menus */}
      {(showNotifications || showUserMenu) && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => {
            setShowNotifications(false);
            setShowUserMenu(false);
          }}
        />
      )}
    </>
  );
}
