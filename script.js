(function initHearts() {
    const container = document.getElementById('heartsContainer');
    if (!container) return;

    const HEART_SYMBOLS = ['💜', '💕', '💖', '💗', '✨', '💞'];
    const MAX_HEARTS = 18;

    for (let i = 0; i < MAX_HEARTS; i++) {
        const heart = document.createElement('span');
        heart.className = 'heart';
        heart.textContent = HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (14 + Math.random() * 26) + 'px';
        heart.style.animationDuration = (7 + Math.random() * 9) + 's';
        heart.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(heart);
    }
})();
(function initNav() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        links.classList.toggle('open');
    });

    // Close menu when a link is clicked
    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            links.classList.remove('open');
        });
    });
})();
(function initLightbox() {
    const polaroids = document.querySelectorAll('.polaroid-img');
    if (!polaroids.length) return;

    // Create lightbox once
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.innerHTML = '<button class="lightbox-close" aria-label="Close">✕</button>' +
                        '<div class="lightbox-image"></div>';
    document.body.appendChild(overlay);

    const lightboxImage = overlay.querySelector('.lightbox-image');
    const closeBtn = overlay.querySelector('.lightbox-close');

    function openLightbox(img) {
        if (img.classList.contains('placeholder')) return; // ignore placeholders
        lightboxImage.style.backgroundImage = img.style.backgroundImage;
        overlay.classList.add('visible');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        overlay.classList.remove('visible');
        document.body.style.overflow = '';
    }

    polaroids.forEach(img => {
        img.addEventListener('click', () => openLightbox(img));
    });

    closeBtn.addEventListener('click', closeLightbox);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });
})();

(function initMessage() {
    const revealBtn = document.getElementById('revealBtn');
    const letterText = document.getElementById('letterText');
    const typewriterEl = document.getElementById('typewriter');
    if (!revealBtn || !letterText || !typewriterEl) return;
    const LETTER = `My dearest love,

From the moment you came into my life, everything changed. You are the reason my days feel brighter, my laughter comes easier, and my heart feels fuller than I ever thought possible.

Every little moment with you, the problems that we endure, the silly jokes, the late-night talks, the way you smile is a treasure I hold close. You make ordinary days feel like magic, and I'm endlessly grateful that I get to call you mine.

Thank you for being my wife, my biggest supporter, and my favorite person in the whole world. Whatever life brings, I'll be right by your side.

Happy GF Day, my love. Here's to us, to today, and to all the beautiful tomorrows ahead.

Forever yours, with all my heart  - Clarence Baris 💜`;

    revealBtn.addEventListener('click', () => {
        revealBtn.style.display = 'none';
        letterText.classList.add('visible');

        let index = 0;
        const lines = LETTER.split('\n');

        function typeNextLine() {
            if (index >= lines.length) return;
            const line = lines[index];

            if (line === '') {
                typewriterEl.appendChild(document.createElement('br'));
                index++;
                requestAnimationFrame(typeNextLine);
                return;
            }

            const p = document.createElement('p');
            let charIndex = 0;

            function typeChars() {
                if (charIndex < line.length) {
                    p.textContent += line[charIndex];
                    charIndex++;
                    setTimeout(typeChars, 18);
                } else {
                    typewriterEl.appendChild(p);
                    index++;
                    // Slight pause between lines
                    setTimeout(typeNextLine, 220);
                }
            }

            typeChars();
        }

        typeNextLine();
    });
})();

(function initMusicPlayer() {
    const audio = document.getElementById('audio');
    const playBtn = document.getElementById('playBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progress = document.getElementById('progress');
    const volume = document.getElementById('volume');
    const currentTimeEl = document.getElementById('currentTime');
    const totalTimeEl = document.getElementById('totalTime');
    const songTitle = document.getElementById('songTitle');
    const artistEl = document.getElementById('artist');
    const albumArt = document.getElementById('albumArt');
    const playlistEl = document.getElementById('playlist');
    const uploadInput = document.getElementById('uploadInput');
    if (!audio || !playBtn) return;
    const DEFAULT_PLAYLIST = [
        {
            title: 'Libu-Libong Buwan (Uuwian)',
            artist: 'Kyle Raphael',
            src: 'music/libu.mp3',
            emoji: '💜'
        },
        {
            title: 'Hindi Ako Mawawala',
            artist: 'El Manu',
            src: 'music/hindi.mp3',
            emoji: '🎶'
        },
        {
            title: 'Panata',
            artist: 'Tothapi',
            src: 'music/panata.mp3',
            emoji: '💖'
        },
        {
            title: 'Tanging Ikaw',
            artist: 'Sugarcane',
            src: 'music/tanging.mp3',
            emoji: '✨'
        },
        {
            title: 'Walang Kapalit',
            artist: 'Arthur Miguel (Cover)',
            src: 'music/wala.mp3',
            emoji: '💞'
        }
    ];

    let playlist = [...DEFAULT_PLAYLIST];
    let currentIndex = 0;
    let isPlaying = false;
    function renderPlaylist() {
        playlistEl.innerHTML = '';
        playlist.forEach((song, i) => {
            const li = document.createElement('li');
            li.className = 'playlist-item' + (i === currentIndex ? ' active' : '');
            li.innerHTML = `
                <span class="playlist-num">${i + 1}</span>
                <div class="playlist-info">
                    <div class="playlist-title">${escapeHtml(song.title)}</div>
                    <div class="playlist-artist">${escapeHtml(song.artist)}</div>
                </div>
                <span class="playlist-play">${i === currentIndex && isPlaying ? '⏸' : '▶'}</span>
            `;
            li.addEventListener('click', () => {
                currentIndex = i;
                loadSong();
                audio.play();
            });
            playlistEl.appendChild(li);
        });
    }

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
    function loadSong() {
        const song = playlist[currentIndex];
        audio.src = song.src;
        songTitle.textContent = song.title;
        artistEl.textContent = song.artist;
        albumArt.textContent = song.emoji || '🎵';
        albumArt.classList.remove('spinning');
        renderPlaylist();
    }
    function togglePlay() {
        if (!audio.src) loadSong();
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
    }

    function updatePlayBtn() {
        playBtn.textContent = isPlaying ? '⏸' : '▶';
        if (isPlaying) {
            albumArt.classList.add('spinning');
        } else {
            albumArt.classList.remove('spinning');
        }
        renderPlaylist();
    }
    function nextSong() {
        currentIndex = (currentIndex + 1) % playlist.length;
        loadSong();
        audio.play();
    }

    function prevSong() {
        currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
        loadSong();
        audio.play();
    }
    function formatTime(sec) {
        if (isNaN(sec)) return '0:00';
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return m + ':' + (s < 10 ? '0' : '') + s;
    }
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', () => {
        if (audio.currentTime > 3) {
            audio.currentTime = 0;
        } else {
            prevSong();
        }
    });
    nextBtn.addEventListener('click', nextSong);

    audio.addEventListener('play', () => { isPlaying = true; updatePlayBtn(); });
    audio.addEventListener('pause', () => { isPlaying = false; updatePlayBtn(); });
    audio.addEventListener('ended', nextSong);

    audio.addEventListener('loadedmetadata', () => {
        totalTimeEl.textContent = formatTime(audio.duration);
        progress.max = audio.duration || 100;
    });

    audio.addEventListener('timeupdate', () => {
        currentTimeEl.textContent = formatTime(audio.currentTime);
        if (audio.duration) {
            progress.value = audio.currentTime;
        }
    });

    progress.addEventListener('input', () => {
        if (audio.duration) {
            audio.currentTime = progress.value;
        }
    });

    volume.addEventListener('input', () => {
        audio.volume = volume.value;
    });
    if (uploadInput) {
        uploadInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            if (!files.length) return;

            const uploaded = files.map((file, i) => ({
                title: file.name.replace(/\.[^.]+$/, ''),
                artist: 'From her device 🎧',
                src: URL.createObjectURL(file),
                emoji: ['💜', '🎶', '💖', '✨', '💞'][i % 5]
            }));

            playlist = uploaded;
            currentIndex = 0;
            loadSong();
            audio.play();
            uploadInput.value = '';
        });
    }
    loadSong();
    audio.volume = volume.value || 0.8;
    progress.value = 0;
})();

