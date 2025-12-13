/**
 * Page Appels — Historique des appels
 */

import { Phone, Video, PhoneIncoming, PhoneOutgoing, PhoneMissed } from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';

const calls = [
  {
    id: 1,
    name: 'Marie Essomba',
    type: 'outgoing',
    callType: 'video',
    date: 'Aujourd\'hui, 14:30',
    duration: '15 min',
  },
  {
    id: 2,
    name: 'Pierre Atanga',
    type: 'incoming',
    callType: 'audio',
    date: 'Aujourd\'hui, 11:00',
    duration: '8 min',
  },
  {
    id: 3,
    name: 'Louis Kamga',
    type: 'missed',
    callType: 'audio',
    date: 'Hier, 16:45',
    duration: null,
  },
  {
    id: 4,
    name: 'Équipe Communication',
    type: 'outgoing',
    callType: 'video',
    date: 'Hier, 10:00',
    duration: '45 min',
    isGroup: true,
  },
];

const typeConfig = {
  incoming: { icon: PhoneIncoming, color: 'text-green-600' },
  outgoing: { icon: PhoneOutgoing, color: 'text-blue-600' },
  missed: { icon: PhoneMissed, color: 'text-red-600' },
};

export default function AppelsPage() {
  return (
    <MainLayout
      title="Appels"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Messagerie', href: '/messagerie' },
        { label: 'Appels' },
      ]}
    >
      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 px-5 py-4">
          <h3 className="font-semibold text-gray-900">Historique des appels</h3>
        </div>

        <div className="divide-y divide-gray-50">
          {calls.map((call) => {
            const config = typeConfig[call.type as keyof typeof typeConfig];
            const TypeIcon = config.icon;

            return (
              <div
                key={call.id}
                className="flex items-center justify-between px-5 py-4 hover:bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium text-white',
                      call.isGroup ? 'bg-purple-500' : 'bg-[#2273BB]'
                    )}
                  >
                    {call.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{call.name}</p>
                    <div className="flex items-center gap-2 text-sm">
                      <TypeIcon className={cn('h-4 w-4', config.color)} />
                      <span className="text-gray-500">{call.date}</span>
                      {call.duration && (
                        <>
                          <span className="text-gray-300">•</span>
                          <span className="text-gray-500">{call.duration}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {call.callType === 'video' ? (
                    <Video className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Phone className="h-5 w-5 text-gray-400" />
                  )}
                  <button className="rounded-lg bg-green-100 p-2 text-green-600 hover:bg-green-200">
                    <Phone className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
}

