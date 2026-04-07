let player;
const startBtn = document.getElementById('startBtn');
const landing = document.getElementById('landing');
const content = document.getElementById('content');
const bgMusic = document.getElementById('bgMusic');
const typingText = document.getElementById('typing-text');
const heartsContainer = document.getElementById('hearts-container');

// The long message from the user
const message = `sejak pertama kali kamu hadir dalam hidupku, banyak hal yang berubah tanpa aku sadari. kamu datang tanpa diminta, tapi justru membawa cahaya yang bahkan tidak pernah aku tahu sedang aku butuhkan.

dari caramu memperlakukanku, aku belajar bagaimana rasanya dihargai, dijaga, dan dirayakan sebagai seseorang yang pantas dicintai. tidak berlebihan jika aku bilang bahwa kehadiranmu adalah salah satu hal terbaik yang pernah diberikan hidup kepadaku, aku selalu merasa cukup bahkan lebih dari cukup ketika kamu ada.

caramu memahami aku tanpa aku perlu menjelaskan apa-apa, caramu mendengarkan tanpa menghakimi, dan caramu menenangkanku tanpa banyak kata… semua itu membuatku sadar bahwa rasa sayang tidak selalu harus bersuara keras, terkadang ia hadir lewat perhatian-perhatian kecil yang kamu tunjukkan setiap hari.

dia cantik dan baik, dia perempuan baik. kamu bukan hanya cantik dari luar, tapi juga dari hati, dan itu yang membuatmu begitu istimewa. kebaikanmu, kesabaranmu, dan ketulusanmu membuatku merasa sangat beruntung.

kamu adalah orang yang membuatku mengerti arti diperhatikan dan dicintai dengan cara yang lembut tetapi sangat bermakna. kadang aku bertanya pada diriku sendiri, apa yang membuatmu begitu istimewa? dan jawabannya selalu sama: karena kamu adalah seseorang yang mampu membuatku pulih, bertumbuh, dan percaya bahwa aku pantas untuk dicintai.

kamu adalah definisi dari kenyamanan yang selama ini aku cari-cari. kamu bukan hanya seseorang yang aku inginkan, tapi juga seseorang yang aku butuhkan – teman cerita, tempat kembali, dan rumah bagi hatiku yang sering merasa lelah.

terima kasih, terima kasih sudah menjadi tujuan ketika aku hampir tersesat oleh pikiranku sendiri. terima kasih sudah menjadi cahaya saat hariku terasa gelap. terima kasih sudah menetap, bahkan ketika aku sendiri ragu pada diriku. jika suatu hari nanti aku diberi kesempatan untuk hidup sekali lagi, aku tetap berharap bisa menemukanmu lagi ❤️`;

// Function to create typing effect
function typeWriter(text, i, fnCallback) {
    if (i < text.length) {
        typingText.innerHTML = text.substring(0, i + 1) + '<span aria-hidden="true" class="cursor">|</span>';

        // Removed forced scroll to allow manual scrolling

        setTimeout(function () {
            typeWriter(text, i + 1, fnCallback)
        }, 50);
    } else if (typeof fnCallback == 'function') {
        typingText.innerHTML = text; // Done, remove cursor
        setTimeout(fnCallback, 700);
    }
}

// Function to generate floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.setProperty('--duration', (Math.random() * 3 + 3) + 's');
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heart.style.opacity = Math.random();

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Event listener for the start button
startBtn.addEventListener('click', () => {
    // Play local music
    if (bgMusic) {
        bgMusic.play().catch(e => console.error("Error playing music:", e));
    }

    // Animate landing away
    landing.classList.add('hidden');
    content.classList.remove('hidden');

    // Small delay before starting everything
    setTimeout(() => {
        // Start typing effect
        typeWriter(message, 0, () => {
            console.log("Message finished typing!");
        });

        // Start heart rain
        setInterval(createHeart, 300);
    }, 1000);
});

// Cursor animation style
const style = document.createElement('style');
style.innerHTML = `
    .cursor {
        font-weight: bold;
        color: var(--accent-red);
        animation: blink 0.7s infinite;
    }
    @keyframes blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0; }
    }
`;
document.head.appendChild(style);
