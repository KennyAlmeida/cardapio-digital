// src/components/MenuList.js
import React from 'react';
import MenuItem from './MenuItem';
import './MenuList.css';
// Não precisamos mais importar 'categoryData', então a linha foi removida

const MenuList = ({ categoria, itens, onItemClick }) => {
  return (
    <div className="menu-list">
      {/* O título da categoria permanece */}
      <h2>{categoria}</h2>
      
      {/* O banner de descrição foi removido daqui */}

      <div className="menu-list-items">
        {itens.map(item => (
          <MenuItem key={item.id} item={item} onItemClick={onItemClick} />
        ))}
      </div>
    </div>
  );
};

export default MenuList;