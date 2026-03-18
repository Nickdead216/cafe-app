# ☕ CaféBloom — Sitio Web de Cafetería

Sitio web moderno para una cafetería ficticia construido con React, Vite y Tailwind CSS. Incluye menú interactivo con filtros por categoría y carrito de compras funcional.

![Status](https://img.shields.io/badge/Status-Live-brightgreen) ![React](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite) ![TailwindCSS](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss)

---

## ✨ Funcionalidades

- **Hero section** con estadísticas y llamada a la acción
- **Menú interactivo** con filtros por categoría (Cafés, Tés, Comida, Postres)
- **Carrito de compras** — agregar, eliminar y confirmar pedido con estado en React
- **Sección Nosotros** con valores del café y equipo
- **Reseñas de clientes** con puntuación
- **Footer** con horarios y contacto
- **Navbar responsivo** con menú móvil

## 🔗 Demo

**[Ver sitio en vivo →](https://nickdead216.github.io/cafe-app)**

## 🚀 Cómo correr localmente
```bash
git clone https://github.com/Nickdead216/cafe-app.git
cd cafe-app
npm install
npm run dev
```

Abre `http://localhost:5173` en tu navegador.

## 🛠️ Tecnologías

| Tecnología | Uso |
|---|---|
| React 18 | Componentes, useState, props |
| Vite 8 | Bundler y servidor de desarrollo |
| Tailwind CSS 3 | Estilos utilitarios |
| gh-pages | Deploy en GitHub Pages |

## 📁 Estructura
```
src/
  components/
    Navbar.jsx      # Navegación responsiva
    Hero.jsx        # Sección principal
    Menu.jsx        # Menú con filtros
    Cart.jsx        # Carrito de compras
    About.jsx       # Historia y equipo
    Reviews.jsx     # Reseñas de clientes
    Footer.jsx      # Pie de página
  data/
    menuData.js     # Datos del menú
  App.jsx           # Componente raíz con estado del carrito
```

## 👨‍💻 Autor

**Nicolás Vicentelo Ortiz** — [@Nickdead216](https://github.com/Nickdead216)  
Ingeniero Civil en Computación e Informática — UCN, Coquimbo