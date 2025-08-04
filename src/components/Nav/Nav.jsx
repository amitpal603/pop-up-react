import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Modal from '../Pages/Model'; // Make sure the component is named "Modal"

function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="h-14 w-full bg-slate-500 flex justify-between items-center px-8">
        <ul className="flex items-center gap-10">
          {[
            { to: '/', label: 'Home' },
            { to: '/about', label: 'About' },
            { to: '/contact', label: 'Contact' },
          ].map((link, index) => (
            <li key={index} className="text-2xl text-white">
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  isActive
                    ? 'underline font-semibold'
                    : 'hover:underline'
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div>
          <button
            onClick={() => setIsOpen(true)}
            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 font-bold"
          >
            Login
          </button>
        </div>
      </nav>

      {/* Modal rendered outside of nav for clarity */}
      <Modal isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
}

export default Nav;
