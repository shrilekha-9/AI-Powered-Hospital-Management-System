import React, { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { useAuth } from '../../context/AuthContext';

export const NotificationBell = () => {
  const [notifications, setNotifications] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    // Connect to Spring Boot WebSocket Endpoint
    const client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8081/ws'),
      onConnect: () => {
        console.log('Connected to WebSocket!');
        
        // Subscribe to global alerts
        client.subscribe('/topic/alerts', (message) => {
          setNotifications(prev => [message.body, ...prev]);
        });

        // Subscribe to user-specific alerts
        if (user.email) {
          client.subscribe(`/user/${user.email}/queue/notifications`, (message) => {
            setNotifications(prev => [message.body, ...prev]);
          });
        }
      },
      onStompError: (frame) => {
        console.error('Broker reported error: ' + frame.headers['message']);
      }
    });

    client.activate();

    return () => {
      client.deactivate();
    };
  }, [user]);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    if (!isOpen && notifications.length > 0) {
      // Mark as read conceptually (we keep them in list but remove badge if we wanted)
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={toggleDropdown}
        className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition relative"
      >
        <Bell className="w-5 h-5" />
        {notifications.length > 0 && (
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-fade-in">
          <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Notifications</h3>
            <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">{notifications.length} New</span>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-gray-500 text-sm">
                No new notifications.
              </div>
            ) : (
              <ul className="divide-y divide-gray-100">
                {notifications.map((note, idx) => (
                  <li key={idx} className="p-4 hover:bg-gray-50 text-sm text-gray-700">
                    {note}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="p-3 bg-gray-50 border-t border-gray-100 text-center">
            <button 
              onClick={() => setNotifications([])}
              className="text-xs font-bold text-gray-500 hover:text-gray-700 uppercase tracking-wider"
            >
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
