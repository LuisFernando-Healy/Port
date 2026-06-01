# 🚗 Robersoft - Backend API & Real-Time Server

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![MVC Pattern](https://img.shields.io/badge/Architecture-MVC-blue?style=for-the-badge)
![IoT](https://img.shields.io/badge/IoT-Hardware_Integration-orange?style=for-the-badge)

> **Core de comunicaciones y telemetría para el vehículo robótico teleoperado "Robersoft".**

Este repositorio contiene el código fuente del backend encargado de procesar la telemetría y orquestar la comunicación entre la interfaz de control y el hardware físico del robot. Fue reconocido como uno de los proyectos de ingeniería de software con mayor calificación de su generación debido a su código limpio y validación de datos en tiempo real.

## ⚙️ Arquitectura y Tecnologías

El sistema está estructurado bajo un patrón **MVC (Model-Controller)** orientado a APIs, separando la lógica de negocio de las estructuras de datos.

* **Entorno:** Node.js
* **Manejo de Rutas:** Express.js (para endpoints RESTful como `/api/data`).
* **Comunicación de Hardware:** Recepción de peticiones HTTP/POST con payloads de sensores físicos.

## Características Principales (Features)

  **Telemetría Ambiental Completa:** Endpoint dedicado para la recepción, validación y procesamiento de datos capturados por los sensores del robot (**Temperatura, Humedad y nivel de Gas**).
  **Validación de Datos en Entrada:** Implementación de controladores estrictos (`dataControllers.js`) que verifican la integridad de los datos (`undefined` checks) y devuelven estados HTTP precisos (ej. 400 Bad Request) si el hardware falla en el envío.
  **Timestamping:** Generación automática de marcas de tiempo (`Date.now()`) en el servidor para asegurar la sincronía de la telemetría antes de enviarla a la vista/modelo.
  **Código Limpio:** Arquitectura modularizada que permite escalar fácilmente agregando nuevos sensores o actuadores sin romper la lógica existente.

## Estructura del Proyecto

```text
RoberSoft/
├── src/
│   ├── controllers/    # Lógica de validación y procesamiento de peticiones
│   │   └── dataControllers.js 
│   └── models/         # Definición de estructuras de datos y estados
│       └── socketmodel.js
├── .gitignore          # Archivos y módulos ignorados por control de versiones
├── index.js            # Punto de entrada de la aplicación y configuración del servidor
├── package-lock.json   # Árbol de dependencias exacto
└── package.json        # Configuración del proyecto y scripts de ejecución



