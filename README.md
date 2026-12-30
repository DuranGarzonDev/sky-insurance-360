# Mundo Sky Insurance 360°

Sitio estático en HTML, CSS y JavaScript. Los panoramas, videos, ilustraciones y logotipos se sirven desde el proyecto. Al continuar una solicitud, la página abre el canal elegido con el mensaje preparado.

- Web publicada: https://durangarzondev.github.io/sky-insurance-360/
- Repositorio: https://github.com/DuranGarzonDev/sky-insurance-360

## Ejecutar en local

Desde PowerShell:

```powershell
cd "C:\Users\juang\Downloads\Sky - Web de Seguros"
Start-Process .\index.html
```

También se puede abrir `index.html` con Live Server en VS Code, o iniciar un servidor local con `py -m http.server 4174 --bind 127.0.0.1` y entrar en `http://127.0.0.1:4174/`.

## Referencias e implementación

- [Mapa de navegación en Canva](https://canva.link/1azkdswl8ggjhqa), páginas 1 a 4: ingreso, Empresarial, Hogar, Vehículos y ruta directa a Motos.
- [Drive de Sky](https://drive.google.com/drive/folders/1ya3T8RObpHhDFZdUE1OIoNtEHq7uPNbz): ciudad del 13 de noviembre; panoramas, videos y logotipos; formularios de Vida y Salud, Pymes, Obras Civiles y Logística.
- `assets/city-master.webp` usa `Mesa de trabajo 16.png`, el fondo limpio. `Mesa de trabajo 1.png` sirve como referencia de composición. La copia PNG maestra de la versión anterior queda fuera de publicación.
- `index.html` define los pines en el grupo SVG `#hotspots` con `viewBox="0 0 1600 800"`. Cada punto usa `data-zone`, un trazado para el objeto y un marcador. La ruta y los textos de menú están en `ZONES` dentro de `app.js`.
- La intro del 15 de diciembre (mejorada a 1080p conservando su pista de audio estéreo original) y la entrada y salida del 11 de diciembre de 2026 están en `assets/intro-city.mp4`, `assets/company/enter.mp4` y `assets/company/return.mp4`. La intro intenta reproducirse con sonido y ofrece un botón para activarlo si el navegador bloquea el autoplay con audio. Al terminar o saltar cada video, se muestra la vista interactiva. El modo de movimiento reducido omite los recorridos.
- La recepción usa `assets/company/allies.webp` (1675 × 939), convertido desde el PNG SIN ELEMENTOS del 15 de diciembre. Solo el logotipo de la capa 04 se recortó para `sky-screen.webp`. Los logotipos de los aliados (`estado.svg`, `mundial.svg`, `hdi.svg`) provienen de `04-LOGOs/LOGOS DE ALIADOS` en Drive en formato vectorial SVG y también aparecen en el encabezado de servicios y en el resumen de Hogar. Los botones son HTML. En pantallas estrechas el selector aparece debajo de la escena.
- Para regresar a la ciudad se puede usar el botón, el logo, Escape o el fondo de la recepción. La pinza hacia dentro en el fondo depende de que el navegador entregue ambos contactos. El zoom del navegador mantiene prioridad.
- En Vehículos las categorías abren directamente su cotizador sin video intermedio. Autos particulares incluye campos opcionales de marca/modelo/código Fasecolda, tomador/asegurado y accesorios, las preguntas cerradas incluyen botones `(i)` explicativos (como prenda financiera) y el cierre replica el panel `SOLICITUD ENVIADA` de las páginas 3 y 4 de Canva.
- `quote-flows.js` concentra las secciones, campos y variantes. `quote-wizard.js` gestiona navegación, validación y generación del resumen. `quote-wizard.css` contiene el diálogo adaptable y la recepción de Empresarial.
- Hogar sigue la página 2 de Canva: selector inicial sobre la fachada, explorador visual de 6 coberturas sobre fachada (Vivienda) o interior (Muebles y electrodomésticos), flujo de 3 pasos (`1 Tú y tu vivienda` con mapa/fachada ilustrativa, `2 Tu hogar y tus bienes`, `3 Fotos/documentos y Resumen con Editar`) y pantalla final interactiva con las 3 vistas de estado (`Solicitud recibida`, `Comparación de opciones`, `Te contactaremos`). El correo provisional se configura en `skyQuoteEmail` y WhatsApp en `WHATSAPP_NUMBER`, en `app.js`.

## Envío de solicitudes

La aplicación abre un borrador de correo para Hogar y prepara las demás solicitudes en WhatsApp. Hogar ofrece también WhatsApp como alternativa. El visitante confirma el envío en su aplicación. Los documentos de respaldo se comparten en la conversación con el asesor. La web, por sí sola, no puede confirmar entrega, emitir un radicado ni iniciar cobertura.
