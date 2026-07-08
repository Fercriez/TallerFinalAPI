# Taller Final API

Proyecto final desarrollado con React y Vite para el taller de API. Esta aplicación es completamente responsiva y se adapta a dispositivos móviles, tablets y de escritorio.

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
- **Gestión de Favoritos**: Permite marcar personajes como favoritos, los cuales se muestran en un panel lateral para un acceso rápido.
- **Bloqueo y Desbloqueo de Personajes**: Oculta personajes de la lista de resultados. Los personajes bloqueados se pueden gestionar y desbloquear desde su propio panel. **Regla de negocio importante**: si un personaje que está en la lista de favoritos es bloqueado, se eliminará automáticamente de dicha lista. Las listas de favoritos y bloqueados persisten al recargar la página.
- **Estadísticas Clave**: Muestra un resumen con la cantidad total de personajes, el número de favoritos y la cantidad de personajes bloqueados.

## 🧱 Estructura recomendada

- src/components: componentes reutilizables
- src/hooks: hooks personalizados
- src/services: lógica para consumir APIs
- src/pages: vistas o pantallas principales
- src/utils: funciones auxiliares

## �️ Tecnologías y Origen de Datos

Esta aplicación está construida con React y Vite, y consume datos públicos de la API de Rick and Morty para mostrar una lista de personajes con su imagen y nombre.
## 🔧 Hooks Personalizados

### `useFetch`

Para centralizar la lógica de peticiones HTTP, el proyecto implementa `useFetch`. Este hook gestiona los estados de carga (`loading`), datos (`data`) y errores (`error`), mejorando la experiencia del usuario al mostrar mensajes adecuados mientras se obtienen los datos de la API.

### `useLocalStorage`

Para garantizar que las selecciones de favoritos y bloqueados no se pierdan al recargar la página, se ha creado el hook `useLocalStorage`.

Este hook abstrae la interacción con la API de `localStorage` del navegador. Funciona de manera similar a `useState`, pero sincroniza automáticamente el estado con `localStorage`, leyendo el valor inicial guardado y actualizándolo cada vez que el estado cambia. Esto proporciona persistencia de datos de forma sencilla y reutilizable.

## 👨‍💻 Integrantes

- Fernando Olivares Pineda