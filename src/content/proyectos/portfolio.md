---
title: Portfolio Personal
excerpt: Showcase profesional interactivo con diseño Glassmorphism, animaciones 3D y rendimiento perfecto (100 Lighthouse).
tech:
  - Astro 5
  - Tailwind CSS
  - TypeScript
  - View Transitions
  - Glassmorphism UI
image: /images/portfolio.png
status: online
repo: https://github.com/Luismi76/lmsc-portfolio
---

## Descripción del proyecto

Este mismo portfolio es un ejemplo de ingeniería web moderna. No es solo una tarjeta de visita, sino una demostración técnica de capacidad de diseño y optimización. Construido con **Astro 5**, ofrece una experiencia de navegación instantánea gracias a su arquitectura de "Islas" y View Transitions.

## Características principales

### 🎨 Diseño "Siguiente Nivel"
- **Glassmorphism**: Uso intensivo de efectos de desenfoque y transparencia para crear profundidad visual.
- **Bento Grid**: Layout modular y responsivo para presentar información densa (skills, stats) de forma digerible y estética.
- **Micro-interacciones**: Efectos de "tilt" 3D en tarjetas y badgets pulsantes que responden al cursor.

### ⚡ Performance Obsesivo
- **Zero JS by Default**: Astro envía HTML puro al navegador, hidratando solo los componentes interactivos necesarios.
- **Puntuación Perfecta**: Optimizado para alcanzar 100/100 en Core Web Vitals (Lighthouse/PageSpeed).
- **Modo Oscuro/Claro**: Sistema de temas robusto sin "flash warning" al cargar.

## Arquitectura Técnica

### Componentes y Estilos
- **Component-Driven**: Arquitectura modular reutilizable (ProjectCard, BentoItem).
- **Tailwind CSS Avanzado**: Uso de utilidades personalizadas (`glass`, `text-gradient`) y animaciones CSS nativas para máximo rendimiento (GPU accelerated).

### Experiencia de Desarrollo
- **Type-Safe**: Integración total con TypeScript y Zod para validar el contenido de los proyectos (Content Collections).
- **Ecosistema**: Uso de `npm` scripts optimizados para dev y build.

## Desafíos Resueltos
- **Diseño Wow-Factor**: Transformar un listado de proyectos simple en una experiencia visual inmersiva sin sacrificar velocidad de carga.
- **Animaciones Coordinadas**: Implementación de secuencias de entrada (staggered animations) para guiar la atención del usuario.
