import React from 'react';
import { createPortal } from 'react-dom';

function Modal({ isOpen, setIsOpen }) {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot || !isOpen) return null;

  return createPortal(
    <div
      onClick={() => setIsOpen(false)}
      className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-40 z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="h-60 w-80 bg-white rounded-md p-4 flex flex-col gap-4 shadow-xl z-10"
      >
        <h1 className="text-2xl font-bold">Login</h1>

        <form className="flex flex-col gap-2">
          <input
            className="h-10 px-2 border-2 border-black rounded-md outline-none"
            type="text"
            placeholder="Username"
          />
          <input
            className="h-10 px-2 border-2 border-black rounded-md outline-none"
            type="password"
            placeholder="Password"
          />
        </form>

        <div className="flex justify-between mt-4">
          <button
          onClick={() => setIsOpen(false)}
           
            className="px-4 py-2 bg-red-500 text-white rounded-md"
          >
            Cancel
          </button>
          <button
          onClick={() => setIsOpen(false)}
            type="submit"
            className="px-4 py-2 bg-green-500 text-white rounded-md"
          >
            Login
          </button>
        </div>
      </div>
    </div>,
    modalRoot
  );
}

export default Modal;
