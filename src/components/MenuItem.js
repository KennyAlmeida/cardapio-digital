// src/components/MenuItem.js
import React from 'react';
import './MenuItem.css';

const MenuItem = ({ item, onItemClick }) => {
  // Mapeamento de tags para ícones ou estilos específicos
  const getTagIcon = (tag) => {
    switch (tag) {
      case 'picante':
        return <i className="fas fa-pepper-hot tag-icon tag-picante"></i>;
      case 'vegetariano':
        return <i className="fas fa-leaf tag-icon tag-vegetariano"></i>;
      case 'vegano':
        return <i className="fas fa-seedling tag-icon tag-vegano"></i>;
      case 'favorito':
        return <i className="fas fa-heart tag-icon tag-favorito"></i>;
      case 'frango':
        return <i className="fas fa-drumstick-bite tag-icon tag-frango"></i>;
      case 'carne':
        return <i className="fas fa-bacon tag-icon tag-carne"></i>; // Ou outro ícone para carne
      // Adicione mais casos conforme necessário
      default:
        return null;
    }
  };

  return (
    <div className="menu-item" onClick={() => onItemClick(item)}>
      <img src={item.imagem} alt={item.nome} className="menu-item-imagem" />
      <div className="menu-item-info">
        <div className="menu-item-header">
          <h3 className="menu-item-nome">{item.nome}</h3>
          <p className="menu-item-preco">R$ {item.preco.toFixed(2).replace('.', ',')}</p>
        </div>
        <p className="menu-item-descricao">{item.descricao}</p>
        
        {/* NOVO: Se o item tiver tags, exiba-as */}
        {item.tags && item.tags.length > 0 && (
          <div className="menu-item-tags">
            {item.tags.map((tag, index) => (
              <span key={index} className="menu-item-tag">
                {getTagIcon(tag)}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuItem;