---
title: Hermandapp
excerpt: Plataforma SaaS multi-tenant para la gestión integral de hermandades y cofradías. Digitalización completa de censos, cuotas y comunicaciones.
tech:
  - Next.js 15
  - NestJS 10
  - PostgreSQL
  - Docker
  - Tailwind CSS 4
  - TypeScript
image: /images/hermandapp.png
status: online
---

## Descripción del Proyecto

**Hermandapp** es una solución SaaS diseñada para modernizar la gestión de las hermandades de Semana Santa. Resuelve la problemática de la gestión descentralizada (Excel, papel) ofreciendo una plataforma unificada y segura en la nube.

## Características Principales

### 🏛️ Gestión Integral (ERP para Hermandades)
- **Censo Digital**: Base de datos centralizada de hermanos con historial de modificaciones.
- **Tesorería Automatizada**: Generación de recibos, gestión de cuotas y remesas bancarias (SEPA).
- **Carnet Digital**: Generación automática de carnets con código QR verificable para acceso a eventos.

### 🔐 Arquitectura Multi-Tenant
Implementación de **aislamiento por esquema** en PostgreSQL. Cada hermandad tiene su propio esquema de base de datos, garantizando la seguridad y privacidad total de los datos sensible, mientras comparten una única instancia de la aplicación.

## Stack Tecnológico

### Backend (NestJS)
- Arquitectura modular y escalable.
- **TypeORM** para la gestión de base de datos y migraciones multi-schema.
- **Passport JWT** para autenticación segura basada en roles (Hermano, Junta, Admin).

### Frontend (Next.js 15)
- Interfaz moderna construida con **Tailwind CSS 4** y **shadcn/ui**.
- Optimización de rendimiento con Server Components.
- PWA para acceso móvil nativo.

## Infraestructura
Despliegue contenerizado con **Docker**, orquestando servicios de base de datos, backend, frontend y almacenamiento de objetos (**MinIO**) para documentos e imágenes.
