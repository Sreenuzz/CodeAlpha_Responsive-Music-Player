class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('audioPlayer');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.progressBar = document.getElementById('progressBar');
        this.progressContainer = document.getElementById('progressContainer');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.volumeIcon = document.getElementById('volumeIcon');
        this.songTitle = document.getElementById('songTitle');
        this.artistName = document.getElementById('artistName');
        this.currentTime = document.getElementById('currentTime');
        this.totalTime = document.getElementById('totalTime');
        this.playlistContainer = document.getElementById('playlistContainer');
        this.autoplayToggle = document.getElementById('autoplayToggle');
        this.albumArt = document.getElementById('albumArt');

        this.tracks = [
            {
                title: "Midnight Dreams",
                artist: "Chill Wave",
                duration: 183,
                albumArt: "🌙",
                src: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
            },
            {
                title: "Summer Vibes",
                artist: "Tropical Beats",
                duration: 215,
                albumArt: "🏖️",
                src: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
            },
            {
                title: "Urban Jungle",
                artist: "City Sounds",
                duration: 198,
                albumArt: "🏙️",
                src: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
            },
            {
                title: "Mountain Echo",
                artist: "Nature Sounds",
                duration: 231,
                albumArt: "⛰️",
                src: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
            }
        ];

        this.currentTrackIndex = 0;
        this.isPlaying = false;
        this.autoplay = false;

        this.init();
    }

    init() {
        this.createPlaylist();
        this.loadTrack(this.currentTrackIndex);
        this.setVolume(70);
        this.bindEvents();
    }

    createPlaylist() {
        this.playlistContainer.innerHTML = '<h3>Playlist</h3>';
        this.tracks.forEach((track, index) => {
            const item = document.createElement('div');
            item.className = 'playlist-item';
            item.innerHTML = `
                <span>${track.title} - ${track.artist}</span>
                <span>${this.formatTime(track.duration)}</span>
            `;
            item.addEventListener('click', () => {
                this.loadTrack(index);
                this.play();
            });
            this.playlistContainer.appendChild(item);
        });
    }

    loadTrack(index) {
        if (index < 0 || index >= this.tracks.length) return;

        this.currentTrackIndex = index;
        const track = this.tracks[index];

        this.audio.src = track.src;
        this.songTitle.textContent = track.title;
        this.artistName.textContent = track.artist;
        this.albumArt.innerHTML = `<span>${track.albumArt}</span>`;
        this.totalTime.textContent = this.formatTime(track.duration);

        // Update active state in playlist
        document.querySelectorAll('.playlist-item').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });
    }

    play() {
        this.audio.play()
            .then(() => {
                this.isPlaying = true;
                this.playPauseBtn.textContent = '⏸';
                this.playPauseBtn.setAttribute('title', 'Pause');
            })
            .catch(error => {
                console.error('Playback failed:', error);
            });
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.playPauseBtn.textContent = '▶';
        this.playPauseBtn.setAttribute('title', 'Play');
    }

    togglePlayPause() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    prevTrack() {
        let newIndex = this.currentTrackIndex - 1;
        if (newIndex < 0) newIndex = this.tracks.length - 1;
        this.loadTrack(newIndex);
        if (this.isPlaying) this.play();
    }

    nextTrack() {
        let newIndex = this.currentTrackIndex + 1;
        if (newIndex >= this.tracks.length) newIndex = 0;
        this.loadTrack(newIndex);
        if (this.isPlaying) this.play();
    }

    setProgress(e) {
        const width = this.progressContainer.clientWidth;
        const clickX = e.offsetX;
        const duration = this.audio.duration;
        this.audio.currentTime = (clickX / width) * duration;
    }

    updateProgress() {
        const { currentTime, duration } = this.audio;
        const progressPercent = (currentTime / duration) * 100;
        this.progressBar.style.width = `${progressPercent}%`;
        this.currentTime.textContent = this.formatTime(currentTime);
    }

    setVolume(volume) {
        this.audio.volume = volume / 100;
        this.updateVolumeIcon(volume);
    }

    updateVolumeIcon(volume) {
        if (volume <= 0) {
            this.volumeIcon.textContent = '🔇';
        } else if (volume < 50) {
            this.volumeIcon.textContent = '🔉';
        } else {
            this.volumeIcon.textContent = '🔊';
        }
    }

    toggleAutoplay() {
        this.autoplay = !this.autoplay;
        this.autoplayToggle.classList.toggle('active');
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    bindEvents() {
        // Play/Pause button
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());

        // Previous/Next buttons
        this.prevBtn.addEventListener('click', () => this.prevTrack());
        this.nextBtn.addEventListener('click', () => this.nextTrack());

        // Progress bar
        this.progressContainer.addEventListener('click', (e) => this.setProgress(e));

        // Volume slider
        this.volumeSlider.addEventListener('input', (e) => {
            this.setVolume(e.target.value);
        });

        // Autoplay toggle
        this.autoplayToggle.addEventListener('click', () => this.toggleAutoplay());

        // Audio events
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('ended', () => {
            if (this.autoplay) {
                this.nextTrack();
            } else {
                this.pause();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.togglePlayPause();
            }
        });
    }
}

// Initialize player when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const player = new MusicPlayer();
});