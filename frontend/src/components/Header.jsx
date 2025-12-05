import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Header() {
  const active = 'text-indigo-600 font-semibold';
  const inactive = 'text-slate-700';
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 text-white rounded flex items-center justify-center font-bold">R</div>
          <div>
            <h1 className="text-lg font-semibold">AI RFP Management</h1>
            <div className="text-sm text-slate-500">Create RFPs • Send • Parse • Compare</div>
          </div>
        </div>

        <nav className="flex gap-4 items-center">
          <NavLink to="/" className={({isActive}) => isActive ? active : inactive}>Dashboard</NavLink>
          <NavLink to="/rfps" className={({isActive}) => isActive ? active : inactive}>RFPs</NavLink>
          <NavLink to="/vendors" className={({isActive}) => isActive ? active : inactive}>Vendors</NavLink>
        </nav>
      </div>
    </header>
  );
}
