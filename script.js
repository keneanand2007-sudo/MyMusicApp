const audio = document.getElementById('audio-player');
const lyricsDisplay = document.getElementById('lyrics-text');
const seekbar = document.getElementById('seekbar');
const progressFill = document.getElementById('fill');
const currentTimeText = document.getElementById('current-time');
const durationTimeText = document.getElementById('duration-time');
const playBtn = document.getElementById('play-btn');

let currentTrackIndex = 0;

const playlist = [
    {
        title: "Tu Hai Kahan",
        artist: "AUR",
        file: "song1.mp3",
        lyrics: [
            ["Ke jab main had se aage badh gaya tha aashiqi mein", 11.84],
            ["Yaani zindagi ko le raha mazaaq hi mein", 14.24],
            ["Phir mazaaq hi mein mil gaya sab khaak hi mein", 17.10],
            ["Chhu kar aaya manzilein to tanha tha main waapsi mein", 20.17],
            ["Tu hai kahaan?", 114.44],
            ["Khvaabon ke is shahar mein mera dil tujhe dhoondta...", 116.88]
        ]
    },
    {
        title: "Tum Hi Ho",
        artist: "Arijit Singh",
        file: "song2.mp3",
        lyrics: [
            ["Hum tere bin ab reh nahi sakte", 3.00],
            ["Tere bina kya wajood mera", 9.00],
            ["Tujhse juda agar ho jayenge", 15.00],
            ["Toh khud se hi ho jayenge juda", 21.00],
            ["Kyunki tum hi ho, ab tum hi ho", 27.00],
            ["Zindagi ab tum hi ho", 34.00],
            ["Chain bhi, mera dard bhi", 39.00],
            ["Meri aashiqui ab tum hi ho", 45.00]
        ]
    }
];

// Initialize Playlist
const container = document.getElementById('playlist-container');
playlist.forEach((song, index) => {
    const card = document.createElement('div');
    card.className = 'song-card';
    card.onclick = () => startPlayer(index);
    card.innerHTML = `<h3>${song.title}</h3><p>${song.artist}</p>`;
    container.appendChild(card);
});

function startPlayer(index) {
    currentTrackIndex = index;
    const track = playlist[index];
    
    document.getElementById('main-menu').classList.remove('active');
    document.getElementById('player-screen').classList.add('active');
    
    document.getElementById('display-title').innerText = track.title;
    document.getElementById('display-artist').innerText = track.artist;
    
    audio.src = track.file;
    audio.load();
    audio.play().catch(e => console.log("Play blocked or file missing"));
    playBtn.innerText = "⏸";
    
    if(!window.petalsStarted) {
        spawnPetals();
        window.petalsStarted = true;
    }
}

audio.ontimeupdate = () => {
    const time = audio.currentTime;
    const duration = audio.duration;
    
    if (duration) {
        seekbar.value = time;
        seekbar.max = duration;
        progressFill.style.width = (time / duration) * 100 + "%";
        durationTimeText.innerText = formatTime(duration);
    }
    currentTimeText.innerText = formatTime(time);

    // Precise Lyrics Sync
    const track = playlist[currentTrackIndex];
    let activeLine = "";
    
    for (let i = 0; i < track.lyrics.length; i++) {
        if (time >= track.lyrics[i][1]) {
            activeLine = track.lyrics[i][0];
        }
    }

    if (activeLine && lyricsDisplay.innerText !== activeLine) {
        lyricsDisplay.innerText = activeLine;
        lyricsDisplay.classList.remove('active-lyric');
        void lyricsDisplay.offsetWidth; // Force Reflow
        lyricsDisplay.classList.add('active-lyric');
    }
};

function togglePlayback() {
    if (audio.paused) { audio.play(); playBtn.innerText = "⏸"; }
    else { audio.pause(); playBtn.innerText = "▶"; }
}

function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    startPlayer(currentTrackIndex);
}

function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    startPlayer(currentTrackIndex);
}

seekbar.oninput = () => { audio.currentTime = seekbar.value; };

function formatTime(s) {
    if(isNaN(s)) return "0:00";
    let m = Math.floor(s / 60), sec = Math.floor(s % 60);
    return `${m}:${sec < 10 ? '0' + sec : sec}`;
}

function spawnPetals() {
    setInterval(() => {
        if (!audio.paused) {
            const p = document.createElement('div');
            p.className = 'petal';
            p.style.left = Math.random() * 100 + "vw";
            p.style.width = p.style.height = (Math.random() * 6 + 4) + "px";
            p.style.animationDuration = (Math.random() * 5 + 3) + "s";
            document.getElementById('petal-rain').appendChild(p);
            setTimeout(() => p.remove(), 8000);
        }
    }, 700);
}

function exitPlayer() {
    audio.pause();
    location.reload(); 
}