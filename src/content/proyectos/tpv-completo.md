---
title: TPV Cloud 360
excerpt: Ecosistema integral de punto de venta en la nube. Incluye comandero digital, pantallas de cocina (KDS) en tiempo real y puente de hardware para impresión.
tech:
  - Next.js 15
  - NestJS/Java
  - WebSockets (STOMP)
  - Docker
  - Electron
  - PostgreSQL
image: /images/tpv.png
status: online
---

## Descripción del Sistema

**TPV Cloud 360** no es solo un software de facturación, es una suite completa de gestión para hostelería que conecta la sala, la cocina y la administración en tiempo real. 

El sistema resuelve el flujo completo del restaurante, desde la toma de la comanda en mesa hasta su preparación en cocina y cobro final.

## Módulos del Ecosistema

### 🖥️ Pantallas de Cocina (KDS)
Sistema de visualización para cocineros y camareros que reemplaza las impresoras de tickets tradicionales.
- **Tiempo Real**: Actualización instantánea vía **WebSockets/STOMP** cuando entra una nueva comanda.
- **Gestión de Estados**: Flujo de trabajo visual: `Pendiente → Preparación → Listo`.
- **Síntesis de Voz**: Anuncio automático de nuevas comandas utilizando la Web Speech API.
- **Métricas**: Dashboard integrado de tiempos medios de preparación.

### 🖨️ TPV Print Agent
Puente de hardware desarrollado en **Node.js/Electron** que permite a la aplicación web (SaaS) comunicarse con dispositivos locales.
- **Impresión Térmica**: Driver ESC/POS personalizado para enviar tickets raw a impresoras USB y de red.
- **Modo Servicio**: Ejecutable que corre en segundo plano en Windows/Linux.

### 📱 Comandero Móvil & Backoffice
Interfaz optimizada para tablets y móviles para la toma de pedidos, gestión de mesas y análisis de ventas en tiempo real.

## Arquitectura Técnica

El sistema utiliza una arquitectura distribuida moderna:

1.  **Backend Central**: API RESTful + Servidor WebSocket que orquesta todos los eventos.
2.  **Frontend (Next.js)**: Múltiples aplicaciones cliente (KDS, Comandero, Admin) consumiendo la misma API.
3.  **Local Agent**: Microservicio instalado en el local para romper la barrera nube-hardware.

### Tecnologías Clave
- **Frontend**: Next.js 15, React 19, Tailwind CSS 4, Zustand.
- **Validación**: Doble capa de seguridad de tipos con TypeScript + Zod (Runtime).
- **Despliegue**: Contenerización total con Docker para despliegue en cualquier infraestructura cloud o local.
