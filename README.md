# Biblioteca Musical

Aplicación web desarrollada con React para consultar álbumes y artistas mediante la API de TheAudioDB.

## Descripción

Biblioteca Musical permite buscar álbumes de diferentes artistas, consultar información detallada y agregar resultados a una biblioteca personal.

## Funcionalidades

- Búsqueda de álbumes por artista.
- Consumo de la API de TheAudioDB.
- Renderizado dinámico de resultados.
- Indicador de carga durante las peticiones.
- Manejo de errores y opción para reintentar.
- Mensaje cuando no se encuentran resultados.
- Visualización de detalles de un álbum.
- Navegación mediante React Router.
- Agregar álbumes a una biblioteca personal.
- Prevención de registros duplicados en la biblioteca.
- Componentes funcionales y Hooks de React.
- Custom Hook `useFetch` para realizar peticiones HTTP.

## Tecnologías utilizadas

- React
- React Router DOM
- JavaScript
- CSS
- TheAudioDB API
- Create React App

## Endpoints utilizados

### Buscar álbumes

```text
https://theaudiodb.com/api/v1/json/2/searchalbum.php?s=artist_name