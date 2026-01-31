import React from 'react';
import type { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';

interface ToastProviderProps {
  children: ReactNode;
}

const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '8px',
            background: '#1F2937', // Tailwind gray-800
            color: '#fff',
            padding: '12px 16px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          },
          success: {
            duration: 3000,
            style: { background: '#16A34A', color: '#fff' }, // green-600
          },
          error: {
            duration: 5000,
            style: { background: '#DC2626', color: '#fff' }, // red-600
          },
        }}
      />
    </>
  );
};
export default ToastProvider;
