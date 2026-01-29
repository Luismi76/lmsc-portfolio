---
title: Birracrucis
excerpt: Plataforma social gamificada para descubrir y completar rutas de tapas. Geolocalización en tiempo real y QR.
tech:
  - Next.js 15
  - TypeScript
  - Prisma
  - PostgreSQL
  - Tailwind CSS
  - Vercel/Coolify
demo: https://birracrucis.com
image: /images/birracrucis.png
status: online

---

## Descripción del proyecto

**Birracrucis** es una aplicación web progresiva (PWA) que gamifica la experiencia de ir de tapas ("tapeo"). Los usuarios pueden unirse a rutas creadas por la comunidad, hacer check-in en bares mediante **códigos QR**, y completar desafíos para ganar puntos y subir en el ranking.

## Características principales

### 🗺️ Experiencia de Usuario (Discovery Mode)
- **Geolocalización en tiempo real**: Mapa interactivo que centra automáticamente la vista en el usuario o en la ruta activa.
- **Rutas Dinámicas**: Sistema inteligente que guía a los usuarios paso a paso de bar en bar.
- **Modo Exploración**: Vista de mapa para descubrir nuevas rutas y eventos cercanos.

### 📱 Tecnología QR y Gamificación
- **Escáner QR integrado**: Check-in instantáneo en establecimientos participantes directamente desde el navegador (sin apps nativas).
- **Sistema de Logros**: Recompensas virtuales por completar rutas, visitar nuevos lugares o mantener rachas.
- **Social**: Rankings en tiempo real y perfiles de usuario con historial de logros.

## Arquitectura Técnica

### Frontend Moderno
Desarrollado con **Next.js 15 (App Router)** para aprovechar el Server Side Rendering (SSR) y optimizar el SEO. La interfaz utiliza **Tailwind CSS** con un diseño "mobile-first" fluido y animaciones suaves.

### Backend y Datos
- **Base de Datos**: PostgreSQL gestionado con **Prisma ORM** para una seguridad de tipos completa (Type-safety).
- **API Routes**: Endpoints seguros integrados en Next.js para manejar la lógica de negocio y las transacciones.

### Despliegue
Infraestructura híbrida utilizando **Vercel** para el frontend y **Coolify** (Self-hosted) para servicios auxiliares y bases de datos, garantizando control total y bajo coste.

## Desafíos Resueltos
- **Optimización de Mapas**: Implementación de lógica personalizada para prevenir el "grey map", gestionando la carga de tiles y el estado del mapa según la conectividad del usuario.
- **Microservicios y Docker**: Orquestación de contenedores para separar frontend, backend y base de datos, desplegados en Coolify con healthchecks personalizados para asegurar la disponibilidad (Zero Downtime Deployment).
