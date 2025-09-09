// src/components/MenuItem.js
import React from 'react';
import './MenuItem.css';

const MenuItem = ({ item, onItemClick }) => {
  return (
    <div className="menu-item" onClick={() => onItemClick(item)}>
      <img src={item.imagem} alt={item.nome} className="menu-item-imagem" />
      <div className="menu-item-info">
        {/* Novo contêiner para o cabeçalho do card (nome e preço) */}
        <div className="menu-item-header">
          <h3 className="menu-item-nome">{item.nome}</h3>
          <p className="menu-item-preco">R$ {item.preco.toFixed(2).replace('.', ',')}</p>
        </div>
        {/* A descrição continua aqui, mas será escondida no mobile via CSS */}
        <p className="menu-item-descricao">{item.descricao}</p>
      </div>
    </div>
  );
};

export default MenuItem;