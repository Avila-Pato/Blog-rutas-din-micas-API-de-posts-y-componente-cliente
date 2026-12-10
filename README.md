# next_dev

Proyecto de práctica con Next.js 16 (App Router). Implementa un blog simple de tres formas: páginas renderizadas en el servidor, una API REST y un componente cliente que consume esa API.

## Cómo ejecutar

```bash
npm install
npm run dev
```

Luego abrir <http://localhost:3000>.

## Estructura

```text
app/
  page.tsx                    Página de inicio, muestra la lista de posts
  data/post.ts                Datos de los posts y función getPostBySlug
  blog/
    index.tsx                 Componente IndexPost con la lista y los enlaces
    [slug]/page.tsx           Página de detalle de cada post
  api/
    posts/route.ts            GET /api/posts
    posts/[slug]/route.ts     GET /api/posts/:slug
  blog-api/
    page.tsx                  Página que usa el componente cliente
    PostsClient.tsx           Componente cliente que consume la API
```

## Rutas disponibles

| URL | Tipo | Descripción |
| --- | --- | --- |
| `/` | Página | Lista de posts con enlaces al detalle |
| `/blog/[slug]` | Página | Detalle de un post, por ejemplo `/blog/telecom-5g` |
| `/api/posts` | API | Devuelve la lista de posts en JSON, sin el contenido completo |
| `/api/posts/[slug]` | API | Devuelve un post completo en JSON, o 404 si no existe |
| `/blog-api` | Página | Lista cargada desde la API en el navegador |

## Cambios realizados

### 1. Corrección del enlace a los posts

El enlace de la lista apuntaba a `/blog/{slug}`, pero esa ruta respondía 404.

Causa: en el App Router una ruta solo existe si su carpeta contiene un archivo `page.tsx`. La página de detalle estaba en `app/blog/post/[slug].tsx`, que Next.js no reconoce como ruta, y además su ubicación correspondería a `/blog/post/...`.

Solución:

- Se movió el archivo a `app/blog/[slug]/page.tsx`.
- Se eliminó la carpeta vacía `app/blog/post`.
- Se corrigió la clase `text-Linkont-bold` del enlace por `font-bold`.

La página de detalle usa `generateStaticParams` para generar cada post en el build y `generateMetadata` para el título. En esta versión de Next.js `params` es una `Promise`, por eso se usa `await params`.

### 2. API de posts

Se crearon dos Route Handlers en `app/api/posts`, separados de las páginas del blog. En el App Router una API se define con un archivo `route.ts` que exporta una función por método HTTP.

- `app/api/posts/route.ts`: `GET` devuelve todos los posts sin el campo `content`.
- `app/api/posts/[slug]/route.ts`: `GET` busca el post por slug. Si existe responde con el post completo (200); si no, responde `{ "error": "Post no encontrado" }` con estado 404.

Ejemplos:

```bash
curl http://localhost:3000/api/posts
curl http://localhost:3000/api/posts/telecom-5g
curl http://localhost:3000/api/posts/no-existe
```

### 3. Consumo de la API desde un componente cliente

Se creó la página `/blog-api`:

- `app/blog-api/page.tsx` es un componente de servidor que solo renderiza `PostsClient`.
- `app/blog-api/PostsClient.tsx` lleva la directiva `"use client"`, necesaria para usar `useState`, `useEffect` y eventos como `onClick`.

Funcionamiento:

- Al montarse, llama a `GET /api/posts` y muestra la lista. Mientras carga muestra "Cargando posts..." y, si falla, un mensaje de error.
- Al hacer clic en un título, llama a `GET /api/posts/{slug}` y muestra el post completo debajo de la lista.
- Usa `AbortController` para cancelar la petición si el componente se desmonta antes de recibir la respuesta.

## Notas

- Un componente de servidor no necesita llamar a la API propia con `fetch`; puede importar los datos directamente, como hace `/blog/[slug]`. La API está pensada para clientes externos o componentes cliente.
- Para datos que no cambian, como esta lista, la versión renderizada en el servidor carga más rápido y es mejor para SEO, porque el HTML ya incluye el contenido.
- `app/blog/index.tsx` no es una ruta: solo es un componente que importa `app/page.tsx`. Si se quiere una página en `/blog`, hay que crear `app/blog/page.tsx`.
