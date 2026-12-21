# Revisión del portafolio (21/12/2026)

Proceso en tres iteraciones: auditoría, reescritura con Problema → Acción → Resultado y autocrítica. La versión definitiva está aplicada en `src/lib/data.ts` y los componentes.

## Inventario

- **GitHub (`nanci1121`, 25 repos públicos):** TFM-facturas-ts (FacturaIA), normflow, TFM-Invoice-Intelligence, conexion_exchange_ia, correo_exchange_ia_ollama, meteocat-custom, unifi-camera-reset-api, copias_USBs, pst-viewer-portable, app_entradas, projectoGmail, invoice-analyzer, seguimiento_facturas, clean-orders-ts, transcripcion_audio_texto, gestor-discos-usb, CorreosPowershell, apagadoProgramado, y otros de curso (miproyecto-git, server-socket.io-postgresql, ProgamarConGoUnServidor…).
- **Gitea privado:** home_assistant_config, configuracion_minimac (Hermes), lector-libro-electronicos, pc-msiGF75Thin9SC-debian (Centro de Seguridad GTK4), xiaomi-tv (fork), portafolio.
- **Carpetas locales sin repo:** cybersecurity_lab, masterclass-ddd, openClaw-docker, N8N, FlightFinder-main (proyecto de curso), google-litert-lm.
- **`~/Documentos` (resto):** homelab Proxmox (`02_Infraestructura_Servidores/Proxmox`, repo privado `proxmox-docs`, 44 commits) → añadido como primer caso de estudio; AudioLector pasa a la lista compacta. Formación DAM (`01_Proyectos_Archivados/Dam`) → marcador en «Sobre mí». Ejercicios de BIG School (clean architecture, TaskManager) y cursos → no se muestran.
- **Excluidos:** carnet-conducir (documentos personales), N8N y openClaw-docker (contienen credenciales en claro), harness-deepseek y miTV (código de terceros), web_3d (copia antigua del portafolio).

## Iteración 1 · Auditoría

Debilidades del portafolio publicado:

1. **Propuesta de valor genérica.** «Transformando ideas en arquitecturas digitales sólidas» vale para cualquiera. No dice qué problema resuelves ni para quién; el perfil real (sistemas + desarrollo + IA local en una empresa) no aparece.
2. **Proyectos sin impacto.** Cinco tarjetas de una línea, tres de ellas variantes de «facturas» y descripciones que no coinciden con el repo (`invoice-analyzer` es Electron + SQLite, no «Node.js + OCR»; `projectoGmail` es un descargador de adjuntos). No hay problema, solución ni resultado, y faltan los proyectos más fuertes (domótica, asistente Exchange con MCP, AudioLector con 139 tests, herramientas de sistemas).
3. **Relleno y afirmaciones no verificables.** «100 % Compromiso & Calidad», insignia «Senior Software Dev», «Fondo multimedia interactivo» con botón de audio en un vídeo mudo, textos de sección que no aportan («Cada proyecto es un reflejo de mi compromiso…»).
4. **Narrativa sin hilo.** «Sobre mí» menciona Huayi sin decir qué haces allí; el stack mezcla tecnologías sin evidencia (Flutter, Android, Ansible) con categorías vacías («Servidores», «Clientes») y un buscador para 17 iconos.
5. **Llamadas a la acción débiles.** «Conéctate conmigo» sin motivo para escribir, sin asunto en el correo, sin CV, sin ubicación ni tipo de puesto buscado; título de la pestaña en inglés («Venancio's Digital Portfolio») y sin metadatos para compartir.

## Iteración 2 · Reescritura (borrador)

- **Titular:** «Ingeniero de software full-stack especializado en IA y automatización».
- **Propuesta:** «Ayudo a empresas a automizar procesos con IA local y software a medida».
- **Sobre mí:** experiencia en Huayi, máster en BIG School, interés por la IA privada.
- **Proyectos (P → A → R):** FacturaIA, NormFlow, Domótica, Asistente Exchange, Invoice Audit Agent, AudioLector, Seguimiento de facturas, Gmail Downloader (8 tarjetas grandes).
- **Ejemplo de resultado:** «Mejora la eficiencia del proceso de facturación y reduce errores».
- **Stack:** se mantenían los iconos y el buscador, con nuevas tecnologías añadidas.
- **CTA:** «Contactar» + correo.

## Iteración 3 · Autocrítica y versión definitiva

**Nota de la iteración 2: 6,5/10** (mirada de reclutador técnico):

- El titular seguía diciendo «software full-stack» cuando la mitad de los proyectos son de sistemas: no diferencia. → Rol definitivo: **«Técnico de sistemas y desarrollador full-stack»**, propuesta centrada en *IA que no saca los datos de la red*.
- Resultados vagos («mejora la eficiencia»). → Cada resultado usa un hecho comprobable (39 automatizaciones, 139 tests, auditoría exportable, ningún correo sale de la red) o un **marcador [ ]** explícito cuando falta la métrica.
- Ocho tarjetas largas cansan y repiten «facturas». → **6 casos de estudio** + **8 herramientas** en formato compacto; seguimiento_facturas pasa a quedarse fuera.
- Los iconos del stack no aportan y había tecnologías sin respaldo. → Stack agrupado en 8 áreas con etiquetas, sin Flutter/Android/Ansible/Java.
- Proyectos privados sin explicación parecían enlaces rotos. → Nota «repositorio privado» con candado y, cuando existe, enlace a la parte pública (p. ej. integración Meteocat).
- CTA → «Ver casos de estudio» y «Escríbeme» (correo con asunto), sección «¿Hablamos?» con LinkedIn, ubicación y botón de CV opcional (`NEXT_PUBLIC_CV_URL`).

**Nota estimada de la versión definitiva: 8/10**; sube a 9 al rellenar los marcadores con métricas reales y añadir una demo o capturas.

## Marcadores

Todos rellenados el 21/12/2026: Barcelona; en Huayi desde 1996 y técnico de sistemas desde 2021; Máster de Desarrollo con IA (BIG School, 2026); CFGS DAM (Institut Obert de Catalunya, 2023); puesto buscado DevOps o full-stack; métricas del TFM (menos de 5 s por factura, más de un 90 % de precisión) en la tarjeta de Invoice Audit Agent, que es el TFM de BIG School; NormFlow marcado como proyecto personal en desarrollo; la tarjeta del asistente Exchange pasa a ser Gmail Attachment Downloader (el asistente queda en la lista compacta); respuesta en 48–72 h. Sigue opcional `NEXT_PUBLIC_CV_URL`.
