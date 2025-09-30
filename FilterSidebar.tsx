
import React from 'react';
import { CATEGORIES } from '../constants';

interface FilterSidebarProps {
    selectedCategories: Set<string>;
    setSelectedCategories: React.Dispatch<React.SetStateAction<Set<string>>>;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ selectedCategories, setSelectedCategories }) => {

    const handleCategoryChange = (categoryName: string) => {
        setSelectedCategories(prev => {
            const newSet = new Set(prev);
            if (newSet.has(categoryName)) {
                newSet.delete(categoryName);
            } else {
                newSet.add(categoryName);
            }
            return newSet;
        });
    };

    return (
        <aside className="w-64 bg-white dark:bg-gray-800 p-6 shrink-0 overflow-y-auto shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Filters</h2>
            <div>
                <h3 className="text-lg font-semibold mb-3 text-gray-700 dark:text-gray-300">Category</h3>
                <ul className="space-y-2">
                    {CATEGORIES.map(category => (
                        <li key={category.id}>
                            <label className="flex items-center space-x-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={selectedCategories.has(category.name)}
                                    onChange={() => handleCategoryChange(category.name)}
                                    className="h-5 w-5 rounded border-gray-300 text-srm-blue focus:ring-srm-blue"
                                />
                                <span className="text-gray-600 dark:text-gray-300">{category.name}</span>
                            </label>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
};

export default FilterSidebar;