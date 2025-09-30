import React, { useEffect } from 'react';
import { Event } from '../types';

interface WaitlistSuccessModalProps {
  event: Event;
  onClose: () => void;
}

const WaitlistSuccessModal: React.FC<WaitlistSuccessModalProps> = ({ event, onClose }) => {
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-md text-center p-8 relative" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <div className="mx-auto bg-yellow-100 dark:bg-yellow-900 rounded-full h-20 w-20 flex items-center justify-center mb-4">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-yellow-600 dark:text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">You're on the Waitlist!</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6">You've been added to the waitlist for <span className="font-semibold">{event.title}</span>. We'll notify you and automatically register you if a spot becomes available.</p>
                <button onClick={onClose} className="px-6 py-2 font-semibold text-white bg-srm-blue hover:bg-srm-blue-dark rounded-md transition-colors">
                    Got it
                </button>
            </div>
        </div>
    );
};

export default WaitlistSuccessModal;