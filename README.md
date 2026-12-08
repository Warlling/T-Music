📖 Acerca del Proyecto

T-Music es una aplicación web de reproducción musical inspirada en plataformas modernas de streaming. Cuenta con una interfaz oscura con efectos glassmorphism, gestión de playlists personalizadas, sistema de canciones favoritas con persistencia local y un reproductor de audio completo en tiempo real.

✨ Características Principales

🔐 Pantalla de Bienvenida / Acceso: Overlay inicial de inicio de sesión y registro con transición fluida hacia la interfaz principal.

🎵 Reproductor de Audio Funcional:

Controles de Reproducir / Pausar, Siguiente, Anterior, Modo Aleatorio (Shuffle) y Repetir (Repeat).

Barra de progreso interactiva con visualización de tiempo transcurrido y duración total.

Control de volumen deslizable y botón de silencio (Mute).

⭐ Sistema de Favoritos Persistente: Marca cualquier canción desde las tarjetas, álbumes o el reproductor; se guarda automáticamente en localStorage y actualiza la vista de Canciones favoritas.

📂 Gestión de Playlists: Crea nuevas playlists personalizadas desde la barra lateral con almacenamiento en el navegador y menú colapsable.

💿 Explorador de Álbumes y Recomendaciones:

Carrusel horizontal de canciones recomendadas.

Vista detallada de álbumes con fondo desenfocado dinámico, lista de pistas, reproducción secuencial o aleatoria.

🎤 Panel "Reproduciendo Ahora" y Perfil de Artista: Muestra la portada actual junto con información biográfica y oyentes mensuales del artista en reproducción.

📱 Diseño Responsivo: Adaptable a pantallas de escritorio, tablets y dispositivos móviles.

🛠️ Tecnologías Utilizadas

HTML5: Estructura semántica, etiquetas de audio y accesibilidad (aria-labels).

CSS3: Flexbox, CSS Grid, variables personalizadas, efectos backdrop-filter (glassmorphism) y Media Queries para diseño adaptativo.

JavaScript (Vanilla ES6+): Manipulación del DOM, API de HTMLAudioElement, eventos interactivos y persistencia con localStorage.

📁 Estructura del Proyecto

T-Music/
├── proyecto_musica.html    # Estructura principal de la aplicación
├── style.css               # Estilos, animaciones y diseño responsivo
├── main.js                 # Lógica del reproductor, playlists y favoritos
├── logo.png                # Logotipo horizontal para la barra lateral
├── T-Music.png             # Imagen promocional / banner principal
├── t-music1.png            # Isotipo de la marca
├── canciones/              # Archivos de audio (.mp3, .m4a)
├── imgs_principales/       # Portadas de canciones, álbumes y playlists
├── imgs_banner/            # Imágenes rotativas del Hero Banner
└── info_artistas/          # Fotografías de perfil de los artistas


🚀 Cómo Ejecutar el Proyecto

Clona este repositorio:

git clone https://github.com/tu-usuario/t-music.git


Ingresa a la carpeta del proyecto:

cd t-music


Abre el proyecto en tu navegador:

Haz doble clic en proyecto_musica.html, o

Usa una extensión como Live Server en Visual Studio Code para evitar restricciones de carga local de recursos multimedia.

🔮 Mejoras Futuras

[ ] Barra de búsqueda en tiempo real por canción, álbum o artista.

[ ] Cola de reproducción dinámica editable.

[ ] Posibilidad de añadir canciones específicas a playlists creadas por el usuario.

[ ] Ecualizador visual de frecuencias de audio.
