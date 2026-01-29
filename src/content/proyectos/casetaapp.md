---
title: CasetaApp
excerpt: SaaS para la gestión eficiente de casetas de feria. Control de socios, acceso mediante QR y gestión de eventos en tiempo real.
tech:
  - NestJS 11
  - Next.js 15
  - PostgreSQL 16
  - Socket.io
  - Stripe
  - Web Push
image: /images/casetaapp.png
status: online
---

## Visión General

**CasetaApp** digitaliza la experiencia de las ferias, permitiendo a las casetas gestionar sus socios, accesos y eventos de forma profesional.

## Innovación Técnica

### 🔄 Aislamiento Multi-Tenant Avanzado
Utiliza una estrategia de **subdominios** (`caseta.lmsc.es`) para identificar automáticamente el tenant. Un middleware personalizado en NestJS inyecta el contexto del tenant en cada petición, asegurando que las consultas a base de datos (Postgres schemas) estén siempre aisladas.

### ⚡ Tiempo Real y Notificaciones
- **Socket.io**: Para actualizaciones en tiempo real de aforo y estado de la caseta.
- **Web Push API**: Notificaciones push progresivas (PWA) para avisar a los socios sobre eventos o cobros, sin necesidad de instalar una app nativa.

### 💳 Pagos Integrados
Integración profunda con **Stripe Connect**, permitiendo a cada caseta recibir pagos de cuotas directamente, con conciliación automática en el sistema.

## Stack
- **Backend**: NestJS 11 + TypeORM.
- **Frontend**: Next.js 15 + React 19 (RC).
- **Infraestructura**: Docker + MinIO para almacenamiento de activos.
