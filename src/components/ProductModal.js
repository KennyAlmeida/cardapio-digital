// src/components/ProductModal.js
import React, { useState, useRef } from 'react';
import './ProductModal.css';

const ProductModal = ({ item, onClose }) => {
  // Estados para controlar o gesto de arrastar
  const [touchStartY, setTouchStartY] = useState(null);
  const [touchMoveY, setTouchMoveY] = useState(null);
  
  // Referência ao conteúdo do modal para aplicar o estilo diretamente
  const modalContentRef = useRef(null);
  
  // Limiar de pixels para fechar o modal
  const swipeThreshold = 100;

  if (!item) {
    return null;
  }

  // --- LÓGICA DO GESTO DE ARRASTAR ---

  const handleTouchStart = (e) => {
    // Captura a posição inicial do primeiro toque
    setTouchStartY(e.targetTouches[0].clientY);
  };

  const handleTouchMove = (e) => {
    if (touchStartY === null) {
      return;
    }
    const currentTouchY = e.targetTouches[0].clientY;
    setTouchMoveY(currentTouchY);

    const swipeDistance = currentTouchY - touchStartY;

    // Apenas permite arrastar para baixo
    if (swipeDistance > 0) {
      // Aplica o estilo de transformação para mover o modal junto com o dedo
      modalContentRef.current.style.transform = `translateY(${swipeDistance}px)`;
    }
  };

  const handleTouchEnd = () => {
    if (touchStartY === null || touchMoveY === null) {
      return;
    }

    const swipeDistance = touchMoveY - touchStartY;

    // Se a distância for maior que o limiar, fecha o modal
    if (swipeDistance > swipeThreshold) {
      onClose();
    } else {
      // Se não, reseta a posição (faz o modal voltar para o lugar)
      modalContentRef.current.style.transform = 'translateY(0px)';
    }

    // Limpa os estados
    setTouchStartY(null);
    setTouchMoveY(null);
  };

  // Impede que o clique dentro do modal feche o modal
  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content"
        ref={modalContentRef} // Atribui a referência
        onClick={handleContentClick}
        onTouchStart={handleTouchStart} // Adiciona os eventos de toque
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="modal-handle"></div>
        <button className="modal-close-button" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        <img src={item.imagem} alt={item.nome} className="modal-imagem" />
        <div className="modal-info">
          <h2 className="modal-nome">{item.nome}</h2>
          <p className="modal-descricao">{item.descricao}</p>
          <p className="modal-preco mobile-hide">R$ {item.preco.toFixed(2).replace('.', ',')}</p>
        </div>
        <div className="modal-footer desktop-hide">
          <p className="modal-preco">R$ {item.preco.toFixed(2).replace('.', ',')}</p>
          {/* <button className="add-to-cart-button">Adicionar ao Carrinho</button> */}
        </div>
      </div>
    </div>
  );
};

export default ProductModal;