
import React, { useState, useEffect } from 'react';
import { LightbulbIcon } from './icons';

interface SavingsTipProps {
    message: string;
    onClose: () => void;
}

const SavingsTip: React.FC<SavingsTipProps> = ({ message, onClose }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(true);
        const timer = setTimeout(() => {
            handleClose();
        }, 8000); // Auto-dismiss after 8 seconds

        return () => clearTimeout(timer);
    }, [message]);
    
    const handleClose = () => {
        setVisible(false);
        setTimeout(onClose, 300); // Wait for fade-out animation
    };

    return (
        <div className={`fixed bottom-5 right-5 max-w-sm w-full transition-all duration-300 ease-in-out z-20 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-r-lg shadow-lg flex gap-3 relative">
                <div className="py-1">
                    <LightbulbIcon className="h-6 w-6 text-yellow-500" />
                </div>
                <div>
                    <p className="font-bold">Dica para Economizar!</p>
                    <p className="text-sm">{message}</p>
                </div>
                 <button onClick={handleClose} className="absolute top-2 right-2 text-yellow-600 hover:text-yellow-800" aria-label="Fechar dica">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default SavingsTip;
