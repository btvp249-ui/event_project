import React, { useState, useEffect } from 'react';
import { Event, User } from '../types';
import { CATEGORIES } from '../constants';

interface EventFormModalProps {
  event: Event | null;
  currentUser: User;
  onClose: () => void;
  onSave: (eventData: Event | Omit<Event, 'id' | 'waitlist' | 'seatsAvailable'>) => void;
}

const EventFormModal: React.FC<EventFormModalProps> = ({ event, currentUser, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: event?.title || '',
    category: event?.category || CATEGORIES[0].name,
    venue: event?.venue || '',
    date: event ? new Date(event.date).toISOString().slice(0, 16) : '',
    capacity: event?.capacity || 100,
    price: event?.price || 0,
    description: event?.description || '',
    imageUrl: event?.imageUrl || `https://picsum.photos/seed/${Date.now()}/800/600`,
    organizer: event?.organizer || '',
  });
  
  // FIX: Changed the type of 'errors' to be a record of strings, not matching formData types.
  const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: (type === 'number' || name === 'capacity' || name === 'price') ? Number(value) : value,
    }));
  };

  const validate = () => {
      // FIX: Changed the type of 'newErrors' to be a record of strings to match the 'errors' state.
      const newErrors: Partial<Record<keyof typeof formData, string>> = {};
      if (!formData.title) newErrors.title = "Title is required.";
      if (!formData.venue) newErrors.venue = "Venue is required.";
      if (!formData.date) newErrors.date = "Date is required.";
      if (formData.capacity <= 0) newErrors.capacity = "Capacity must be greater than 0.";
      if (formData.price < 0) newErrors.price = "Price cannot be negative.";
      if (!formData.description) newErrors.description = "Description is required.";
      if (!formData.organizer) newErrors.organizer = "Organizer name is required.";
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    const submissionData = {
        ...formData,
        date: new Date(formData.date).toISOString(),
    };

    if (event) {
        // Editing existing event
        onSave({
            ...event,
            ...submissionData,
        });
    } else {
        // Creating new event
        onSave({
            ...submissionData,
            organizerId: currentUser.id,
        });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <header className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{event ? 'Edit Event' : 'Create New Event'}</h2>
        </header>
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          
          {/* Form Fields */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Event Title</label>
            <input type="text" name="title" id="title" value={formData.title} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-srm-blue focus:ring-srm-blue dark:bg-white dark:text-gray-900 dark:border-gray-600" />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
                <select name="category" id="category" value={formData.category} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-srm-blue focus:ring-srm-blue dark:bg-white dark:text-gray-900 dark:border-gray-600">
                    {CATEGORIES.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                </select>
            </div>
             <div>
                <label htmlFor="venue" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Venue</label>
                <input type="text" name="venue" id="venue" value={formData.venue} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-srm-blue focus:ring-srm-blue dark:bg-white dark:text-gray-900 dark:border-gray-600" />
                 {errors.venue && <p className="text-red-500 text-xs mt-1">{errors.venue}</p>}
            </div>
          </div>
          
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date and Time</label>
            <input type="datetime-local" name="date" id="date" value={formData.date} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-srm-blue focus:ring-srm-blue dark:bg-white dark:text-gray-900 dark:border-gray-600 dark:color-scheme-light" />
            {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                  <label htmlFor="capacity" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Capacity</label>
                  <input type="number" name="capacity" id="capacity" value={formData.capacity} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-srm-blue focus:ring-srm-blue dark:bg-white dark:text-gray-900 dark:border-gray-600" />
                  {errors.capacity && <p className="text-red-500 text-xs mt-1">{errors.capacity}</p>}
              </div>
              <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price ($)</label>
                  <input type="number" name="price" id="price" value={formData.price} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-srm-blue focus:ring-srm-blue dark:bg-white dark:text-gray-900 dark:border-gray-600" />
                   {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
              </div>
          </div>

           <div>
            <label htmlFor="organizer" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Organizer Name</label>
            <input type="text" name="organizer" id="organizer" value={formData.organizer} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-srm-blue focus:ring-srm-blue dark:bg-white dark:text-gray-900 dark:border-gray-600" />
            {errors.organizer && <p className="text-red-500 text-xs mt-1">{errors.organizer}</p>}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
            <textarea name="description" id="description" value={formData.description} onChange={handleChange} rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-srm-blue focus:ring-srm-blue dark:bg-white dark:text-gray-900 dark:border-gray-600"></textarea>
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
          </div>

        </form>
        <footer className="p-6 bg-gray-100 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700 flex justify-end items-center space-x-4">
            <button type="button" onClick={onClose} className="px-6 py-2 font-semibold text-gray-700 dark:text-gray-300 bg-transparent rounded-md hover:bg-gray-200 dark:hover:bg-gray-700/50 transition-colors">
                Cancel
            </button>
            <button 
                type="submit"
                onClick={handleSubmit} 
                className="px-6 py-2 font-semibold text-white bg-srm-blue hover:bg-srm-blue-dark rounded-md shadow-md"
            >
                Save Event
            </button>
        </footer>
      </div>
    </div>
  );
};

export default EventFormModal;