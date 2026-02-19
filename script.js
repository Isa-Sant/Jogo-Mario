/*
====================================
 MINI MARIO COM BOTÃO START
====================================
*/

const mario = document.getElementById("mario");
const pipe = document.getElementById("pipe");
const startBtn = document.getElementById("startBtn");

let gameStarted = false;
let loop;

/*
-------------------------------------
 INICIAR JOGO
-------------------------------------
Quando clicar no botão:
- Esconde botão
- Ativa animação do cano
- Inicia detector de colisão
*/
startBtn.addEventListener("click", () => {

  gameStarted = true;

  // Esconde botão
  startBtn.style.display = "none";

  // Ativa movimento do cano
  pipe.classList.add("pipeMove");

  // Inicia verificação de colisão
  startGameLoop();

});

/*
-------------------------------------
 FUNÇÃO DE PULO
-------------------------------------
Só funciona se o jogo tiver iniciado
*/
function jump() {

  if (!gameStarted) return;

  if (!mario.classList.contains("jump")) {

    mario.classList.add("jump");

    setTimeout(() => {
      mario.classList.remove("jump");
    }, 500);
  }
}

/*
-------------------------------------
 ESCUTAR TECLA
-------------------------------------
*/
document.addEventListener("keydown", (event) => {

  if (event.code === "Space") {
    jump();
  }

});

/*
-------------------------------------
 LOOP DE COLISÃO
-------------------------------------
*/
function startGameLoop() {

  loop = setInterval(() => {

    const pipePosition = pipe.offsetLeft;
    const marioPosition =
      +window.getComputedStyle(mario).bottom.replace("px", "");

    if (pipePosition < 100 && pipePosition > 0 && marioPosition < 50) {

      pipe.style.animation = "none";
      pipe.style.left = pipePosition + "px";

      clearInterval(loop);

      alert("💀 Game Over!");
      location.reload();
    }

  }, 10);
}

