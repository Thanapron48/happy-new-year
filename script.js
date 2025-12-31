/* =================================================
   🎵 ระบบเพลง (ต่อเนื่องทุกหน้า)
================================================= */

// สร้างเพลงแค่ครั้งเดียว
let music = new Audio("music.mp3");
music.loop = true;
music.volume = 0.25;

// โหลดสถานะเพลงเดิม
const musicTime = localStorage.getItem("musicTime");
const musicPlaying = localStorage.getItem("musicPlaying");

if (musicTime) music.currentTime = parseFloat(musicTime);
if (musicPlaying === "true") {
  music.play().catch(() => {});
}

// บันทึกเวลาปัจจุบันของเพลง
setInterval(() => {
  localStorage.setItem("musicTime", music.currentTime);
}, 500);

// ปุ่มเปิด / ปิดเพลง
function toggleMusic() {
  if (music.paused) {
    music.play();
    localStorage.setItem("musicPlaying", "true");
  } else {
    music.pause();
    localStorage.setItem("musicPlaying", "false");
  }
}

// อนุญาต autoplay หลัง interaction แรก
document.addEventListener(
  "click",
  () => {
    music.play().catch(() => {});
    localStorage.setItem("musicPlaying", "true");
  },
  { once: true }
);

/* =================================================
   🔐 หน้าใส่รหัส
================================================= */
function checkCode() {
  const input = document.getElementById("code");
  if (!input) return;

  if (input.value === "13.12.68") {
    window.location.href = "mood.html";
  } else {
    alert("รหัสไม่ถูกต้องนะ 💔");
  }
}

/* =================================================
   😊 เลือกความรู้สึก
================================================= */

// กรณีมีความสุข
function goGame() {
  localStorage.setItem("mood", "happy");
  window.location.href = "game.html";
}

// กรณีไม่โอเค
function showSupport(type) {
  const box = document.getElementById("supportBox");
  const text = document.getElementById("supportText");
  if (!box || !text) return;

  let message = "";

  if (type === "โอเค") {
    message = "🤍 แค่รู้สึกโอเคก็ถือว่าเก่งมากแล้ว ค่อย ๆ ไปทีละวันก็พอ";
  }
  if (type === "เหนื่อย") {
    message = "ถ้าเหนื่อย ก็พักได้เลยนะ 🤍 ไม่จำเป็นต้องเก่งตลอดเวลาก็ได้";
  }
  if (type === "เครียด") {
    message = "ไม่เป็นไรเลยนะที่วันนี้จะไม่ไหว 🤍 อย่างน้อยพี่ยังดูแลตัวเองอยู่";
  }

  text.innerText = message;
  box.classList.remove("hidden");
}

function closeSupport() {
  const box = document.getElementById("supportBox");
  if (box) box.classList.add("hidden");
}

/* =================================================
   💖 หัวใจลอย
================================================= */
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 4 + Math.random() * 4 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}
setInterval(createHeart, 900);

/* =================================================
   ⭐ เกมเก็บดาว (ดาวเลื่อนลง)
================================================= */
const gameArea = document.getElementById("gameArea");
let score = 0;

if (gameArea) {
  const starSound = document.getElementById("starSound");
  const scoreText = document.getElementById("score");

  function createStar() {
    const star = document.createElement("div");
    star.className = "star";
    star.innerText = "⭐";
    star.style.left = Math.random() * 90 + "%";
    star.style.animationDuration = 4 + Math.random() * 3 + "s";

    star.onclick = () => {
      if (starSound) {
        starSound.currentTime = 0;
        starSound.play();
      }

      star.remove();
      score++;
      if (scoreText) scoreText.innerText = score + " / 10";

      if (score >= 10) {
        setTimeout(() => {
          window.location.href = "letter.html";
        }, 800);
      }
    };

    gameArea.appendChild(star);
    setTimeout(() => star.remove(), 8000);
  }

  setInterval(createStar, 900);
}

/* =================================================
   ✍️ พิมพ์ข้อความทีละตัว (การ์ดคำอวยพร)
================================================= */
const letter = document.getElementById("letter");

if (letter) {
  const text = `Happy New Year 🎆
ขอให้ปีใหม่นี้เป็นปีที่ใจดีกับพี่นะ
ขอให้หัวใจของพี่เต็มไปด้วยความสุขในทุก ๆ วัน

พี่เป็นคนที่เก่งมาก ๆ 💪
เหนื่อยก็พักบ้างนะ 🤍
พี่ใช้ร่างกายโคตรสุดเลย 👍

แล้วก็อย่างสุดท้าย
ยิ้มเยอะ ๆ นะ อย่าลืมความสุขที่อยู่รอบตัว ความสุขที่เกิดจากสิ่งเล็ก ๆ 😊
เพราะบางที…ความสุขก็เกิดจากสิ่งธรรมดา ๆ รอบตัวนั้นแหละ ✨💖`;

  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      letter.innerHTML += text[i] === "\n" ? "<br>" : text[i];
      i++;
      setTimeout(typeWriter, 45);
    } else {
      startFireworks();
    }
  }
  typeWriter();
}

/* =================================================
   🎆 ดอกไม้ไฟ
================================================= */
function startFireworks() {
  const canvas = document.getElementById("fireworks");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  for (let i = 0; i < 150; i++) {
    ctx.fillStyle = `hsl(${Math.random() * 360},100%,70%)`;
    ctx.beginPath();
    ctx.arc(
      Math.random() * canvas.width,
      Math.random() * canvas.height,
      Math.random() * 3 + 1,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
}

/* =================================================
   🤫 หน้าลับ
================================================= */
function goSecret() {
  window.location.href = "secret.html";
}

/* =================================================
   🔄 รีเซตเว็บทั้งหมด (แก้แล้ว ใช้ได้แน่นอน)
================================================= */
function resetAll() {
  // ล้างข้อมูลทั้งหมด
  localStorage.clear();

  // รีเซตเพลง
  if (typeof music !== "undefined") {
    music.pause();
    music.currentTime = 0;
  }

  // กลับหน้าแรก
  window.location.href = "index.html";
}

// alias กันพัง (ถ้ามีปุ่มเรียกชื่อเก่า)
function resetWeb() {
  resetAll();
}
