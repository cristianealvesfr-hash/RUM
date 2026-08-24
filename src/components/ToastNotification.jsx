import React, { useEffect } from 'react';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

export const ToastNotification = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className="bg-brand-black text-white px-5 py-4 rounded-2xl shadow-2xl border-2 border-brand-green flex items-center gap-3.5 max-w-md">
        <div className="w-8 h-8 rounded-xl bg-brand-green text-black flex items-center justify-center flex-shrink-0 font-bold">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="text-xs sm:text-sm font-bold leading-tight">
          {message}
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white p-1 ml-auto"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
