// src/config/siteConfig.js

const siteConfig = {
  // --- Informações Gerais ---
  empresa: "Burger House",
  slogan: "O Sabor que Conecta.",
  
  // --- Contato ---
  contato: {
    telefone: "(11) 99999-8887",
    email: "contato@burgerhouse.com",
    whatsapp: "5511999998888", // Formato internacional para link do WhatsApp
  },

  // --- Endereço ---
  endereco: {
    rua: "Avenida Principal, 123",
    cidade: "São Paulo",
    estado: "SP",
    cep: "01000-000",
    googleMapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.448580980203!2d-46.63402208502319!3d-23.55242498468758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59a9a6b12a3d%3A0x8e0de0c4f3d2df1b!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1661884705574!5m2!1spt-BR!2sbr",
  },

  // --- Redes Sociais ---
  redesSociais: {
    instagram: "https://instagram.com/burgerhouse",
    facebook: "https://facebook.com/burgerhouse",
    twitter: "https://twitter.com/burgerhouse",
  },

  // --- Horário de Funcionamento ---
  horarioFuncionamento: [
    { dia: "Terça a Quinta", horario: "18h - 23h" },
    { dia: "Sexta a Sábado", horario: "18h - 00h" },
    { dia: "Domingo", horario: "18h - 23h" },
    { dia: "Segunda", horario: "Fechado" },
  ],

  // --- Aparência e Tema ---
  tema: {
    darkMode: false,
    cores: {
      principal: "#D40000", 
      secundaria: "#000", 
      texto: "#333333",
      fundo: "#f4f4f4", 
      branco: "#ffffff",
    },

    coresDark: {
      principal: "#D40000",
      secundaria: "#1a1a1a",
      texto: "#e0e0e0",
      fundo: "#121212",
      branco: "#1e1e1e",
    }
  },

  // --- Outras Informações Relevantes ---
  informacoesAdicionais: {
    cnpj: "12.345.678/0001-90",
    anoFundacao: 2024,
  }
};

export default siteConfig;