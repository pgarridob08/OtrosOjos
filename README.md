# Otros Ojos · Cómo llegar

Sitio estático con mapas claros y accesibles para moverse por la ciudad. Sin cuentas ni contraseñas.

- `index.html`: portada, mapas («¿A dónde quieres llegar?»), cómo usarlos, «Cuéntanos» y lo que viene
- `mapa-*.html`: hojas carta para imprimir por ambos lados (PDF en `pdf/`)
- `recorrido-*.html`: recorrido paso a paso para el celular
- `etmday.html`, `olguin.html`: páginas de elección de ruta y del lugar
- `img/`: fotos, ilustraciones del proyecto Otros Ojos (MADIS UDD 2022), `mira.svg` (logo) y favicon
- `fonts/`: Atkinson Hyperlegible y Source Sans 3 (licencia OFL)

Identidad: vino #80294E, café #675029, mostaza #D5B009, beige #D6CBBA, lila #BB97A7, papel #F5F1EA, tinta #2B2320.

Render: Static Site, sin build command, publish directory `.` (o usar `render.yaml`).

Contacto público: otrosojoscolaboran@gmail.com (botones «Escríbenos por correo» y «Pedir un mapa nuevo» en `index.html`).

Pendientes:
- WhatsApp de Otros Ojos: los botones están ocultos en un comentario `OCULTO` en `index.html` (reemplazar `56900000000`)
- PDF para celular (un paso por página, 390×844): `pdf/*-celular.pdf`, generados desde los recorridos
- Íconos nuevos (rombos de alerta, miras) dentro de los esquemas de cada mapa
