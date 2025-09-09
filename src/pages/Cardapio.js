// src/pages/Cardapio.js
import React, { useState, useEffect, useMemo } from 'react'; // 1. Importe useMemo
import MenuList from '../components/MenuList';
import CategoryTabs from '../components/CategoryTabs';
import ProductModal from '../components/ProductModal';
import menuData from '../data/menuData';
import './Cardapio.css';

const generateSlug = (text) => {
  return text.toString().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
};

const Cardapio = () => {
  
  // 2. Use o useMemo para criar o array de categorias
  const categorias = useMemo(() => 
    [...new Set(menuData.map(item => item.categoria))], 
    [] // O array de dependências vazio significa que ele só será calculado uma vez
  );
  
  const [activeCategory, setActiveCategory] = useState(generateSlug(categorias[0]));
  
  // 3. A linha com 'sectionRefs' foi removida
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleOpenModal = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const offset = 150; 

      let currentActiveCategory = '';

      categorias.forEach(categoria => {
        const slug = generateSlug(categoria);
        const section = document.getElementById(slug);
        if (section && section.offsetTop <= scrollPosition + offset) {
          currentActiveCategory = slug;
        }
      });

      // Evita re-renderizações desnecessárias se a categoria ativa já for a mesma
      setActiveCategory(prevActive => {
        if (prevActive !== currentActiveCategory) {
          return currentActiveCategory;
        }
        return prevActive;
      });
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [categorias]);

  return (
    <div className="cardapio">
      {/* O título foi removido daqui pois o novo Header já contém o nome */}
      
      <CategoryTabs categorias={categorias} activeCategory={activeCategory} />

      {categorias.map(categoria => (
        <section key={categoria} id={generateSlug(categoria)} className="menu-category-section">
          <MenuList
            categoria={categoria}
            itens={menuData.filter(item => item.categoria === categoria)}
            onItemClick={handleOpenModal} 
          />
        </section>
      ))}

      {isModalOpen && <ProductModal item={selectedItem} onClose={handleCloseModal} />}
    </div>
  );
};

export default Cardapio;