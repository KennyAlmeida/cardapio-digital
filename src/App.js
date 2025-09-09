// src/App.js
import React, { useEffect } from 'react'; 
import Header from './components/Header';
import Cardapio from './pages/Cardapio';
import Footer from './components/Footer';
import siteConfig from './config/siteConfig';
import './App.css';

function App() {
  
  useEffect(() => {
    // Pega o elemento raiz (<html>)
    const root = document.documentElement;
    const isDarkMode = siteConfig.tema.darkMode;

    // 1. Escolhe a paleta de cores correta (clara ou escura)
    const colors = isDarkMode ? siteConfig.tema.coresDark : siteConfig.tema.cores;

    // 2. Aplica as cores como variáveis CSS globais
    for (const key in colors) {
      root.style.setProperty(`--color-${key}`, colors[key]);
    }
    
    // 3. Adiciona uma classe 'dark-mode' ao body para estilos específicos
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }

  }, []); // O array vazio [] garante que isso rode apenas uma vez quando o app carregar

  return (
    <div className="App">
      <Header />
      <main>
        <Cardapio />
      </main>
      <Footer />
    </div>
  );
}

export default App;