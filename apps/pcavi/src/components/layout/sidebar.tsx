'use client';

/**
 * Sidebar — Navigation principale PCAVI
 * Design institutionnel, sobre, professionnel
 */

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  PenSquare,
  GitBranch,
  MessageSquare,
  Building2,
  Users,
  Library,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@avi/ui';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  children?: { label: string; href: string }[];
}

const navigation: NavItem[] = [
  {
    label: 'Tableau de bord',
    href: '/',
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    label: 'Dépêches',
    href: '/depeches',
    icon: <FileText className="h-5 w-5" />,
    children: [
      { label: 'Toutes les dépêches', href: '/depeches' },
      { label: 'Brouillons', href: '/depeches/brouillons' },
      { label: 'Soumises', href: '/depeches/soumises' },
      { label: 'À valider', href: '/depeches/a-valider' },
      { label: 'Validées', href: '/depeches/validees' },
      { label: 'Rejetées', href: '/depeches/rejetees' },
      { label: 'Archivées', href: '/depeches/archivees' },
    ],
  },
  {
    label: 'Rédiger',
    href: '/rediger',
    icon: <PenSquare className="h-5 w-5" />,
    children: [
      { label: 'Nouvelle dépêche', href: '/rediger' },
      { label: 'Importer', href: '/rediger/importer' },
    ],
  },
  {
    label: 'Workflow',
    href: '/workflow',
    icon: <GitBranch className="h-5 w-5" />,
    children: [
      { label: 'Vue générale', href: '/workflow' },
      { label: 'Timeline', href: '/workflow/timeline' },
      { label: 'Historique', href: '/workflow/historique' },
    ],
  },
  {
    label: 'Messagerie',
    href: '/messagerie',
    icon: <MessageSquare className="h-5 w-5" />,
    children: [
      { label: 'Conversations', href: '/messagerie' },
      { label: 'Groupes', href: '/messagerie/groupes' },
      { label: 'Appels', href: '/messagerie/appels' },
    ],
  },
  {
    label: 'Entités',
    href: '/entites',
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    label: 'Utilisateurs',
    href: '/utilisateurs',
    icon: <Users className="h-5 w-5" />,
    children: [
      { label: 'Liste', href: '/utilisateurs' },
      { label: 'Créer', href: '/utilisateurs/creer' },
      { label: 'Rôles', href: '/utilisateurs/roles' },
    ],
  },
  {
    label: 'Librairie',
    href: '/librairie',
    icon: <Library className="h-5 w-5" />,
  },
  {
    label: 'Statistiques',
    href: '/statistiques',
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    label: 'Paramètres',
    href: '/parametres',
    icon: <Settings className="h-5 w-5" />,
    children: [
      { label: 'Général', href: '/parametres' },
      { label: 'Workflow', href: '/parametres/workflow' },
      { label: 'Langues', href: '/parametres/langues' },
      { label: 'Catégories', href: '/parametres/categories' },
      { label: 'Notifications', href: '/parametres/notifications' },
      { label: 'Système', href: '/parametres/systeme' },
    ],
  },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>(['Dépêches']);

  const toggleExpanded = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Overlay mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 h-full w-64 bg-[#1a2744] text-white transition-transform duration-300 lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Header Sidebar */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2273BB]">
              <span className="text-sm font-bold">PC</span>
            </div>
            <div>
              <h1 className="text-base font-semibold">PCAVI</h1>
              <p className="text-[10px] text-gray-400">Collecte Interne</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="h-[calc(100%-4rem)] overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {navigation.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <div>
                    <button
                      onClick={() => toggleExpanded(item.label)}
                      className={cn(
                        'flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors',
                        isActive(item.href)
                          ? 'bg-[#2273BB] text-white'
                          : 'text-gray-300 hover:bg-white/10'
                      )}
                    >
                      <span className="flex items-center gap-3">
                        {item.icon}
                        {item.label}
                      </span>
                      {expandedItems.includes(item.label) ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </button>
                    {expandedItems.includes(item.label) && (
                      <ul className="ml-4 mt-1 space-y-1 border-l border-white/10 pl-4">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className={cn(
                                'block rounded-lg px-3 py-2 text-sm transition-colors',
                                pathname === child.href
                                  ? 'bg-[#2273BB]/50 text-white'
                                  : 'text-gray-400 hover:bg-white/10 hover:text-white'
                              )}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                      isActive(item.href)
                        ? 'bg-[#2273BB] text-white'
                        : 'text-gray-300 hover:bg-white/10'
                    )}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}

