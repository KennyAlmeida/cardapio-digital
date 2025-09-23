// src/data/menuData.js

const menuData = [
  // --- Hambúrgueres ---
  {
    id: 1,
    nome: 'Classic Burger',
    descricao: 'Hambúrguer de 150g, queijo cheddar, alface, tomate, picles e molho especial da casa no pão brioche.',
    preco: 28.50,
    categoria: 'Hambúrgueres',
    imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    tags: ['vegetariano', 'picante']
  },
  {
    id: 2,
    nome: 'Bacon Paradise',
    descricao: 'Hambúrguer de 150g, queijo prato, fatias generosas de bacon crocante, cebola caramelizada e maionese de alho no pão australiano.',
    preco: 32.00,
    categoria: 'Hambúrgueres',
    imagem: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    nome: 'Chicken Crispy',
    descricao: 'Filé de frango empanado e crocante, queijo suíço, alface americana, tomate e molho ranch no pão de gergelim.',
    preco: 29.00,
    categoria: 'Hambúrgueres',
    imagem: 'https://assets.unileversolutions.com/recipes-v2/212965.jpg'
  },
  {
    id: 4,
    nome: 'Veggie Power',
    descricao: 'Hambúrguer de grão de bico com espinafre, queijo vegano, rúcula, tomate seco e maionese de ervas no pão integral.',
    preco: 30.50,
    categoria: 'Hambúrgueres',
    imagem: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 5,
    nome: 'Double Smash',
    descricao: 'Dois hambúrgueres de 100g prensados na chapa, queijo cheddar duplo, picles, cebola roxa e ketchup no pão brioche.',
    preco: 35.00,
    categoria: 'Hambúrgueres',
    imagem: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?auto=format&fit=crop&q=80&w=800'
  },

  // --- Acompanhamentos ---
  {
    id: 6,
    nome: 'Batata Frita Tradicional',
    descricao: 'Porção de 300g de batatas fritas sequinhas e crocantes, acompanhadas de maionese da casa.',
    preco: 18.00,
    categoria: 'Acompanhamentos',
    imagem: 'https://s2-receitas.glbimg.com/_GkYC8FQvE7JNZoILsLV7BvmD-I=/0x0:1000x750/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2024/t/d/W4TOLSQxAXiLig8w82IA/batata-frita-sequinha.jpg'
  },
  {
    id: 7,
    nome: 'Onion Rings',
    descricao: 'Anéis de cebola empanados e fritos, servidos com molho barbecue.',
    preco: 22.00,
    categoria: 'Acompanhamentos',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt97Ljw5a9emkaWYZtwEN8JHiBUqlyBImhhg&s'
  },
  {
    id: 8,
    nome: 'Dadinhos de Tapioca',
    descricao: 'Cubos de tapioca com queijo coalho, fritos e servidos com geleia de pimenta.',
    preco: 25.00,
    categoria: 'Acompanhamentos',
    imagem: 'https://receitas.wap.ind.br/wp-content/uploads/2024/08/dadinho-de-tapioca-1080x640.jpg'
  },

  // --- Bebidas ---
  {
    id: 9,
    nome: 'Coca-Cola',
    descricao: 'Lata 350ml.',
    preco: 6.00,
    categoria: 'Bebidas',
    imagem: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 10,
    nome: 'Guaraná Antarctica',
    descricao: 'Lata 350ml.',
    preco: 6.00,
    categoria: 'Bebidas',
    imagem: 'https://images.unsplash.com/photo-1610873167013-2dd675d30ef4?auto=format&fit=crop&q=80&w=800' // Representação genérica de refrigerante
  },
  {
    id: 11,
    nome: 'Limonada Suíça',
    descricao: 'Copo 500ml de limonada fresca feita com limão e leite condensado.',
    preco: 12.00,
    categoria: 'Bebidas',
    imagem: 'https://cdn.casaeculinaria.com/wp-content/uploads/2024/04/29114609/Limonada-suica-1.webp'
  },
  {
    id: 12,
    nome: 'Água Mineral',
    descricao: 'Garrafa 500ml (com ou sem gás).',
    preco: 4.00,
    categoria: 'Bebidas',
    imagem: 'https://mambodelivery.vtexassets.com/arquivos/ids/184965-800-450?v=637884009070200000&width=800&height=450&aspect=true'
  },

  // --- Sobremesas ---
  {
    id: 13,
    nome: 'Milkshake de Chocolate',
    descricao: 'Delicioso milkshake cremoso de chocolate com chantilly.',
    preco: 20.00,
    categoria: 'Sobremesas',
    imagem: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 14,
    nome: 'Brownie com Sorvete',
    descricao: 'Brownie quente de chocolate meio amargo com uma bola de sorvete de creme e calda de chocolate.',
    preco: 24.00,
    categoria: 'Sobremesas',
    imagem: 'https://www.specialita.com/wp-content/uploads/2022/07/brownie-de-chocoavela-com-sorvete.jpg'
  },
  {
    id: 15,
    nome: 'Pudim de Leite',
    descricao: 'Fatia generosa do clássico pudim de leite condensado com calda de caramelo.',
    preco: 15.00,
    categoria: 'Sobremesas',
    imagem: 'https://www.minhareceita.com.br/app/uploads/2024/07/mobile-pudim-de-leite.png'
  }
];

export default menuData;