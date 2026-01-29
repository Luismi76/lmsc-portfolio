---
title: TPV Print Agent
excerpt: Middleware Node.js que conecta aplicaciones web SaaS con impresoras térmicas locales (USB/Red).
tech:
  - Node.js
  - WebSocket
  - ESC/POS
  - PM2
  - ZeroMQ
image: /images/print-agent.png
repo: https://github.com/Luismi76/tpv-print-agent
status: online
---

## Descripción del proyecto

**TPV Print Agent** resuelve un problema crítico en el software de facturación en la nube (SaaS): la incapacidad de los navegadores para comunicarse directamente con el hardware local. Este agente ligero actúa como un puente seguro entre la nube y las impresoras de tickets físicas.

## Problema y Solución

Las aplicaciones web modernas no tienen acceso directo a los puertos USB o de red local por seguridad.
- **El Reto**: Imprimir tickets de venta instantáneamente desde una web sin diálogos de impresión del sistema operativo.
- **La Solución**: Un servicio en segundo plano que escucha peticiones vía WebSocket/HTTP local y traduce las órdenes a protocolo ESC/POS directo a la impresora.

## Características Técnicas

### 🔌 Conectividad Híbrida
- **API Local**: Servidor HTTP ligero para recibir trabajos de impresión desde la misma red.
- **Protocolo ESC/POS**: Implementación de comandos directos para impresoras térmicas (Epson, Bixolon, etc.), permitiendo corte de papel, apertura de cajón y formateo de texto nativo.

### 🚀 Rendimiento y Fiabilidad
- **Gestión de Colas**: Sistema para asegurar que ningún ticket se pierda si la impresora está ocupada o sin papel.
- **Auto-arranque**: Configuración con PM2 para asegurar que el servicio siempre esté activo en el TPV.

## Stack Tecnológico
- **Node.js**: Por su modelo de E/S no bloqueante, ideal para manejar conexiones de hardware.
- **Bibliotecas de Hardware**: Uso de drivers a bajo nivel para comunicación USB/Serial/Network.
