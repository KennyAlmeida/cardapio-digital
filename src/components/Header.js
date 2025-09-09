// src/components/Header.js
import React from 'react';
import './Header.css';
import siteConfig from '../config/siteConfig';
import backgroundImage from '../assets/loja-fundo.png';

const HeroHeader = () => {

  // Função para lidar com o clique no botão de compartilhar
  const handleShare = async () => {
    const shareData = {
      title: siteConfig.empresa,
      text: siteConfig.slogan,
      url: window.location.href, // Pega a URL atual da página
    };

    // Verifica se o navegador suporta a Web Share API
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        console.log('Conteúdo compartilhado com sucesso!');
      } catch (err) {
        console.error('Erro ao compartilhar:', err);
      }
    } else {
      // Fallback para desktops: copiar para a área de transferência
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert('Link copiado para a área de transferência!');
      } catch (err) {
        console.error('Falha ao copiar o link:', err);
        alert('Não foi possível copiar o link.');
      }
    }
  };

  return (
    <header 
      className="hero-header" 
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="hero-overlay">
        <div className="top-bar">
          <div className="top-icons">
            {/* O link foi transformado em um botão com um evento onClick */}
            <button onClick={handleShare} aria-label="Compartilhar" className="share-button">
              <i className="fas fa-share-alt"></i>
            </button>
          </div>
        </div>
        <div className="hero-content">
          <h1>{siteConfig.empresa}</h1>
          <p>{siteConfig.slogan}</p>
          <div className="hero-info">
            <span>
              <i className="fas fa-star"></i> 4.9 | 100+ reviews
            </span>
            <a href="#sobre">
              <i className="fas fa-info-circle"></i> Sobre
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default HeroHeader;