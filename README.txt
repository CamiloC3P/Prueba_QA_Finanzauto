# Challenge

Este proyecto utiliza [Playwright](https://playwright.dev/) para realizar pruebas automatizadas de extremo a extremo en diferentes navegadores.

## Requisitos previos

1. Node.js (versión 14 o superior).
2. npm o yarn instalado.

## Ejecución de pruebas

Para realizar la ejecución en la terminal, se debe ejecutar el comando: npx playwright test

Si deseas ejecutarlo en el UI de Playwright, entonces ejecuta este comando: npx playwright test --ui

## Configuración

La configuración de Playwright se encuentra en el archivo playwright.config.js. Algunos puntos destacados:

- Directorio de pruebas: ./tests
- URL base: https://www.saucedemo.com
- Capturas de pantalla: Solo en caso de fallos.
- Rastros y videos: Retenidos en caso de fallos.
- Navegadores configurados:
 * Chromium
 * Firefox
 * Webkit

Puedes personalizar esta configuración según tus necesidades.


## Estructura del proyecto

├── fixtures/          # Datos de prueba
├── pages/             # Modelos de página
├── tests/             # Pruebas automatizadas
├── utils/             # Utilidades y funciones auxiliares
├── [`playwright.config.js`](playwright.config.js )  # Configuración de Playwright
├── [`package.json`](package.json )       # Dependencias y scripts
└── README.md          # Documentación del proyecto


## Reportes

Los reportes de las pruebas se generan automáticamente en formato HTML. Para abrir el reporte, ejecuta: npx playwright show-report

