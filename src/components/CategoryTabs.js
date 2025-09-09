// src/components/CategoryTabs.js
import React from 'react'; // Não precisamos mais de useEffect ou useRef aqui
import './CategoryTabs.css';

const generateSlug = (text) => {
  return text.toString().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
};

const CategoryTabs = ({ categorias, activeCategory }) => {

  // Esta função será chamada quando um link for clicado
  const handleTabClick = (event) => {
    // O event.currentTarget é o link <a> que foi clicado
    event.currentTarget.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest'
    });
  };

  return (
    <nav className="category-tabs-container">
      {/* Removemos a ref do ul pois não é mais necessária */}
      <ul className="category-tabs">
        {categorias.map(categoria => {
          const slug = generateSlug(categoria);
          const isActive = activeCategory === slug;
          return (
            <li key={categoria}>
              {/* Adicionamos o evento onClick ao link */}
              <a 
                href={`#${slug}`} 
                className={`tab-link ${isActive ? 'active' : ''}`}
                onClick={handleTabClick}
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