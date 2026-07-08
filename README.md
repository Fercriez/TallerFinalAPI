# Taller Final API

Proyecto inicial desarrollado con React y Vite para el taller final de API.

## 🚀 Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   ```

2. Entra a la carpeta del proyecto:
   ```bash
   cd TallerFinalAPI
   ```

3. Instala las dependencias:
   ```bash
   npm install
   ```

4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## ✨ Funcionalidades Principales

- **Listado de Personajes**: Muestra una lista de personajes obtenida desde la API de Rick and Morty.
- **Búsqueda en tiempo real**: Permite filtrar los personajes por nombre utilizando la barra de búsqueda. El filtrado se realiza instantáneamente a medida que el usuario escribe.

## 🧱 Estructura recomendada

- src/components: componentes reutilizables
- src/hooks: hooks personalizados
- src/services: lógica para consumir APIs
- src/pages: vistas o pantallas principales
- src/utils: funciones auxiliares

## �️ Tecnologías y Origen de Datos

Esta aplicación está construida con React y Vite, y consume datos públicos de la API de Rick and Morty para mostrar una lista de personajes con su imagen y nombre.
## 🔧 Hook personalizado useFetch

El proyecto implementa un hook personalizado llamado useFetch para centralizar la lógica de peticiones HTTP. Este hook gestiona tres estados principales:

- loading: indica cuando la solicitud está en proceso.
- data: guarda la respuesta obtenida de la API.
- error: captura los fallos de la petición para mostrarlos en la interfaz.

Además, el componente CharacterList usa estos estados para mostrar mensajes visuales de carga o error, mejorando la experiencia del usuario cuando la API tarda en responder o falla.
## �� Integrantes

- Fernando Olivares Pineda