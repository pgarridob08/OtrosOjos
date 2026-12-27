# Otros Ojos

Un mapa de experiencias entre generaciones: las personas mayores cuentan lo vivido y los niños lo preguntan, lo escriben y lo guardan. Sitio estático, sin cuentas ni contraseñas.

- `index.html`: portada. Historias, «Pregúntale hoy», el juego «Sigue el hilo», ida y vuelta, origen y cómo enviar una historia
- `mapas.html`: mapas para acompañar rutas nuevas (antes era la portada). Los enlaces antiguos `index.html#m-...` llevan aquí
- `pdf/juego-sigue-el-hilo.pdf`: hoja del juego, carta, por ambos lados
- `mapa-*.html`: hojas carta para imprimir por ambos lados (PDF en `pdf/`)
- `recorrido-*.html`: recorrido paso a paso para el celular
- `etmday.html`, `olguin.html`: páginas de elección de ruta y del lugar
- `img/`: fotos, ilustraciones del proyecto Otros Ojos (MADIS UDD 2022), logo (`logo-horizontal-*.svg`, `ovillo*.svg`), `compartir.png` (vista previa al enviar el enlace) y favicon. `mira.svg` es el logo anterior
- `fonts/`: Atkinson Hyperlegible, Source Sans 3 y Patrick Hand (licencia OFL)

Identidad: vino #80294E, café #675029, mostaza #D5B009, beige #D6CBBA, lila #BB97A7, papel #F5F1EA, tinta #2B2320.

Render: Static Site, sin build command, publish directory `.` (o usar `render.yaml`).

Contacto público: otrosojoscolaboran@gmail.com .

Historias: solo relatos de personas mayores que aceptaron compartirlos, sin nombre, edad ni lugar. Si alguien pide sacar el suyo, se borra de `index.html`.

Pendientes:
- WhatsApp de Otros Ojos: los botones están ocultos en un comentario `OCULTO` en `mapas.html` (reemplazar `56900000000`)
- PDF para celular (un paso por página, 390×844): `pdf/*-celular.pdf`, generados desde los recorridos
- Íconos nuevos (rombos de alerta, miras) dentro de los esquemas de cada mapa
