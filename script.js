
// =====================================
// 1. SELECT HTML ELEMENTS
// =====================================

const audio = document.getElementById("audio");

const cover = document.getElementById("cover");

const songTitle = document.getElementById("song-title");

const artistName = document.getElementById("artist-name");

const playBtn = document.getElementById("play-btn");

const prevBtn = document.getElementById("prev-btn");

const nextBtn = document.getElementById("next-btn");

const progress = document.getElementById("progress");

const currentTime = document.getElementById("current-time");

const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const volumeValue = document.getElementById("volume-value");

const muteBtn = document.getElementById("mute-btn");

const autoplay = document.getElementById("autoplay");

const playlist = document.getElementById("playlist");

const trackCount = document.getElementById("track-count");


// =====================================
// 2. SONG DATA
// =====================================

const songs = [

    {
        title: "Dreamscape",
        artist: "Alex Productions",
        src: "assets/audio/track1.mp3",
        cover: "assets/images/cover1.jpg"
    },

    {
        title: "Summer Vibes",
        artist: "Audio Library",
        src: "assets/audio/track2.mp3",
        cover: "assets/images/cover2.jpg"
    },

    {
        title: "Peaceful Moments",
        artist: "Nature Sounds",
        src: "assets/audio/track3.mp3",
        cover: "assets/images/cover3.jpg"
    }

];


// =====================================
// 3. PLAYER VARIABLES
// =====================================

let currentSongIndex = 0;

let isPlaying = false;

let previousVolume = 0.7;


// =====================================
// 4. FORMAT TIME
// =====================================

function formatTime(time) {

    if (!Number.isFinite(time)) {
        return "0:00";
    }

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;

}


// =====================================
// 5. LOAD SONG
// =====================================

function loadSong(index) {

    currentSongIndex = index;

    const song = songs[currentSongIndex];

    audio.pause();

    isPlaying = false;

    audio.src = song.src;

    cover.src = song.cover;

    cover.alt = `${song.title} album artwork`;

    songTitle.textContent = song.title;

    artistName.textContent = song.artist;

    currentTime.textContent = "0:00";

    duration.textContent = "0:00";

    progress.value = 0;

    playBtn.textContent = "▶";

    playBtn.setAttribute("aria-label", "Play music");

    renderPlaylist();

    audio.load();

}


// =====================================
// 6. PLAY MUSIC
// =====================================

async function playSong() {

    try {

        await audio.play();

        isPlaying = true;

        playBtn.textContent = "❚❚";

        playBtn.setAttribute("aria-label", "Pause music");

    } catch (error) {

        console.error("Unable to play audio:", error);

        isPlaying = false;

        playBtn.textContent = "▶";

        alert("Unable to play this song. Please check your audio file.");

    }

}


// =====================================
// 7. PAUSE MUSIC
// =====================================

function pauseSong() {

    audio.pause();

    isPlaying = false;

    playBtn.textContent = "▶";

    playBtn.setAttribute("aria-label", "Play music");

}


// =====================================
// 8. PLAY / PAUSE BUTTON
// =====================================

playBtn.addEventListener("click", () => {

    if (audio.paused) {

        playSong();

    } else {

        pauseSong();

    }

});


// =====================================
// 9. NEXT SONG
// =====================================

function nextSong() {

    const nextIndex =
        (currentSongIndex + 1) % songs.length;

    loadSong(nextIndex);

    playSong();

}


// =====================================
// 10. PREVIOUS SONG
// =====================================

function previousSong() {

    const previousIndex =
        (currentSongIndex - 1 + songs.length) % songs.length;

    loadSong(previousIndex);

    playSong();

}


nextBtn.addEventListener("click", nextSong);

prevBtn.addEventListener("click", previousSong);


// =====================================
// 11. UPDATE PROGRESS BAR
// =====================================

audio.addEventListener("timeupdate", () => {

    if (!Number.isFinite(audio.duration)) {
        return;
    }

    const progressPercent =
        (audio.currentTime / audio.duration) * 100;

    progress.value = progressPercent;

    currentTime.textContent =
        formatTime(audio.currentTime);

});


// =====================================
// 12. LOAD SONG DURATION
// =====================================

audio.addEventListener("loadedmetadata", () => {

    duration.textContent =
        formatTime(audio.duration);

    currentTime.textContent = "0:00";

});


// =====================================
// 13. SEEK SONG
// =====================================

progress.addEventListener("input", () => {

    if (Number.isFinite(audio.duration)) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

});


// =====================================
// 14. VOLUME CONTROL
// =====================================

audio.volume = Number(volume.value);

volume.addEventListener("input", () => {

    audio.volume = Number(volume.value);

    if (audio.volume > 0) {
        previousVolume = audio.volume;
    }

    updateVolumeDisplay();

});


// =====================================
// 15. UPDATE VOLUME DISPLAY
// =====================================

function updateVolumeDisplay() {

    const volumePercent =
        Math.round(audio.volume * 100);

    volumeValue.textContent =
        `${volumePercent}%`;

    volume.value = audio.volume;

    if (audio.volume === 0) {

        muteBtn.textContent = "🔇";

    } else if (audio.volume < 0.5) {

        muteBtn.textContent = "🔉";

    } else {

        muteBtn.textContent = "🔊";

    }

}


// =====================================
// 16. MUTE / UNMUTE
// =====================================

muteBtn.addEventListener("click", () => {

    if (audio.volume > 0) {

        previousVolume = audio.volume;

        audio.volume = 0;

    } else {

        audio.volume = previousVolume || 0.7;

    }

    updateVolumeDisplay();

});


// =====================================
// 17. AUTOPLAY NEXT SONG
// =====================================

audio.addEventListener("ended", () => {

    if (autoplay.checked) {

        nextSong();

    } else {

        pauseSong();

        audio.currentTime = 0;

        progress.value = 0;

        currentTime.textContent = "0:00";

    }

});


// =====================================
// 18. RENDER PLAYLIST
// =====================================

function renderPlaylist() {

    playlist.innerHTML = "";

    trackCount.textContent =
        `${songs.length} Songs`;

    songs.forEach((song, index) => {

        const item = document.createElement("button");

        item.type = "button";

        item.className = "playlist-item";

        if (index === currentSongIndex) {

            item.classList.add("active");

        }

        item.innerHTML = `
            <img src="${song.cover}" alt="" loading="lazy">

            <div class="track-details">

                <h4></h4>

                <p></p>

            </div>

            <span class="track-number">
                ${String(index + 1).padStart(2, "0")}
            </span>
        `;

        // Insert song text safely

        item.querySelector("h4").textContent = song.title;

        item.querySelector("p").textContent = song.artist;

        item.addEventListener("click", () => {

            loadSong(index);

            playSong();

        });

        playlist.appendChild(item);

    });

}


// =====================================
// 19. AUDIO ERROR HANDLING
// =====================================

audio.addEventListener("error", () => {

    if (audio.error) {

        console.error(
            "Audio loading error:",
            audio.error.message
        );

    }

});


// =====================================
// 20. INITIALIZE PLAYER
// =====================================

loadSong(0);

updateVolumeDisplay();
