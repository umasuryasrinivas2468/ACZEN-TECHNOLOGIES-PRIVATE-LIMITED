import React from 'react';
import { XMarkIcon } from './Icons';

interface BrowserControlsProps {
  currentUrl: string;
  onClose: () => void;
}

const BrowserControls: React.FC<BrowserControlsProps> = ({ currentUrl, onClose }) => {
  return (
    <div className="flex items-center space-x-2 p-2 bg-gray-900 border-b border-gray-700 flex-shrink-0">
      <div className="flex-1 bg-gray-800 text-gray-300 rounded-md px-3 py-1 text-sm truncate">
        {currentUrl}
      </div>
      <button 
        onClick={onClose} 
        className="p-2 rounded-full transition-colors duration-200 hover:bg-gray-700 active:bg-gray-600"
        aria-label="Close browser view"
      >
        <XMarkIcon />
      </button>
    </div>
  );
};

export default BrowserControls;