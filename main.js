document.addEventListener('DOMContentLoaded', () => {
    const playlistsSidebar = document.getElementById('playlists-sidebar');
    const collapsePlaylistsBtn = document.getElementById('collapse-playlists-btn');
    const addPlaylistBtn = document.getElementById('add-playlist-btn');
    const playlistsList = document.getElementById('playlists-list');

    if (playlistsSidebar && collapsePlaylistsBtn) {
        collapsePlaylistsBtn.addEventListener('click', () => {
            const isCollapsed = playlistsSidebar.classList.toggle('is-collapsed');
            collapsePlaylistsBtn.setAttribute('aria-expanded', String(!isCollapsed));
            collapsePlaylistsBtn.setAttribute('aria-label', isCollapsed ? 'Expandir playlists' : 'Contraer playlists');
        });
    }

    if (playlistsList && addPlaylistBtn) {
        const storageKey = 't-music-playlists';

        const crearElementoPlaylist = nombre => {
            const item = document.createElement('button');
            item.className = 'playlist-item';
            item.type = 'button';
            item.dataset.playlistName = nombre;
            item.setAttribute('aria-pressed', 'false');

            const cover = document.createElement('img');
            cover.src = 'imgs_principales/playlist1.jpg';
            cover.alt = '';

            const info = document.createElement('span');
            info.className = 'playlist-info';
            const title = document.createElement('span');
            title.className = 'playlist-name';
            title.textContent = nombre;
            info.appendChild(title);
            item.append(cover, info);
            return item;
        };

        try {
            const playlistsGuardadas = JSON.parse(localStorage.getItem(storageKey) || '[]');
            if (Array.isArray(playlistsGuardadas)) {
                playlistsGuardadas
                    .filter(nombre => typeof nombre === 'string' && nombre.trim())
                    .forEach(nombre => playlistsList.appendChild(crearElementoPlaylist(nombre)));
            }
        } catch (error) {
            // Si el almacenamiento del navegador no está disponible, se conservan las playlists iniciales.
        }

        addPlaylistBtn.addEventListener('click', () => {
            const nombre = window.prompt('¿Cómo quieres llamar a tu playlist?');
            if (!nombre || !nombre.trim()) return;

            const nombreLimpio = nombre.trim();
            const nombresExistentes = [...playlistsList.querySelectorAll('.playlist-item')]
                .map(item => item.dataset.playlistName.toLocaleLowerCase());
            if (nombresExistentes.includes(nombreLimpio.toLocaleLowerCase())) {
                window.alert('Ya existe una playlist con ese nombre.');
                return;
            }

            playlistsList.appendChild(crearElementoPlaylist(nombreLimpio));
            try {
                const playlistsGuardadas = JSON.parse(localStorage.getItem(storageKey) || '[]');
                const listas = Array.isArray(playlistsGuardadas) ? playlistsGuardadas : [];
                listas.push(nombreLimpio);
                localStorage.setItem(storageKey, JSON.stringify(listas));
            } catch (error) {
                // La playlist queda visible durante esta sesión aunque no se pueda guardar.
            }
        });
    }

    // Datos de las canciones disponibles y los álbumes, incluyendo sus metadatos y rutas de archivos.
    const cancionesDisponibles = [
        { archivo: 'Track1.mp3', titulo: 'santa no eRES', artista: 'Remers, Alejo', portada: 'imgs_principales/re.png' },
        { archivo: 'Track2.mp3', titulo: 'ELLAELLA', artista: 'SAIKO, Zion, Yapi', portada: 'imgs_principales/ELLA.avif' },
        { archivo: 'Track3.mp3', titulo: 'NOCHES DE MAS', artista: 'Alejo', portada: 'imgs_principales/ale.jpg' },
        { archivo: 'Track4.mp3', titulo: 'Celosa', artista: 'Kidd Voodoo', portada: 'imgs_principales/kid.jpg' },
        { archivo: 'Track5.mp3', titulo: 'terminamos & REpito', artista: 'Remers, Jay Wheeler', portada: 'imgs_principales/re.png' },
        { archivo: 'Track6.mp3', titulo: 'BIMEL', artista: 'Alvaro Diaz', portada: 'imgs_principales/OMAKASE.jpg' },
        { archivo: 'Track7.mp3', titulo: 'POR SI MAÑANA NO ESTOY', artista: 'Omar Courtz', portada: 'imgs_principales/PSMNE.jpg' },
        { archivo: 'Track8.mp3', titulo: 'CON ÉL', artista: 'Myke Towers', portada: 'imgs_principales/LM2.jpg' },
        { archivo: 'Track9.mp3', titulo: 'HIDE PURPLE RAIN V6.wav', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track10.mp3', titulo: 'LA SANTA', artista: 'Bad Bunny, Daddy Yankee', portada: 'imgs_principales/YHLQMDLG.jpg' },
        { archivo: 'Track11.m4a', titulo: '47191501', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track12.mp3', titulo: 'Abracadabra', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track13.mp3', titulo: 'Adios v3.wav', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track14.mp3', titulo: 'Arizona Mix 5 Master 48_24', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track15.mp3', titulo: 'CONVERSACIONES MIX 2 master 48_24.wav', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track16.mp3', titulo: 'LUEGO MIX 1 master 48_24.wav', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track17.mp3', titulo: 'EC JZ N Freestyle', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track18.mp3', titulo: 'Ela Timbaland', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track19.mp3', titulo: 'Spooky Drill V3', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track20.mp3', titulo: 'Throw It Back', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track21.mp3', titulo: 'EMO LOOP con Drums V2.wav', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track22.mp3', titulo: 'Hollywood Malibu', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track23.mp3', titulo: 'Me Siento KBRN Mix 2 Master 48_24.wav', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track24.mp3', titulo: 'Sabrina V5.wav', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track25.mp3', titulo: 'SBF6 Mix 3 48_24.wav', artista: 'Eladio Carrion', portada: 'imgs_principales/ADL.png' },
        { archivo: 'Track26.mp3', titulo: 'RACK$$', artista: 'Alejo', anio: '2026', portada: 'imgs_principales/RACK$$.png' },
    ];

    const albumes = [
        { titulo: 'La Ré Baby', artista: 'Remers', anio: '2026', portada: 'imgs_principales/re.png', canciones: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
        { titulo: 'OMAKASE', artista: 'Alvaro Diaz', anio: '2024', portada: 'imgs_principales/OMAKASE.jpg', canciones: [5, 2, 0] },
        { titulo: 'Por si mañana no estoy', artista: 'Omar Courtz', anio: '2025', portada: 'imgs_principales/PSMNE.jpg', canciones: [6, 8, 1] },
        { titulo: 'Lyke Myke (DELUXE)', artista: 'Myke Towers', anio: '2025', portada: 'imgs_principales/LM2.jpg', canciones: [7, 3, 4] },
        { titulo: 'YHLQMDLG', artista: 'Bad Bunny', anio: '2020', portada: 'imgs_principales/YHLQMDLG.jpg', canciones: [9, 4, 1] },
        { titulo: 'Archivos Eladio', artista: 'Eladio Carrion', anio: '2026', portada: 'imgs_principales/ADL.png', canciones: [8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24] },
        { titulo: '47191501', artista: 'Eladio Carrion', anio: '2026', portada: 'imgs_principales/ADL.png', canciones: [8, 5, 2] },
        { titulo: 'RACK$$', artista: 'Alejo', anio: '2026', portada: 'imgs_principales/RACK$$.png', canciones: [25] }
        
    ];

    const exploreBtn = document.getElementById('explore-btn');
    const trackTitle = document.querySelector('.player-title');
    const trackArtist = document.querySelector('.player-artist');
    const trackCover = document.querySelector('.player-cover');
    const nowPlayingPanel = document.getElementById('now-playing-panel');
    const nowPlayingLabel = document.querySelector('.now-playing-label');
    const nowPlayingCover = document.getElementById('now-playing-cover');
    const nowPlayingTitle = document.getElementById('now-playing-title');
    const nowPlayingArtist = document.getElementById('now-playing-artist');
    const artistInfoImage = document.getElementById('artist-info-image');
    const artistInfoName = document.getElementById('artist-info-name');
    const artistInfoListeners = document.getElementById('artist-info-listeners');
    const artistInfoBio = document.getElementById('artist-info-bio');
    const heroBanner = document.querySelector('.hero-banner');
    const bannerImages = [
        'imgs_banner/p1.jpg',
        'imgs_banner/p2.jpg',
        'imgs_banner/p3.jpg',
        'imgs_banner/p4.jpg',
        'imgs_banner/p5.jpg',
        'imgs_banner/p6.jpg',
        'imgs_banner/p7.jpg',
        'imgs_banner/p8.jpg',
        'imgs_banner/p9.jpg',
        'imgs_banner/p10.jpg',
        'imgs_banner/p11.jpg',
        'imgs_banner/p12.jpg',
        'imgs_banner/pkp.png'
    ];
    let bannerImageIndex = 2;
    let currentTrackIndex = -1;
    let shuffleEnabled = false;
    let repeatEnabled = false;
    let favoritePageActive = false;

    const favoriteStorageKey = 't-music-favorite-tracks';
    const favoriteCount = document.getElementById('favorite-count');
    const favoritePlaylistToggle = document.getElementById('favorite-playlist-toggle');
    const showAllPlaylistsBtn = document.getElementById('show-all-playlists-btn');
    const favoriteCurrentBtn = document.getElementById('favorite-current-btn');
    const nowPlayingFavoriteBtn = document.getElementById('now-playing-favorite-btn');
    const favoriteTrackFiles = new Set();

    try {
        const savedFavorites = JSON.parse(localStorage.getItem(favoriteStorageKey) || '[]');
        if (Array.isArray(savedFavorites)) {
            const availableFiles = new Set(cancionesDisponibles.map(cancion => cancion.archivo));
            savedFavorites
                .filter(archivo => typeof archivo === 'string' && availableFiles.has(archivo))
                .forEach(archivo => favoriteTrackFiles.add(archivo));
        }
    } catch (error) {
        // Si el almacenamiento no está disponible, los favoritos se mantienen durante esta sesión.
    }

    function crearBotonFavorito(indice, clase = '') {
        const cancion = cancionesDisponibles[indice];
        if (!cancion) return null;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = `favorite-toggle-btn ${clase}`.trim();
        button.dataset.trackIndex = String(indice);
        button.dataset.favoriteFile = cancion.archivo;
        button.setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-label', `Añadir ${cancion.titulo} a favoritas`);
        button.title = 'Añadir a canciones favoritas';
        button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 3.5 2.65 5.37 5.93.86-4.29 4.18 1.01 5.91L12 17.03l-5.3 2.79 1.01-5.91-4.29-4.18 5.93-.86z"/></svg>';
        button.addEventListener('click', event => {
            event.stopPropagation();
            alternarFavorito(indice);
        });
        return button;
    }

    function actualizarEstadoBotonFavorito(button, cancion, esFavorita) {
        if (!button || !cancion) return;
        button.classList.toggle('is-favorite', esFavorita);
        button.classList.toggle('active', esFavorita);
        button.setAttribute('aria-pressed', String(esFavorita));
        button.setAttribute('aria-label', `${esFavorita ? 'Quitar' : 'Añadir'} ${cancion.titulo} ${esFavorita ? 'de' : 'a'} favoritas`);
        button.title = esFavorita ? 'Quitar de canciones favoritas' : 'Añadir a canciones favoritas';
    }

    function actualizarListaFavoritos() {
        if (favoriteCount) favoriteCount.textContent = String(favoriteTrackFiles.size);
        document.querySelectorAll('.favorite-toggle-btn').forEach(button => {
            const cancion = cancionesDisponibles[Number(button.dataset.trackIndex)];
            actualizarEstadoBotonFavorito(button, cancion, favoriteTrackFiles.has(button.dataset.favoriteFile));
        });

        [favoriteCurrentBtn, nowPlayingFavoriteBtn].forEach(button => {
            if (!button) return;
            const cancionActual = cancionesDisponibles[currentTrackIndex];
            button.disabled = !cancionActual;
            if (cancionActual) {
                button.dataset.trackIndex = String(currentTrackIndex);
                button.dataset.favoriteFile = cancionActual.archivo;
                actualizarEstadoBotonFavorito(button, cancionActual, favoriteTrackFiles.has(cancionActual.archivo));
            } else {
                button.classList.remove('active', 'is-favorite');
                button.setAttribute('aria-pressed', 'false');
            }
        });
    }

    function alternarFavorito(indice) {
        const cancion = cancionesDisponibles[indice];
        if (!cancion) return;

        if (favoriteTrackFiles.has(cancion.archivo)) {
            favoriteTrackFiles.delete(cancion.archivo);
        } else {
            favoriteTrackFiles.add(cancion.archivo);
        }

        try {
            localStorage.setItem(favoriteStorageKey, JSON.stringify([...favoriteTrackFiles]));
        } catch (error) {
            // La lista en pantalla sigue funcionando aunque no se pueda guardar entre sesiones.
        }
        actualizarListaFavoritos();
        if (favoritePageActive) renderizarPlaylistFavoritos();
    }

    document.querySelectorAll('.music-card[data-track-index] .card-image-container').forEach(container => {
        const card = container.closest('.music-card');
        const favoriteButton = crearBotonFavorito(Number(card.dataset.trackIndex), 'card-favorite-btn');
        if (favoriteButton) container.appendChild(favoriteButton);
    });

    if (favoritePlaylistToggle) favoritePlaylistToggle.addEventListener('click', mostrarPlaylistFavoritos);
    if (showAllPlaylistsBtn) showAllPlaylistsBtn.addEventListener('click', cerrarAlbum);

    actualizarListaFavoritos();

    function obtenerPerfilArtista(artista) {
        const nombreArtista = (artista || '').toLowerCase();
        const perfilesArtistas = [
            { nombres: ['remers', 'remer'], imagen: 'info_artistas/remer.webp', oyentes: '385,420 oyentes mensuales', bio: 'Artista emergente de la nueva escena urbana.' },
            { nombres: ['saiko'], imagen: 'info_artistas/saiko.jpg', oyentes: '4,108,730 oyentes mensuales', bio: 'Una de las voces destacadas del pop urbano español.' },
            { nombres: ['alejo'], imagen: 'info_artistas/Alejo.jpg', oyentes: '1,245,680 oyentes mensuales', bio: 'Artista colombiano conocido por sus sonidos frescos y melódicos.' },
            { nombres: ['kidd voodoo'], imagen: 'info_artistas/kvoo.jpg', oyentes: '2,904,115 oyentes mensuales', bio: 'Referente chileno de la música urbana y los ritmos alternativos.' },
            { nombres: ['alvaro diaz'], imagen: 'info_artistas/Alvaro.jpg', oyentes: '2,631,500 oyentes mensuales', bio: 'Creador puertorriqueño que mezcla rap, pop y sonidos futuristas.' },
            { nombres: ['omar courtz'], imagen: 'info_artistas/Omar.jpg', oyentes: '3,780,240 oyentes mensuales', bio: 'Una de las nuevas figuras con mayor proyección de Puerto Rico.' },
            { nombres: ['myke towers'], imagen: 'info_artistas/Myke.jpg', oyentes: '18,420,600 oyentes mensuales', bio: 'Artista puertorriqueño destacado dentro del reguetón y el trap latino.' },
            { nombres: ['eladio carrion'], imagen: 'info_artistas/Eladio.jpg', oyentes: '5,210,000 oyentes mensuales', bio: 'Rapero y cantante puertorriqueño conocido por su estilo versátil y lírico.' },
            { nombres: ['bad bunny'], imagen: 'info_artistas/BBunny.jpg', oyentes: '50,000,000 oyentes mensuales', bio: 'Artista puertorriqueño de renombre mundial, conocido por su estilo único en el reguetón y trap.' }
            
        ];

        return perfilesArtistas.find(({ nombres }) =>
            nombres.some(nombre => nombreArtista.includes(nombre))
        );
    }

    function actualizarPanelAhoraSuena(cancion) {
        if (!cancion) return;
        const perfilArtista = obtenerPerfilArtista(cancion.artista);
        if (nowPlayingCover) nowPlayingCover.src = cancion.portada || nowPlayingCover.src;
        if (nowPlayingTitle) nowPlayingTitle.textContent = cancion.titulo || 'Nombre de la canción';
        if (nowPlayingArtist) nowPlayingArtist.textContent = cancion.artista || 'Nombre del artista';
        if (artistInfoImage && perfilArtista) artistInfoImage.src = perfilArtista.imagen;
        if (artistInfoName) artistInfoName.textContent = cancion.artista || 'Nombre del artista';
        if (artistInfoListeners && perfilArtista) artistInfoListeners.textContent = perfilArtista.oyentes;
        if (artistInfoBio && perfilArtista) artistInfoBio.textContent = perfilArtista.bio;
        if (nowPlayingPanel) nowPlayingPanel.classList.add('is-visible');
    }

    if (heroBanner) {
        setInterval(() => {
            bannerImageIndex = (bannerImageIndex + 1) % bannerImages.length;
            const nextBannerImage = `url('${bannerImages[bannerImageIndex]}')`;
            heroBanner.style.setProperty('--banner-next', nextBannerImage);
            heroBanner.classList.add('is-changing');

            setTimeout(() => {
                heroBanner.style.setProperty('--banner-current', nextBannerImage);
                heroBanner.classList.remove('is-changing');
            }, 1200);
        }, 10000);
    }

    
    // 0. ELEMENTO AUDIO VIRTUAL (Para reproducir sonido de la carpeta)
    
    let audioPlayer = document.getElementById('audio-player');
    if (!audioPlayer) {
        audioPlayer = document.createElement('audio');
        audioPlayer.id = 'audio-player';
        document.body.appendChild(audioPlayer);
    }
    audioPlayer.volume = 0.7;

    function cargarCancion(indice, iniciar = true) {
        const cancion = cancionesDisponibles[indice];
        if (!cancion) return;

        currentTrackIndex = indice;
        audioPlayer.src = `canciones/${encodeURIComponent(cancion.archivo)}`;

        if (trackTitle) trackTitle.textContent = cancion.titulo;
        if (trackArtist) trackArtist.textContent = cancion.artista;
        if (trackCover) trackCover.src = cancion.portada;
        actualizarPanelAhoraSuena(cancion);
        actualizarListaFavoritos();

        if (iniciar) audioPlayer.play();
    }

    const albumsSection = document.getElementById('albums-section');
    const albumView = document.getElementById('album-view');
    const mainContent = document.querySelector('.main-content');
    const albumCover = document.getElementById('album-cover');
    const albumType = document.getElementById('album-type');
    const albumTitle = document.getElementById('album-title');
    const albumArtist = document.getElementById('album-artist');
    const albumYear = document.getElementById('album-year');
    const albumMeta = document.getElementById('album-meta');
    const albumTrackList = document.getElementById('album-track-list');
    let albumActual = null;

    function renderizarPistas(indicesCanciones) {
        albumTrackList.innerHTML = indicesCanciones.map((trackIndex, position) => {
            const cancion = cancionesDisponibles[trackIndex];
            if (!cancion) return '';
            return `<div class="album-track-row album-track-button" data-track-index="${trackIndex}">
                <span>${position + 1}</span>
                <span class="album-track-title"><strong>${cancion.titulo}</strong><span>${cancion.artista}</span><button class="favorite-toggle-btn album-favorite-btn" type="button" data-track-index="${trackIndex}" data-favorite-file="${cancion.archivo}" aria-pressed="false" aria-label="Añadir canción a favoritas" title="Añadir a canciones favoritas"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 3.5 2.65 5.37 5.93.86-4.29 4.18 1.01 5.91L12 17.03l-5.3 2.79 1.01-5.91-4.29-4.18 5.93-.86z"/></svg></button></span>
                <span>${(314763 - position * 18942).toLocaleString('es-ES')}</span>
                <span>${position % 2 === 0 ? '3:09' : '2:26'}</span>
            </div>`;
        }).join('');

        if (!indicesCanciones.length) {
            const emptyMessage = document.createElement('p');
            emptyMessage.className = 'playlist-page-empty';
            emptyMessage.textContent = 'Todavía no has marcado canciones como favoritas. Usa la estrella en cualquier canción para añadirla aquí.';
            albumTrackList.appendChild(emptyMessage);
        }
        actualizarListaFavoritos();
    }

    function mostrarAlbum(indice) {
        const album = albumes[indice];
        if (!album || !albumView) return;
        favoritePageActive = false;
        albumActual = album;
        albumsSection.hidden = true;
        albumView.hidden = false;
        albumView.classList.remove('favorite-playlist-open');
        mainContent.classList.add('album-open');
        albumView.style.setProperty('--album-background', `url('${album.portada}')`);
        albumCover.src = album.portada;
        albumCover.alt = `Portada del álbum ${album.titulo}`;
        albumType.textContent = 'Álbum';
        albumTitle.textContent = album.titulo;
        albumArtist.textContent = album.artista;
        albumYear.textContent = album.anio;
        albumMeta.textContent = `${album.canciones.length} canciones`;
        document.getElementById('album-back-btn').textContent = '← Volver a álbumes';
        document.getElementById('album-play-btn').setAttribute('aria-label', 'Reproducir álbum');
        document.getElementById('album-shuffle-btn').setAttribute('aria-label', 'Reproducir álbum en aleatorio');
        renderizarPistas(album.canciones);
        albumView.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function renderizarPlaylistFavoritos() {
        if (!albumView) return;
        const indicesFavoritos = cancionesDisponibles
            .map((cancion, indice) => favoriteTrackFiles.has(cancion.archivo) ? indice : -1)
            .filter(indice => indice >= 0);

        favoritePageActive = true;
        albumActual = { titulo: 'Canciones favoritas', canciones: indicesFavoritos };
        albumsSection.hidden = true;
        albumView.hidden = false;
        albumView.classList.add('favorite-playlist-open');
        mainContent.classList.add('album-open');
        albumView.style.setProperty('--album-background', "url('imgs_principales/favoritas.svg')");
        albumCover.src = 'imgs_principales/favoritas.svg';
        albumCover.alt = 'Estrella azul de canciones favoritas';
        albumType.textContent = 'Playlist';
        albumTitle.textContent = 'Canciones favoritas';
        albumArtist.textContent = 'Tu colección';
        albumYear.textContent = 'T-Music';
        albumMeta.textContent = `${indicesFavoritos.length} ${indicesFavoritos.length === 1 ? 'canción' : 'canciones'}`;
        document.getElementById('album-back-btn').textContent = '← Volver a tu biblioteca';
        document.getElementById('album-play-btn').setAttribute('aria-label', 'Reproducir canciones favoritas');
        document.getElementById('album-shuffle-btn').setAttribute('aria-label', 'Reproducir favoritas en aleatorio');
        renderizarPistas(indicesFavoritos);
        const hasFavorites = indicesFavoritos.length > 0;
        document.getElementById('album-play-btn').disabled = !hasFavorites;
        document.getElementById('album-shuffle-btn').disabled = !hasFavorites;
        albumView.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function mostrarPlaylistFavoritos() {
        renderizarPlaylistFavoritos();
        if (favoritePlaylistToggle) favoritePlaylistToggle.classList.add('is-active');
        if (showAllPlaylistsBtn) showAllPlaylistsBtn.classList.remove('is-active');
    }

    function cerrarAlbum() {
        if (!albumView || !albumsSection) return;
        favoritePageActive = false;
        albumView.hidden = true;
        albumView.classList.remove('favorite-playlist-open');
        albumsSection.hidden = false;
        if (mainContent) mainContent.classList.remove('album-open');
        document.getElementById('album-play-btn').disabled = false;
        document.getElementById('album-shuffle-btn').disabled = false;
        if (favoritePlaylistToggle) favoritePlaylistToggle.classList.remove('is-active');
        if (showAllPlaylistsBtn) showAllPlaylistsBtn.classList.add('is-active');
    }

    function obtenerIndiceAleatorio() {
        if (cancionesDisponibles.length < 2) return 0;

        let indiceAleatorio;
        do {
            indiceAleatorio = Math.floor(Math.random() * cancionesDisponibles.length);
        } while (indiceAleatorio === currentTrackIndex);
        return indiceAleatorio;
    }

    function reproducirCancionAleatoria() {
        if (!cancionesDisponibles.length) {
            if (exploreBtn) exploreBtn.textContent = 'AÑADE UNA CANCIÓN';
            return;
        }

        cargarCancion(obtenerIndiceAleatorio());
    }

    if (exploreBtn) {
        exploreBtn.addEventListener('click', reproducirCancionAleatoria);
    }

    // 1. REPRODUCIR / PAUSAR (Botón Footer)
    
    const playBtn = document.getElementById('play-btn') || document.querySelector('.player-controls .play-btn');
    const playIcon = document.getElementById('play-icon');

    function actualizarIconoPlay(estaSonando) {
        if (playIcon) {
            if (estaSonando) {
                // Icono Pausa (SVG)
                playIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>`;
                if (playBtn) playBtn.setAttribute('aria-label', 'Pausar');
            } else {
                // Icono Play (SVG)
                playIcon.innerHTML = `<path d="M8 5v14l11-7z"/>`;
                if (playBtn) playBtn.setAttribute('aria-label', 'Reproducir');
            }
        }
    }

    if (playBtn) {
        playBtn.addEventListener('click', () => {
            if (!audioPlayer.src) {
                reproducirCancionAleatoria();
                return;
            }

            if (audioPlayer.paused) {
                audioPlayer.play();
            } else {
                audioPlayer.pause();
            }
        });
    }

    // Escuchar eventos reales del reproductor
    audioPlayer.addEventListener('play', () => {
        actualizarIconoPlay(true);
        if (nowPlayingPanel) nowPlayingPanel.classList.add('is-visible');
        if (nowPlayingLabel) nowPlayingLabel.textContent = 'REPRODUCIENDO AHORA';
    });
    audioPlayer.addEventListener('pause', () => {
        actualizarIconoPlay(false);
        if (nowPlayingLabel) nowPlayingLabel.textContent = 'ÚLTIMA CANCIÓN';
    });

    const previousBtn = document.getElementById('previous-btn');
    const nextBtn = document.getElementById('next-btn');
    const shuffleBtn = document.getElementById('shuffle-btn');
    const repeatBtn = document.getElementById('repeat-btn');

    function cambiarCancion(direccion) {
        if (!cancionesDisponibles.length) return;
        if (shuffleEnabled || currentTrackIndex < 0) {
            cargarCancion(obtenerIndiceAleatorio());
            return;
        }

        const siguienteIndice = (currentTrackIndex + direccion + cancionesDisponibles.length) % cancionesDisponibles.length;
        cargarCancion(siguienteIndice);
    }

    if (previousBtn) previousBtn.addEventListener('click', () => cambiarCancion(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => cambiarCancion(1));
    if (shuffleBtn) {
        shuffleBtn.addEventListener('click', () => {
            shuffleEnabled = !shuffleEnabled;
            shuffleBtn.classList.toggle('active', shuffleEnabled);
            shuffleBtn.setAttribute('aria-label', shuffleEnabled ? 'Aleatorio activado' : 'Aleatorio');
        });
    }
    if (repeatBtn) {
        repeatBtn.addEventListener('click', () => {
            repeatEnabled = !repeatEnabled;
            repeatBtn.classList.toggle('active', repeatEnabled);
            repeatBtn.setAttribute('aria-label', repeatEnabled ? 'Repetir activado' : 'Repetir');
        });
    }
    audioPlayer.addEventListener('ended', () => {
        if (repeatEnabled && currentTrackIndex >= 0) {
            cargarCancion(currentTrackIndex);
        } else {
            cambiarCancion(1);
        }
    });

   
    // 2. HACER CLIC EN LAS TARJETAS (Cargar canciones de la carpeta)
    
    document.querySelectorAll('.album-card').forEach(card => {
        card.addEventListener('click', () => mostrarAlbum(Number(card.dataset.albumIndex)));
    });

    const albumBackBtn = document.getElementById('album-back-btn');
    if (albumBackBtn) albumBackBtn.addEventListener('click', cerrarAlbum);

    const albumPlayBtn = document.getElementById('album-play-btn');
    if (albumPlayBtn) albumPlayBtn.addEventListener('click', () => {
        if (albumActual && albumActual.canciones.length) cargarCancion(albumActual.canciones[0]);
    });

    const albumShuffleBtn = document.getElementById('album-shuffle-btn');
    if (albumShuffleBtn) albumShuffleBtn.addEventListener('click', () => {
        if (!albumActual || !albumActual.canciones.length) return;
        const indiceAleatorio = albumActual.canciones[Math.floor(Math.random() * albumActual.canciones.length)];
        cargarCancion(indiceAleatorio);
    });

    if (albumTrackList) {
        albumTrackList.addEventListener('click', event => {
            const favoriteButton = event.target.closest('.favorite-toggle-btn');
            if (favoriteButton) {
                event.stopPropagation();
                alternarFavorito(Number(favoriteButton.dataset.trackIndex));
                return;
            }
            const trackRow = event.target.closest('.album-track-row');
            if (trackRow) cargarCancion(Number(trackRow.dataset.trackIndex));
        });
    }

    const cardButtons = document.querySelectorAll('.music-card:not(.album-card), .recommendations-grid .card-play-btn');

    cardButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = button.closest('.music-card') || button;
            const trackIndex = card.dataset.trackIndex;

            if (trackIndex !== undefined) {
                cargarCancion(Number(trackIndex));
                return;
            }

            const audioSrc = card.getAttribute('data-audio');
            const title = card.getAttribute('data-title');
            const artist = card.getAttribute('data-artist');
            const cover = card.getAttribute('data-cover');

            if (audioSrc) {
                audioPlayer.src = audioSrc;
                audioPlayer.play();

                // Cambiar info del Footer
                if (trackTitle && title) trackTitle.textContent = title;
                if (trackArtist && artist) trackArtist.textContent = artist;
                if (trackCover && cover) trackCover.src = cover;
                actualizarPanelAhoraSuena({ titulo: title, artista: artist, portada: cover });
            }
        });
    });

   
    // 3. BARRA DE PROGRESO INTERACTIVA Y TIEMPO REAL
    
    const progressWrapper = document.getElementById('progress-bar-wrapper');
    const progressFill = document.getElementById('progress-bar-fill');
    const currentTimeDisplay = document.getElementById('current-time');
    const durationDisplay = document.getElementById('duration');

    function formatearTiempo(segundos) {
        if (!Number.isFinite(segundos)) return '0:00';
        const minutos = Math.floor(segundos / 60);
        const segundosRestantes = Math.floor(segundos % 60).toString().padStart(2, '0');
        return `${minutos}:${segundosRestantes}`;
    }

    audioPlayer.addEventListener('loadedmetadata', () => {
        if (durationDisplay) durationDisplay.textContent = formatearTiempo(audioPlayer.duration);
    });

    // Avanzar barra mientras suena la música
    audioPlayer.addEventListener('timeupdate', () => {
        if (audioPlayer.duration && progressFill) {
            const percentage = (audioPlayer.currentTime / audioPlayer.duration) * 100;
            progressFill.style.width = `${percentage}%`;
        }
        if (currentTimeDisplay) currentTimeDisplay.textContent = formatearTiempo(audioPlayer.currentTime);
    });

    // Clic en la barra para saltar a un segundo específico
    if (progressWrapper && progressFill) {
        progressWrapper.addEventListener('click', (e) => {
            const rect = progressWrapper.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percentage = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
            
            progressFill.style.width = `${percentage}%`;

            if (audioPlayer.duration) {
                audioPlayer.currentTime = (percentage / 100) * audioPlayer.duration;
            }
        });
    }

   
    // 4. CONTROL DE VOLUMEN REAL
    
    const volumeWrapper = document.getElementById('volume-slider-wrapper');
    const volumeFill = document.getElementById('volume-slider-fill');
    const volumeBtn = document.getElementById('volume-btn');
    const volumeIcon = document.getElementById('volume-icon');
    let previousVolume = 0.7; // 70% por defecto

    function actualizarIconoVolumen(vol) {
        if (!volumeIcon) return;
        if (vol === 0) {
            volumeIcon.innerHTML = `<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>`;
        } else {
            volumeIcon.innerHTML = `<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>`;
        }
    }

    if (volumeWrapper && volumeFill) {
        volumeWrapper.addEventListener('click', (e) => {
            const rect = volumeWrapper.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percentage = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
            
            volumeFill.style.width = `${percentage}%`;
            audioPlayer.volume = percentage / 100; // Cambia el sonido real
            previousVolume = percentage / 100;
            
            actualizarIconoVolumen(audioPlayer.volume);
        });
    }

    if (volumeBtn && volumeFill) {
        volumeBtn.addEventListener('click', () => {
            if (audioPlayer.volume > 0) {
                previousVolume = audioPlayer.volume;
                audioPlayer.volume = 0;
                volumeFill.style.width = '0%';
                actualizarIconoVolumen(0);
            } else {
                audioPlayer.volume = previousVolume || 0.7;
                volumeFill.style.width = `${audioPlayer.volume * 100}%`;
                actualizarIconoVolumen(audioPlayer.volume);
            }
        });
    }

    
    // 5. BOTONES EXTRAS (Me Gusta, Aleatorio, Repetir)
    
    [favoriteCurrentBtn, nowPlayingFavoriteBtn].forEach(button => {
        if (button) button.addEventListener('click', () => alternarFavorito(currentTrackIndex));
    });

});