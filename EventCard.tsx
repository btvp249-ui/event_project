import React from 'react';
import { Event } from '../types';

interface EventCardProps {
    event: Event;
    onSelectEvent: (event: Event) => void;
    isRegistered: boolean;
    isWaitlisted: boolean;
}

const EventCard: React.FC<EventCardProps> = ({ event, onSelectEvent, isRegistered, isWaitlisted }) => {
    const eventDate = new Date(event.date);
    
    const handleShareClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        // The <a> tag will handle navigation
    };

    const getStatus = () => {
        if (isRegistered) return { text: 'Registered', color: 'bg-green-500' };
        if (isWaitlisted) return { text: 'On Waitlist', color: 'bg-yellow-500' };
        if (event.seatsAvailable > 0) return { text: 'Register', color: 'bg-srm-blue' };
        return { text: 'Join Waitlist', color: 'bg-orange-500' };
    };
    const status = getStatus();

    return (
        <div 
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 cursor-pointer group flex flex-col"
            onClick={() => onSelectEvent(event)}
        >
            <div className="relative">
                <img src={event.imageUrl} alt={event.title} className="w-full h-48 object-cover" />
                <div className={`absolute top-2 right-2 px-3 py-1 text-sm font-semibold text-white rounded-full ${status.color}`}>
                    {status.text}
                </div>
                 <div className="absolute bottom-0 left-0 bg-black bg-opacity-50 text-white p-2 w-full">
                    <h3 className="text-lg font-bold truncate">{event.title}</h3>
                </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    <span>{eventDate.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    <span>{event.venue}</span>
                </div>
                <div className="mt-auto flex justify-between items-center text-sm pt-4 border-t border-gray-200 dark:border-gray-700">
                    <span className="px-2 py-1 bg-srm-blue/10 text-srm-blue dark:text-srm-blue-light dark:bg-srm-blue/20 rounded-full font-semibold">{event.category}</span>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-gray-800 dark:text-gray-100">{event.price > 0 ? `$${event.price}` : 'Free'}</span>
                      <a href={`#/event/${event.id}`} onClick={handleShareClick} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors" title="Share or view details">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                        </svg>
                      </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventCard;