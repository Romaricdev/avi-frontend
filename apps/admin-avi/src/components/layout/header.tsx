'use client';

/**
 * Header Admin AVI - Navigation responsive
 * - Hamburger menu pour mobile
 * - Recherche adaptative
 * - Actions regroupées sur mobile
 */

import { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Globe,
  HelpCircle,
  Menu,
  X,
} from 'lucide-react';
import { cn } from '@avi/ui';

interface HeaderProps {
  title?: string;
  breadcrumb?: { label: string; href?: string }[];
  onMobileMenuToggle?: () => void;
  isMobileMenuOpen?: boolean;
}

export function Header({ title, breadcrumb, onMobileMenuToggle, isMobileMenuOpen }: HeaderProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock notifications
  const notifications = [
    { id: 1, title: 'Publication réussie', message: '5 dépêches publiées', time: 'Il y a 5 min', unread: true },
    { id: 2, title: 'Planification activée', message: '3 dépêches programmées pour demain', time: 'Il y a 1h', unread: true },
    { id: 3, title: 'Nouvelles dépêches', message: '8 dépêches validées disponibles', time: 'Il y a 2h', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
      {/* Accent line */}
      <div className="h-0.5 bg-gradient-to-r from-[#0891B2] via-[#22D3EE] to-[#0891B2]" />

      <div className="flex items-center justify-between h-14 md:h-16 px-4 md:px-6">
        {/* Left: Hamburger + Breadcrumb & Title */}
        <div className="flex items-center gap-3 md:gap-4 min-w-0 flex-1">
          {/* Mobile hamburger */}
          <button
            onClick={onMobileMenuToggle}
            className="md:hidden p-2 -ml-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Breadcrumb - hidden on mobile */}
          {breadcrumb && breadcrumb.length > 0 && (
            <nav className="hidden md:flex items-center gap-1 text-sm min-w-0">
              {breadcrumb.map((item, index) => (
                <span key={index} className="flex items-center gap-1 truncate">
                  {index > 0 && <span className="text-gray-300 mx-1">/</span>}
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="text-gray-500 hover:text-[#0891B2] transition-colors truncate"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-gray-900 font-medium truncate">{item.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          {/* Mobile title - show last breadcrumb item */}
          {breadcrumb && breadcrumb.length > 0 && (
            <span className="md:hidden text-sm font-medium text-gray-900 truncate">
              {breadcrumb[breadcrumb.length - 1].label}
            </span>
          )}

          {!breadcrumb && title && (
            <h1 className="text-base md:text-lg font-semibold text-gray-900 truncate">{title}</h1>
          )}
        </div>

        {/* Right: Search, Notifications, User */}
        <div className="flex items-center gap-1 md:gap-3 shrink-0">
          {/* Search - expanded on larger screens */}
          <div className="relative">
            {showSearch ? (
              <div className="flex items-center animate-fade-in">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher..."
                  className={cn(
                    'px-3 md:px-4 py-2 text-sm bg-gray-100 border-0 rounded-lg',
                    'focus:ring-2 focus:ring-[#0891B2] focus:bg-white outline-none transition-all',
                    'w-40 md:w-64'
                  )}
                  autoFocus
                  onBlur={() => !searchQuery && setShowSearch(false)}
                />
                <button
                  onClick={() => { setShowSearch(false); setSearchQuery(''); }}
                  className="ml-1 md:ml-2 p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowSearch(true)}
                className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                aria-label="Rechercher"
              >
                <Search className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Help - hidden on mobile */}
          <button className="hidden md:block p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors">
            <HelpCircle className="h-5 w-5" />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#F59E0B] text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                <div className={cn(
                  'absolute top-full mt-2 bg-white rounded-xl border border-gray-200 shadow-xl z-50 animate-scale-in overflow-hidden',
                  'right-0 w-80',
                  'max-w-[calc(100vw-2rem)]' // Prevent overflow on mobile
                )}>
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Notifications</h3>
                    <button className="text-xs text-[#0891B2] hover:underline">Tout marquer lu</button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={cn(
                          'px-4 py-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors',
                          notif.unread && 'bg-cyan-50/50'
                        )}
                      >
                        <div className="flex items-start gap-3">
                          {notif.unread && (
                            <span className="mt-1.5 h-2 w-2 rounded-full bg-[#0891B2] shrink-0" />
                          )}
                          <div className={cn(!notif.unread && 'ml-5')}>
                            <p className="text-sm font-medium text-gray-900">{notif.title}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{notif.message}</p>
                            <p className="text-[10px] text-gray-400 mt-1">{notif.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2 border-t border-gray-100 text-center">
                    <Link href="/notifications" className="text-xs text-[#0891B2] hover:underline">
                      Voir toutes les notifications
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Separator - hidden on mobile */}
          <div className="hidden md:block h-6 w-px bg-gray-200" />

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 md:gap-3 px-1 md:px-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#0891B2] to-[#0E7490] text-white text-sm font-semibold">
                MD
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-sm font-medium text-gray-900">Marie Dupont</p>
                <p className="text-xs text-gray-500">Éditeur diffusion</p>
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400 hidden lg:block" />
            </button>

            {showUserMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                <div className={cn(
                  'absolute right-0 top-full mt-2 bg-white rounded-xl border border-gray-200 shadow-xl z-50 animate-scale-in overflow-hidden',
                  'w-56',
                  'max-w-[calc(100vw-2rem)]'
                )}>
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-medium text-gray-900">Marie Dupont</p>
                    <p className="text-xs text-gray-500">marie.dupont@mincom.cm</p>
                  </div>
                  <div className="py-1">
                    <Link href="/profil" className="dropdown-item">
                      <User className="h-4 w-4" />
                      Mon profil
                    </Link>
                    <Link href="/parametres" className="dropdown-item">
                      <Settings className="h-4 w-4" />
                      Paramètres
                    </Link>
                    <button className="dropdown-item w-full">
                      <Globe className="h-4 w-4" />
                      Langue: Français
                    </button>
                    {/* Help - shown in menu on mobile */}
                    <button className="dropdown-item w-full md:hidden">
                      <HelpCircle className="h-4 w-4" />
                      Aide
                    </button>
                  </div>
                  <div className="border-t border-gray-100 py-1">
                    <Link href="/login" className="dropdown-item dropdown-item-danger">
                      <LogOut className="h-4 w-4" />
                      Déconnexion
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
