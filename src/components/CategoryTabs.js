// src/components/CategoryTabs.js
import React, { useEffect, useRef } from 'react'; // 1. Re-importe useEffect e useRef
import './CategoryTabs.css';

const generateSlug = (text) => {
  return text.toString().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
};

const CategoryTabs = ({ categorias, activeCategory }) => {
  // 2. Crie a referência para o contêiner do carrossel
  const tabsContainerRef = useRef(null);
  
  // 3. Adicione o useEffect que observa a categoria ativa
  useEffect(() => {
    // Se não houver uma categoria ativa ou a referência não existir, não faça nada
    if (!activeCategory || !tabsContainerRef.current) return;

    // Encontra o elemento <a> da aba que está ativa
    const activeTabElement = tabsContainerRef.current.querySelector(`a[href="#${activeCategory}"]`);
    
    // Se o elemento da aba ativa for encontrado, role o carrossel para que ele fique visível
    if (activeTabElement) {
      activeTabElement.scrollIntoView({
        behavior: 'smooth', // Animação suave
        inline: 'center',  // Tenta centralizar a aba horizontalmente
        block: 'nearest'   // Alinhamento vertical
      });
    }
  }, [activeCategory]); // A Mágica: Este efeito roda TODA VEZ que a 'activeCategory' muda

  return (
    <nav className="category-tabs-container">
      {/* 4. Atribua a referência ao elemento ul */}
      <ul className="category-tabs" ref={tabsContainerRef}>
        {categorias.map(categoria => {
          const slug = generateSlug(categoria);
          const isActive = activeCategory === slug;
          return (
            <li key={categoria}>
              {/* O evento onClick direto no link não é mais necessário, o href já cuida do scroll da página */}
              <a 
                href={`#${slug}`} 
                className={`tab-link ${isActive ? 'active' : ''}`}
              >
                {categoria}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default CategoryTabs;