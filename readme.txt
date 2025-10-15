EJERCICIO DE PRUEBA DE CARGA – LOGIN API
========================================

HERRAMIENTA UTILIZADA:
- K6 v0.49.0
- NodeJS no requerido
- Windows 11 (entorno local)

PASOS DE EJECUCIÓN:
1. Clonar o descargar el proyecto desde GitHub.
2. Verificar instalación de K6:
   > k6 version
3. Ubicarse en la carpeta del proyecto:
   > cd k6-login-test
4. Ejecutar la prueba:
   > k6 run script.js
5. Para exportar resultados a CSV:
   > k6 run --out csv=resultados.csv script.js

ESTRUCTURA DE ARCHIVOS:
- script.js        → Script principal de carga.
- data/users.csv   → Datos de usuarios para login.
- readme.txt       → Instrucciones de uso.
- conclusiones.txt → Hallazgos finales.

OBJETIVO:
- Simular 20 usuarios virtuales concurrentes (VUs).
- Evaluar tiempo de respuesta < 1.5 segundos.
- Aceptar tasa de error < 3% de las peticiones.

