---
title: CVTool
excerpt: Generador de currículums automatizado (IaC philosophy) para crear múltiples versiones de CVs desde una única fuente de datos.
tech:
  - Python
  - Jinja2
  - YAML
  - WeasyPrint
  - CLI
image: /images/cvtool.png
repo: https://github.com/Luismi76/CVTool
status: online
---

## Descripción del proyecto

**CVTool** aplica la filosofía de "Infraestructura como Código" a la marca personal. Es una herramienta de línea de comandos (CLI) escrita en **Python** que permite mantener el historial profesional en un único fichero de datos estructurados y generar automáticamente currículums adaptados a diferentes ofertas o formatos.

## Características principales

### 📄 Multi-formato
Genera salidas de alta calidad en varios formatos simultáneamente:
- **PDF**: Con diseño profesional maquetado vía CSS/HTML (WeasyPrint).
- **Markdown**: Para publicar en repositorios de GitHub o webs estáticas.
- **Texto Plano**: Optimizado para superar filtros ATS (Applicant Tracking Systems).

### 🎯 Adaptabilidad
Permite definir "perfiles" en la configuración. Por ejemplo, generar un CV enfocado en _Backend_ ocultando skills de diseño, o un CV _Fullstack_ que muestre todo, sin tener que mantener documentos de Word separados.

### ⚡ Edición con Vista Previa en Tiempo Real
Implementación de un servidor local (backend en Python) que sirve fragmentos HTML actualizados vía WebSocket/AJAX al frontend a medida que se edita el archivo YAML. Esto permite ver los cambios instantáneamente en un layout a doble columna (Editor vs Preview).

## Arquitectura

### Motor de Templating
Utiliza **Jinja2** para separar completamente los datos (YAML) del diseño (HTML/CSS). Esto facilita cambiar el "tema" del currículum sin tocar una sola línea de contenido.

### Python Puro
Desarrollado con un enfoque modular, facilitando la extensión para nuevos formatos de salida o integración con APIs de LinkedIn (futuro).

## Por qué este proyecto
Demuestra capacidad para:
- Crear herramientas de automatización que ahorran tiempo real.
- Manipulación de archivos y formatos estructurados.
- Diseño de interfaces de línea de comandos (CLI) intuitivas.
