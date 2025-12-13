'use client';

/**
 * Header — Barre supérieure PCAVI
 * Design institutionnel, sobre
 */

import { Bell, Menu, ChevronRight, User, LogOut, Settings } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  title: string;
  breadcrumb?: { label: string; href?: string }[];
  onMenuClick: () => void;
}

export function Header({ title, breadcrumb, onMenuClick }: HeaderProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Mock notifications
  const notifications = [
    { id: 1, message: 'Nouvelle dépêche à valider', time: 'Il y a 5 min' },
    { id: 2, message: 'Dépêche #124 approuvée', time: 'Il y a 1h' },
    { id: 3, message: 'Commentaire sur la dépêche #120', time: 'Il y a 3h' },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 lg:px-6">
      {/* Left section */}
      <div className="flex items-center gap-4">
        {/* Menu burger mobile */}
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Title & Breadcrumb */}
        <div>
          {breadcrumb && breadcrumb.length > 0 && (
            <nav className="mb-0.5 flex items-center text-xs text-gray-500">
              {breadcrumb.map((item, index) => (
                <span key={index} className="flex items-center">
                  {index > 0 && <ChevronRight className="mx-1 h-3 w-3" />}
                  {item.href ? (
                    <a href={item.href} className="hover:text-[#2273BB]">
                      {item.label}
                    </a>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          <h1 className="text-lg font-semibold text-gray-900 lg:text-xl">
            {title}
          </h1>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserMenu(false);
            }}
            className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-80 rounded-lg border border-gray-200 bg-white shadow-lg">
              <div className="border-b border-gray-100 px-4 py-3">
                <h3 className="font-medium text-gray-900">Notifications</h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="border-b border-gray-50 px-4 py-3 hover:bg-gray-50"
                  >
                    <p className="text-sm text-gray-700">{notif.message}</p>
                    <p className="mt-1 text-xs text-gray-400">{notif.time}</p>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2">
                <a
                  href="#"
                  className="text-xs text-[#2273BB] hover:underline"
                >
                  Voir toutes les notifications
                </a>
              </div>
            </div>
          )}
        </div>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-gray-100"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2273BB] text-sm font-medium text-white">
              JD
            </div>
            <div className="hidden text-left md:block">
              <p className="text-sm font-medium text-gray-900">Jean Dupont</p>
              <p className="text-xs text-gray-500">Rédacteur</p>
            </div>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
              <a
                href="#"
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <User className="h-4 w-4" />
                Mon profil
              </a>
              <a
                href="/parametres"
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <Settings className="h-4 w-4" />
                Paramètres
              </a>
              <hr className="my-1" />
              <button className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                <LogOut className="h-4 w-4" />
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </div>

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
    </header>
  );
}

