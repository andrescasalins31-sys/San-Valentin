const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

let yesScale = 1;
let noScale = 1;

function moveNoButton() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 120 - 60;

  noBtn.style.transform = `translate(${x}px, ${y}px) scale(${noScale})`;
}

// 👉 Para celular (touch)
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();

  // NO se hace más pequeño
  noScale -= 0.1;
  if (noScale < 0.3) noScale = 0.3;

  // SÍ se hace más grande
  yesScale += 0.2;
  yesBtn.style.transform = `scale(${yesScale})`;

  moveNoButton();
});

// 👉 También funciona en PC por si acaso
noBtn.addEventListener("click", () => {
  noScale -= 0.1;
  if (noScale < 0.3) noScale = 0.3;

  yesScale += 0.2;
  yesBtn.style.transform = `scale(${yesScale})`;

  moveNoButton();
});

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      align-items:center;
      justify-content:center;
      background:linear-gradient(135deg,#ff9a9e,#fad0c4);
      text-align:center;
      font-family:Arial;
    ">
      <h1 style="color:white;font-size:38px;">
        💖 Sabía que dirías que sí, TE AMO, Atte: Andrés C 💖
      </h1>
    </div>
  `;
});
