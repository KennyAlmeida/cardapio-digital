// src/components/Footer.js
import React from 'react';
import './Footer.css';
import siteConfig from '../config/siteConfig';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        {/* Coluna 1: Sobre a Empresa */}
        <div className="footer-section about">
          <h2 className="logo-text">{siteConfig.empresa}</h2>
          <p className="slogan">{siteConfig.slogan}</p>
          <div className="contact">
            <p><i className="fas fa-phone"></i>{siteConfig.contato.telefone}</p>
            <p><i className="fas fa-envelope"></i>{siteConfig.contato.email}</p>
          </div>
        </div>

        {/* Coluna 2: Horário de Funcionamento */}
        <div className="footer-section hours">
          <h3>Horário de Funcionamento</h3>
          <ul>
            {siteConfig.horarioFuncionamento.map(item => (
              <li key={item.dia}><span>{item.dia}:</span> {item.horario}</li>
            ))}
          </ul>
        </div>

        {/* Coluna 3: Redes Sociais */}
        <div className="footer-section social">
          <h3>Siga-nos</h3>
          <div className="social-links">
            <a href={siteConfig.redesSociais.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href={siteConfig.redesSociais.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href={siteConfig.redesSociais.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {siteConfig.empresa}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;