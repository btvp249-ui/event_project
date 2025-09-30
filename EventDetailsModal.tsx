import React, { useEffect } from 'react';
import { Event } from '../types';
import useCountdown from '../hooks/useCountdown';

interface EventDetailsModalProps {
    event: Event;
    onClose: () => void;
    onRegister: (event: Event) => void;
    onUnregister: (event: Event) => void;
    isRegistered: boolean;
    isWaitlisted: boolean;
}

const CountdownSegment: React.FC<{ value: number; label: string }> = ({ value, label }) => (
    <div className="flex flex-col items-center">
        <span className="text-3xl font-bold text-srm-blue dark:text-srm-blue-light">{value.toString().padStart(2, '0')}</span>
        <span className="text-xs uppercase text-gray-500 dark:text-gray-400">{label}</span>
    </div>
);

const EventDetailsModal: React.FC<EventDetailsModalProps> = ({ event, onClose, onRegister, onUnregister, isRegistered, isWaitlisted }) => {
    const { days, hours, minutes, seconds } = useCountdown(event.date);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);
    
    const getButtonState = () => {
        if (isRegistered) return { text: 'Successfully Registered', disabled: true, className: 'bg-green-600 hover:bg-green-700' };
        if (isWaitlisted) return { text: 'You are on the Waitlist', disabled: true, className: 'bg-yellow-500 hover:bg-yellow-600' };
        if (event.seatsAvailable <= 0) return { text: 'Join Waitlist', disabled: false, className: 'bg-orange-500 hover:bg-orange-600' };
        return { text: 'Register Now', disabled: false, className: 'bg-srm-blue hover:bg-srm-blue-dark text-white' };
    };

    const buttonState = getButtonState();

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="relative">
                    <img src={event.imageUrl} alt={event.title} className="w-full h-64 object-cover" />
                    <button onClick={onClose} className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 hover:bg-black/80 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                <div className="p-8 flex-1 overflow-y-auto">
                    <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">{event.title}</h2>
                    <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-400 mb-6">
                        <span>{new Date(event.date).toLocaleString()}</span>
                        <span>&bull;</span>
                        <span>{event.venue}</span>
                        <span>&bull;</span>
                        <span className="font-semibold">{event.organizer}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Event Countdown</h3>
                            <div className="flex justify-around bg-gray-100 dark:bg-gray-700/50 p-4 rounded-lg">
                                <CountdownSegment value={days} label="Days" />
                                <CountdownSegment value={hours} label="Hours" />
                                <CountdownSegment value={minutes} label="Mins" />
                                <CountdownSegment value={seconds} label="Secs" />
                            </div>
                            
                            <h3 className="text-xl font-bold mt-8 mb-4 text-gray-800 dark:text-white">About this Event</h3>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{event.description}</p>
                        </div>
                        <div className="bg-gray-100 dark:bg-gray-700/50 p-6 rounded-lg">
                             <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Registration</h3>
                             <div className="text-5xl font-bold text-center text-srm-blue dark:text-srm-blue-light mb-4">{event.price > 0 ? `$${event.price.toFixed(2)}` : 'FREE'}</div>
                             <div className="text-center text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">
                                <span className={event.seatsAvailable > 0 ? "text-green-500" : "text-red-500"}>{event.seatsAvailable}</span> / {event.capacity} seats available
                                {event.waitlist.length > 0 && <span className="block text-sm text-yellow-500">{event.waitlist.length} on waitlist</span>}
                             </div>
                             <div className="space-y-2">
                                <button 
                                    onClick={() => onRegister(event)}
                                    disabled={buttonState.disabled}
                                    className={`w-full py-3 px-6 text-lg font-bold rounded-lg transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${buttonState.className}`}>
                                   {buttonState.text}
                                </button>
                                {isRegistered && (
                                  <button onClick={() => onUnregister(event)} className="w-full py-2 text-sm font-semibold text-red-500 bg-transparent rounded-lg hover:bg-red-500/10 transition-colors">
                                    Cancel Registration
                                  </button>
                                )}
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetailsModal;