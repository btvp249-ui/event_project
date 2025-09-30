import React from 'react';
import { Event, ConflictError } from '../types';

interface ConflictResolutionModalProps {
    conflict: ConflictError;
    onClose: () => void;
    onResolve: (eventToRegister: Event, conflictingEvent: Event) => void;
    onRegisterNew: (event: Event) => void;
}

const MiniEventCard: React.FC<{event: Event, onAction: (event: Event) => void, actionLabel: string, actionColor: string}> = ({event, onAction, actionLabel, actionColor}) => (
    <div className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
        <div>
            <p className="font-bold text-gray-800 dark:text-gray-100">{event.title}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{new Date(event.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} @ {event.venue}</p>
        </div>
        <button onClick={() => onAction(event)} className={`px-3 py-1 text-sm font-semibold text-white ${actionColor} rounded-md hover:opacity-80 transition-opacity`}>
            {actionLabel}
        </button>
    </div>
);

const ConflictResolutionModal: React.FC<ConflictResolutionModalProps> = ({ conflict, onClose, onResolve, onRegisterNew }) => {
    
    const handleRegisterSuggested = (event: Event) => {
        onClose(); // Close this modal first
        onRegisterNew(event); // Attempt to register for the suggested event
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="p-6 border-b border-gray-200 dark:border-gray-700">
                     <div className="flex items-center">
                        <div className="mr-4 flex-shrink-0 bg-yellow-100 dark:bg-yellow-500/20 h-12 w-12 rounded-full flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500 dark:text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Scheduling Conflict Detected</h2>
                            <p className="text-gray-500 dark:text-gray-400">This event clashes with one of your existing registrations.</p>
                        </div>
                    </div>
                </header>

                <main className="p-6 flex-1 overflow-y-auto space-y-6">
                    <div>
                        <h3 className="font-semibold text-lg text-gray-600 dark:text-gray-300 mb-2">You're Trying to Register For:</h3>
                        <div className="p-4 border border-srm-blue/50 bg-srm-blue/10 rounded-lg">
                             <p className="font-bold text-srm-blue dark:text-srm-blue-light">{conflict.eventToRegister.title}</p>
                             <p className="text-sm text-srm-blue/80 dark:text-srm-blue-light/80">{new Date(conflict.eventToRegister.date).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })} at {conflict.eventToRegister.venue}</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-center text-center my-4">
                        <div className="h-px bg-gray-300 dark:bg-gray-600 flex-grow"></div>
                        <div className="px-4 text-gray-500 dark:text-gray-400 font-semibold text-sm flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            Est. {conflict.travelTimeMinutes} min travel time between venues
                        </div>
                        <div className="h-px bg-gray-300 dark:bg-gray-600 flex-grow"></div>
                    </div>
                    
                    <div>
                        <h3 className="font-semibold text-lg text-gray-600 dark:text-gray-300 mb-2">It Conflicts With:</h3>
                         <div className="p-4 border border-red-500/50 bg-red-500/10 rounded-lg">
                             <p className="font-bold text-red-600 dark:text-red-300">{conflict.conflictingEvent.title}</p>
                             <p className="text-sm text-red-500/80 dark:text-red-300/80">{new Date(conflict.conflictingEvent.date).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })} at {conflict.conflictingEvent.venue}</p>
                        </div>
                    </div>

                    {conflict.suggestedEvents.length > 0 && (
                        <div>
                            <h3 className="font-semibold text-lg text-gray-600 dark:text-gray-300 mb-2">Alternative Similar Events:</h3>
                            <div className="space-y-2">
                               {conflict.suggestedEvents.map(event => (
                                   <MiniEventCard 
                                     key={event.id} 
                                     event={event} 
                                     onAction={() => handleRegisterSuggested(event)}
                                     actionLabel="Register"
                                     actionColor="bg-srm-blue hover:bg-srm-blue-dark"
                                    />
                               ))}
                            </div>
                        </div>
                    )}
                </main>

                <footer className="p-6 bg-gray-100 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700 flex justify-end items-center space-x-4">
                    <button onClick={onClose} className="px-6 py-2 font-semibold text-gray-700 dark:text-gray-300 bg-transparent rounded-md hover:bg-gray-200 dark:hover:bg-gray-700/50 transition-colors">
                        Cancel
                    </button>
                    <button 
                        onClick={() => onResolve(conflict.eventToRegister, conflict.conflictingEvent)} 
                        className="px-6 py-2 font-semibold text-white bg-srm-blue hover:bg-srm-blue-dark rounded-md shadow-md"
                        title={`This will unregister you from "${conflict.conflictingEvent.title}"`}
                    >
                        Register Anyway
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default ConflictResolutionModal;