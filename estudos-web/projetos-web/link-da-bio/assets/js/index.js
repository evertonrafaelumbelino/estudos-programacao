let tiktok = document.getElementById('tiktok');
let imgTiktok = document.getElementById('imgTiktok');
let threads = document.getElementById('threads');
let imgThreads = document.getElementById('imgThreads');

tiktok.addEventListener('mouseenter', () => {
    imgTiktok.src = 'assets/imgs/tiktok-icon.png';
});

tiktok.addEventListener('mouseleave', () => {
    imgTiktok.src = 'assets/imgs/tiktok-white.png';
});

threads.addEventListener('mouseenter', () => {
    imgThreads.src = 'assets/imgs/threads-black.png';
});

threads.addEventListener('mouseleave', () => {
    imgThreads.src = 'assets/imgs/threads-white.svg';
});