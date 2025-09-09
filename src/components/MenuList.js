// src/components/MenuList.js
import React from 'react';
import MenuItem from './MenuItem';
import './MenuList.css';

// Receba a nova prop 'onItemClick'
const MenuList = ({ categoria, itens, onItemClick }) => {
  return (
    <div className="menu-list">
      <h2>{categoria}</h2>
      <div className="menu-list-items">
        {itens.map(item => (
          // Passe a prop para cada MenuItem
          <MenuItem key={item.id} item={item} onItemClick={onItemClick} />
        ))}
      </div>
    </div>
  );
};

export default MenuList;