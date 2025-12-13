'use client';

/**
 * Page Messagerie — Interface de messagerie interne
 */

import { useState } from 'react';
import { Search, Send, Phone, Video, MoreVertical, Paperclip, Smile } from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';

const conversations = [
  {
    id: 1,
    name: 'Marie Essomba',
    lastMessage: 'Merci pour le document',
    time: '10:30',
    unread: 2,
    avatar: 'ME',
    online: true,
  },
  {
    id: 2,
    name: 'Équipe Communication',
    lastMessage: 'Réunion confirmée pour demain',
    time: '09:15',
    unread: 0,
    avatar: 'EC',
    isGroup: true,
  },
  {
    id: 3,
    name: 'Pierre Atanga',
    lastMessage: 'Le rapport est prêt',
    time: 'Hier',
    unread: 0,
    avatar: 'PA',
    online: false,
  },
  {
    id: 4,
    name: 'Louis Kamga',
    lastMessage: 'Ok, je valide',
    time: 'Hier',
    unread: 0,
    avatar: 'LK',
    online: true,
  },
];

const messages = [
  {
    id: 1,
    sender: 'Marie Essomba',
    content: 'Bonjour, avez-vous finalisé le communiqué ?',
    time: '10:15',
    isMe: false,
  },
  {
    id: 2,
    sender: 'Moi',
    content: 'Oui, je viens de le soumettre pour validation.',
    time: '10:20',
    isMe: true,
  },
  {
    id: 3,
    sender: 'Marie Essomba',
    content: 'Parfait ! Je le transmets au directeur.',
    time: '10:25',
    isMe: false,
  },
  {
    id: 4,
    sender: 'Marie Essomba',
    content: 'Merci pour le document',
    time: '10:30',
    isMe: false,
  },
];

export default function MessageriePage() {
  const [selectedConversation, setSelectedConversation] = useState(1);
  const [newMessage, setNewMessage] = useState('');

  return (
    <MainLayout
      title="Messagerie"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Messagerie' }]}
    >
      <div className="flex h-[calc(100vh-180px)] overflow-hidden rounded-xl border border-gray-200 bg-white">
        {/* Conversations list */}
        <div className="w-80 shrink-0 border-r border-gray-200">
          {/* Search */}
          <div className="border-b border-gray-100 p-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                className="w-full rounded-lg border border-gray-300 bg-gray-50 py-2 pl-10 pr-4 text-sm focus:border-[#2273BB] focus:outline-none"
              />
            </div>
          </div>

          {/* List */}
          <div className="h-[calc(100%-56px)] overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv.id)}
                className={cn(
                  'flex w-full items-center gap-3 border-b border-gray-50 p-3 text-left transition-colors',
                  selectedConversation === conv.id
                    ? 'bg-[#2273BB]/5'
                    : 'hover:bg-gray-50'
                )}
              >
                <div className="relative">
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium text-white',
                      conv.isGroup ? 'bg-purple-500' : 'bg-[#2273BB]'
                    )}
                  >
                    {conv.avatar}
                  </div>
                  {conv.online && (
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="truncate font-medium text-gray-900">
                      {conv.name}
                    </p>
                    <span className="text-xs text-gray-400">{conv.time}</span>
                  </div>
                  <p className="truncate text-sm text-gray-500">
                    {conv.lastMessage}
                  </p>
                </div>
                {conv.unread > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2273BB] text-xs font-medium text-white">
                    {conv.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex flex-1 flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2273BB] text-sm font-medium text-white">
                ME
              </div>
              <div>
                <p className="font-medium text-gray-900">Marie Essomba</p>
                <p className="text-xs text-green-600">En ligne</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                <Phone className="h-5 w-5" />
              </button>
              <button className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                <Video className="h-5 w-5" />
              </button>
              <button className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn('flex', msg.isMe ? 'justify-end' : 'justify-start')}
                >
                  <div
                    className={cn(
                      'max-w-[70%] rounded-2xl px-4 py-2',
                      msg.isMe
                        ? 'bg-[#2273BB] text-white'
                        : 'bg-gray-100 text-gray-900'
                    )}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <p
                      className={cn(
                        'mt-1 text-right text-xs',
                        msg.isMe ? 'text-white/70' : 'text-gray-400'
                      )}
                    >
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="border-t border-gray-100 p-4">
            <div className="flex items-center gap-2">
              <button className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                <Paperclip className="h-5 w-5" />
              </button>
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Écrivez un message..."
                className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-[#2273BB] focus:outline-none"
              />
              <button className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                <Smile className="h-5 w-5" />
              </button>
              <button className="rounded-lg bg-[#2273BB] p-2 text-white hover:bg-[#1a5a94]">
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

