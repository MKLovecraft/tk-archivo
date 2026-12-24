<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/logo-oscuro.png">
  <img src="img/logo-claro.png" alt="TK Archivo" width="420">
</picture>

**Descargá videos de TikTok en calidad original, desde el navegador**

Download TikTok videos in original quality, from your browser

**[⬇ Instalar · Install](https://raw.githubusercontent.com/MKLovecraft/tk-archivo/main/tk-archivo.user.js)**

[Español](#español) · [English](#english)

</div>

## Español

![Botón de descarga sobre un video y sobre la miniatura de un perfil](img/captura.png)

TK Archivo agrega un botón de descarga a TikTok. Le pide el video original a [TikWM](https://www.tikwm.com/originalDownloader.html), un servicio externo, y lo guarda sin que salgas de la página.

### Qué hace

- **Calidad original con un clic:** no abre pestañas. Si TikWM no acepta el pedido directo, usa su página en una pestaña de fondo.
- **También en las miniaturas:** pasá el mouse sobre un video de un perfil y bajalo sin abrirlo.
- **Varios seguidos:** hacé clic en todos los que quieras. Se ponen en cola y bajan de a uno.
- **Shift + clic:** baja la versión HD, que suele tardar menos pero está más comprimida.
- **Publicaciones de fotos:** baja todas las imágenes.
- **Nombre ordenado:** `tiktok_@canal_ID_original.mp4`.
- **Desde un enlace:** en el menú de Tampermonkey podés pegar la dirección de un video.

### El botón

<img src="img/estados.png" alt="Oscuro: listo para bajar. Azul: trabajando. Verde: terminó. Rojo: falló" width="560">

Si falla, abajo aparece el motivo.

### Instalar

1. Instalá [Tampermonkey](https://www.tampermonkey.net/) en tu navegador.
2. En Chrome, Edge o Brave, abrí los detalles de la extensión y activá **Permitir scripts de usuario**. En Firefox no hace falta.
3. Abrí **[Instalar](https://raw.githubusercontent.com/MKLovecraft/tk-archivo/main/tk-archivo.user.js)** y confirmá.
4. Recargá TikTok. Si Tampermonkey pide permiso para conectarse a un sitio, fijate que sea por este script y elegí permitirlo siempre.

Tampermonkey avisa o actualiza solo cuando hay una versión nueva, según cómo lo tengas configurado.

### Tené en cuenta

- **Depende de TikWM.** Si ese servicio cambia o se cae, las descargas dejan de andar.
- **La espera es normal.** TikWM prepara cada original en el momento, así que un video corto puede tardar igual que uno largo.
- **No siempre hay original.** Si TikWM no lo consigue, el script avisa y no baja una versión peor sin decirte.
- **Privacidad:** a TikWM le llega el enlace público del video. El script no lee ni envía tu cookie de sesión de TikTok.
- Los avisos del script están en español.
- Respetá los derechos de autor y la privacidad de los demás.

## English

![Download button on a video and on a profile thumbnail](img/captura.png)

TK Archivo adds a download button to TikTok. It requests the original video from [TikWM](https://www.tikwm.com/originalDownloader.html), a third-party service, and saves it without you leaving the page.

### What it does

- **Original quality in one click:** no tabs opened. If TikWM rejects the direct request, it uses their page in a background tab.
- **On thumbnails too:** hover over a video on a profile and save it without opening it.
- **Several in a row:** click as many as you want. They queue up and download one at a time.
- **Shift + click:** saves the HD version, usually faster but more compressed.
- **Photo posts:** saves all the images.
- **Tidy file names:** `tiktok_@channel_ID_original.mp4`.
- **From a link:** paste a video's address from the Tampermonkey menu.

### The button

<img src="img/states.png" alt="Dark: ready. Blue: working. Green: done. Red: failed" width="480">

If it fails, the reason appears at the bottom.

### Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. In Chrome, Edge or Brave, open the extension's details and turn on **Allow User Scripts**. Firefox doesn't need this.
3. Open **[Install](https://raw.githubusercontent.com/MKLovecraft/tk-archivo/main/tk-archivo.user.js)** and confirm.
4. Reload TikTok. If Tampermonkey asks for permission to connect to a site, check that this script is asking and choose to always allow it.

Tampermonkey notifies you or updates by itself when there's a new version, depending on your settings.

### Keep in mind

- **It depends on TikWM.** If that service changes or goes down, downloads stop working.
- **Waiting is normal.** TikWM prepares each original on request, so a short video can take as long as a long one.
- **The original isn't always available.** If TikWM can't get it, the script tells you instead of quietly saving a worse version.
- **Privacy:** TikWM receives the video's public link. The script doesn't read or send your TikTok session cookie.
- The script's messages are in Spanish.
- Respect other people's copyright and privacy.

---

Proyecto independiente, sin relación con TikTok ni con TikWM · Independent project, not affiliated with TikTok or TikWM.

[MIT](LICENSE)
