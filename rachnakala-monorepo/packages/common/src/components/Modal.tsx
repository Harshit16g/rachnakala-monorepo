import React from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
}

export const Modal: React.FC<ModalProps & React.HTMLAttributes<HTMLDivElement>> = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black opacity-40" onClick={onClose} />
      <div className="bg-white rounded shadow-lg z-10 max-w-lg w-full p-4">
        {title && <div className="text-lg font-semibold mb-2">{title}</div>}
        <div>{children}</div>
        <div className="mt-4 text-right">
          <button onClick={onClose} className="px-3 py-1 rounded bg-gray-200">Close</button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
