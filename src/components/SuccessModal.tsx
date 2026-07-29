import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, AlertTriangle, Info, X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  type?: 'success' | 'danger' | 'info';
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel?: () => void;
}

export const AlertModal: React.FC<ModalProps> = ({
  isOpen,
  type = 'success',
  title,
  message,
  confirmText = 'OK',
  cancelText,
  onConfirm,
  onCancel,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full max-w-xs bg-white rounded-2xl p-6 text-center shadow-xl relative overflow-hidden"
          >
            {/* Top Close Button if cancel available */}
            {onCancel && (
              <button
                onClick={onCancel}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 p-1 rounded-full transition-colors"
                id="modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {/* Icon Banner */}
            <div className="flex justify-center mb-4">
              {type === 'success' && (
                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-md shadow-emerald-200">
                  <Check className="w-9 h-9 stroke-[3]" />
                </div>
              )}
              {type === 'danger' && (
                <div className="w-16 h-16 bg-rose-500 rounded-full flex items-center justify-center text-white shadow-md shadow-rose-200">
                  <AlertTriangle className="w-9 h-9 stroke-[2.5]" />
                </div>
              )}
              {type === 'info' && (
                <div className="w-16 h-16 bg-indigo-500 rounded-full flex items-center justify-center text-white shadow-md shadow-indigo-200">
                  <Info className="w-9 h-9 stroke-[2.5]" />
                </div>
              )}
            </div>

            {/* Title & Message */}
            <h3 className="text-xl font-bold text-gray-800 mb-1">{title}</h3>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">{message}</p>

            {/* Buttons */}
            <div className={`flex gap-2 ${cancelText ? 'grid grid-cols-2' : ''}`}>
              {cancelText && onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="w-full py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl text-sm transition-colors"
                  id="modal-cancel-btn"
                >
                  {cancelText}
                </button>
              )}
              <button
                type="button"
                onClick={onConfirm}
                className={`w-full py-2.5 px-4 font-semibold text-white rounded-xl text-sm transition-colors shadow-sm ${
                  type === 'danger'
                    ? 'bg-rose-600 hover:bg-rose-700 active:bg-rose-800'
                    : 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800'
                }`}
                id="modal-confirm-btn"
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
