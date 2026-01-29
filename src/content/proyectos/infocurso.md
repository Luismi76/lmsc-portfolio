---
title: InfoCurso
excerpt: Sistema integral de gestión de formación académica. Backend robusto en Spring Boot y arquitectura de contenedores.
tech:
  - Java Spring Boot
  - Docker
  - PostgreSQL
  - Angular
  - Nginx
  - Coolify
image: /images/infocurso.png
status: online
---

## Descripción del proyecto

**InfoCurso** es una plataforma completa para la gestión administrativa y académica de centros de formación. Diseñada para automatizar procesos complejos como matriculaciones, gestión de tesorería y seguimiento del alumnado.

## Características principales

### 🎓 Gestión Académica
- **Expedientes de Alumnos**: Historial completo, calificaciones y asistencia.
- **Gestión de Cursos**: Planificación de calendarios, asignación de docentes y recursos.
- **Documentación Oficial**: Generación automática de actas y certificados.

### 💼 Módulo de Tesorería
- **Control de Cuotas**: Generación y seguimiento de recibos mensuales.
- **Facturación**: Emisión automatizada de facturas a alumnos y empresas.
- **Remesas Bancarias**: Exportación de ficheros SEPA para cobros recurrentes.

## Arquitectura Técnica

### Microservicios y Contenedores
El núcleo del sistema está construido sobre **Spring Boot (Java)**, proporcionando robustez y escalabilidad empresarial. Toda la aplicación está contenerizada con **Docker**, lo que permite despliegues consistentes en cualquier entorno.

- **Backend**: API RESTful segura con Spring Security y JWT.
- **Base de Datos**: PostgreSQL para integridad transaccional crítica.
- **Salud del Sistema**: Implementación de endpoints `/actuator/health` para monitorización proactiva y auto-recuperación en orquestadores.

### Despliegue Automatizado
Configurado en **Coolify** con pipelines de CI/CD que automatizan la construcción y despliegue de nuevas versiones. Solución de problemas complejos de red entre contenedores (backend-db-frontend) y tiempos de espera (start_period) optimizados para Java Spring Boot.

## Desafíos Resueltos
- **Persistencia y Seguridad**: Configuración de volúmenes Docker seguros y gestión de secretos para bases de datos en producción.
- **Comunicación Inter-servicio**: Orquestación precisa de tiempos de arranque para asegurar que el backend espera a la base de datos antes de iniciar (Healthchecks dependientes).
