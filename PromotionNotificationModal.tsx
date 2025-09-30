import React from 'react';
import { Event } from '../types';
import QRCode from './QRCode';

interface PromotionNotificationModalProps {
  event: Event;
  onClose: () => void;
}

const PromotionNotificationModal: React.FC<PromotionNotificationModalProps> = ({ event, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-md text-center p-8 relative" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <div className="mx-auto bg-green-100 dark:bg-green-900 rounded-full h-20 w-20 flex items-center justify-center mb-4">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Great News! You're In!</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6">A spot opened up for <span className="font-semibold">{event.title}</span>, and you've been automatically registered. Here is your QR code for check-in.</p>
                
                <div className="bg-white p-4 inline-block rounded-lg shadow-inner">
                    <QRCode value={`EVENT_ID:${event.id}-USER_ID:12345`} />
                </div>
                
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">Enjoy the event!</p>
            </div>
        </div>
    );
};

export default PromotionNotificationModal;
