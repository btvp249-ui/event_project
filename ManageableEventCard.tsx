import React from 'react';
import { Event } from '../types';

interface ManageableEventCardProps {
    event: Event;
    onEdit: (event: Event) => void;
    onDelete: (eventId: number) => void;
}

const ManageableEventCard: React.FC<ManageableEventCardProps> = ({ event, onEdit, onDelete }) => {
    const eventDate = new Date(event.date);

    const handleEditClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onEdit(event);
    };

    const handleDeleteClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onDelete(event.id);
    };

    const spotsLeft = event.capacity - event.seatsAvailable;
    const registrationPercentage = event.capacity > 0 ? (spotsLeft / event.capacity) * 100 : 0;

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col">
            <div className="relative">
                <img src={event.imageUrl} alt={event.title} className="w-full h-48 object-cover" />
                <div className="absolute top-2 right-2 px-3 py-1 text-sm font-semibold text-white bg-srm-blue rounded-full">
                    {event.seatsAvailable} / {event.capacity} left
                </div>
                 <div className="absolute bottom-0 left-0 bg-black bg-opacity-50 text-white p-2 w-full">
                    <h3 className="text-lg font-bold truncate">{event.title}</h3>
                </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    <span>{eventDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}, {eventDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                 <div className="mb-4">
                    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                        <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${registrationPercentage}%` }}></div>
                    </div>
                    <p className="text-xs text-right text-gray-500 dark:text-gray-400 mt-1">{spotsLeft} Registered ({Math.round(registrationPercentage)}%)</p>
                </div>
                 <div className="mt-auto flex justify-end items-center space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                   <button onClick={handleEditClick} className="px-4 py-2 text-sm font-semibold text-white bg-srm-blue hover:bg-srm-blue-dark rounded-md">
                        Edit
                   </button>
                   <button onClick={handleDeleteClick} className="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors">
                        Delete
                   </button>
                </div>
            </div>
        </div>
    );
};

export default ManageableEventCard;