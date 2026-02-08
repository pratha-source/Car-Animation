var audio = document.createElement('audio');
audio.setAttribute('src', 'sound.mp3');
audio.loop = true;

window.addEventListener('click', () => {
    audio.play();
}, { once: true }); // 'once: true' ensures it only triggers on the first click
