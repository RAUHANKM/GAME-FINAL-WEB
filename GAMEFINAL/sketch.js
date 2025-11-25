// =====================================
//  Variaveis gerais
// =====================================
let gameState = "menu";
let aboutScreen = false;
let difficulty = "Fácil"; 
let party = [
  {
    name: "Pichu",
    hp: 35,
    maxHp: 35,
    atk: 8,
    sprite: null  
  },
  {
    name: "Charmander",
    hp: 45,
    maxHp: 45,
    atk: 10,
    sprite: null  
  }
];
let musicGameplay;
let musicBattle;
let currentMon = 0;
let playerMon = party[currentMon];
let player = {
  x: 50,  
  y: 200,
  w: 40,
  h: 50,
  speed: 3,
  sprite: null  // 
};
let worldWidth = 2400;
let trainerTalkState = "idle";
let worldImage;
let cameraX = 0;
let battleState = "menu";
let enemyTrainer = null;
let enemyMon = {
  name: "Pigey",
  hp: 30,
  maxHp: 30,
  atk: 7,
  sprite: null
};
let battleText = "";
let btnStart, btnAbout, btnDifficulty;

// =====================================
//  Preload para imagens 
// =====================================
function preload() {
  musicGameplay = loadSound("sounds/gameplay.m4a");
  musicBattle = loadSound("sounds/battle.m4a");
  party[1].sprite = loadImage("img/charmander.png");  
  playerMon.sprite = loadImage("img/poke_player.png");
  player.sprite = loadImage("img/player.gif");
  enemyMon.sprite = loadImage("img/poke_enemy.png");
  worldImage = loadImage("img/mapa.png");
  enemyTrainer = loadImage("img/inimigo.png");
  menuImage = loadImage("img/fundo_menu.png")
  battle_background = loadImage("img/battle_background.png")
  text_box = loadImage("img/textBox.png")
  
}
// =====================================
// SETUP 
// =====================================
function setup() {
  createCanvas(800, 400);
}
function mousePressed() {
  // MENU PRINCIPAL
  
if (gameState === "menu") {

  // Botão Iniciar
  if (mouseX > width/2 - 100 && mouseX < width/2 + 100 &&
      mouseY > 120 && mouseY < 180) {
    gameState = "run";
    if (!musicGameplay.isPlaying()) {
    musicGameplay.setLoop(true);
    musicGameplay.play();
  }
  }

  // Botão Sobre
  if (mouseX > width/2 - 100 && mouseX < width/2 + 100 &&
      mouseY > 200 && mouseY < 260) {
    gameState = "about";
  }

  // Botão Dificuldade
  if (mouseX > width/2 - 100 && mouseX < width/2 + 100 &&
      mouseY > 280 && mouseY < 340) {
    changeDifficulty();
  }
}

  // TELA SOBRE
  else if (gameState === "about") {
    // Botão voltar
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 &&
        mouseY > 280 && mouseY < 340) {
      gameState = "menu";
    }
  }
}
// =====================================
// Dificuldade 
// =====================================
function changeDifficulty() {
  if (difficulty === "Fácil") difficulty = "Médio";
  else if (difficulty === "Médio") difficulty = "Impossível";
  else difficulty = "Fácil";

  applyDifficultySettings();
}
function applyDifficultySettings() {
  if (difficulty === "Fácil") {
    enemyMon.name = "Pidgey";
    enemyMon.maxHp = 30;
    enemyMon.hp = 30;
    enemyMon.atk = 7;
    enemyMon.sprite = loadImage("img/poke_enemy.png");
  }

  if (difficulty === "Médio") {
    enemyMon.name = "Geodude";
    enemyMon.maxHp = 45;
    enemyMon.hp = 45;
    enemyMon.atk = 11;
    enemyMon.sprite = loadImage("img/enemy_medium.png"); // Coloque seu arquivo
  }

  if (difficulty === "Impossível") {
    enemyMon.name = "Arceus Deus Pokémon";
    enemyMon.maxHp = 999;
    enemyMon.hp = 999;
    enemyMon.atk = 999; // mata em 1 hit
    enemyMon.sprite = loadImage("img/enemy_impossible.png"); // Coloque seu arquivo
  }
}
// =====================================
//  Entradas de teclado para a batalha
// =====================================
function keyPressed() {
  if (gameState !== "battle") return;

  if (battleState === "menu") {
    if (key === "1") {
      let dmg = playerMon.atk + floor(random(1, 4));
      enemyMon.hp -= dmg;
      if (enemyMon.hp < 0) enemyMon.hp = 0;
      battleText = playerMon.name + " usou Tackle! Causou " + dmg + "!";
      battleState = "anim";
      setTimeout(enemyTurn, 1000);
    }

    if (key === "2") {
      battleText = playerMon.name + " usou Growl!";
      enemyMon.atk = max(1, enemyMon.atk - 2);
      battleState = "anim";
      setTimeout(enemyTurn, 1000);
    }
  }

  if (battleState === "end" && key === " ") {
    gameState = "menu";
    trainerTalkState = "idle";
    resetToMenu()
 }
}
// =====================================
//  Turno do inimigo
// =====================================
function enemyTurn() {

  // ---------------------------------------
  // 1 — INIMIGO MORREU → VOCÊ VENCEU
  // ---------------------------------------
  if (enemyMon.hp <= 0) {
    battleText = "Você venceu!";
    battleState = "end";
    return;
  }

  // ---------------------------------------
  // 2 — INIMIGO ATACA
  // ---------------------------------------
  let dmg = enemyMon.atk + floor(random(1, 3));
  playerMon.hp -= dmg;
  if (playerMon.hp < 0) playerMon.hp = 0;

  battleText = enemyMon.name + " atacou! Você levou " + dmg + "!";
  battleState = "anim";

  setTimeout(() => {

    // ---------------------------------------
    // 3 — SEU POKEMON MORREU
    // ---------------------------------------
    if (playerMon.hp <= 0) {
      currentMon++;

      // existe outro pokémon para entrar?
      if (currentMon < party.length) {
        playerMon = party[currentMon];

        battleText = playerMon.name + " entrou na batalha!";
        battleState = "anim";

        setTimeout(() => battleState = "menu", 1000);
        return;
      }

      // nenhum pokémon → DERROTA
      battleText = "Você perdeu!";
      battleState = "end";
      return;
    }

    // ---------------------------------------
    // 4 — prossegue a batalha normalmente
    // ---------------------------------------
    battleState = "menu";

  }, 1000);
}
// =====================================
//  Atualiza posição do player 
// =====================================
function updatePlayer() {
  if (keyIsDown(RIGHT_ARROW)) {
    player.x += player.speed;
  }

  if (keyIsDown(LEFT_ARROW)) {
    player.x -= player.speed;
  }

  // Limita player dentro do mundo
  player.x = constrain(player.x, 0, worldWidth - player.w);

  // Iniciar batalha no final da 3ª tela
  if (player.x > worldWidth - 200) {
    applyDifficultySettings();
    gameState = "battle";
    battleState = "intro";
    startBattleMusic();
  }
}
// =====================================
//  Lógica da câmera: segue o player quando ele chega perto das bordas
// =====================================
function updateCamera() {
  // margens (quando o player chega nessas margens, a câmera começa a se mover)
  let leftMargin = width * 0.35;   // 35% da tela
  let rightMargin = width * 0.65;  // 65% da tela

  // posição do player relativa à câmera atual
  let pxRelative = player.x - cameraX;

  if (pxRelative > rightMargin) {
    // move câmera para a direita, mas não além do mundo
    cameraX = min(worldWidth - width, player.x - rightMargin);
  } else if (pxRelative < leftMargin) {
    // move câmera para a esquerda, mas não abaixo de zero
    cameraX = max(0, player.x - leftMargin);
  }

  // garantir limites válidos (redundante, para segurança)
  cameraX = constrain(cameraX, 0, max(0, worldWidth - width));
}
// =====================================
// draw
// =====================================
function draw() {
  background(135, 206, 250);

  if (gameState === "menu") {
    drawMenu();
    return;
  }

  if (gameState === "about") {
    drawAbout();
    return;
  }

  if (gameState === "run") {
    updatePlayer();
    updateCamera();
    drawSceneWithCamera();
  }

  if (gameState === "battle") {
    drawBattle();
  }

  if (gameState === "end") {
    drawEndScreen();
  }
}
// =====================================
//  Desenha mundo e player 
// =====================================
function drawSceneWithCamera() {
  push();
  translate(-cameraX, 0);    // câmera acompanhando player
  drawWorld();
  drawPlayer();
  pop();
}
// =====================================
//  World
// =====================================
function drawWorld() {
  image(worldImage, 0, 0);
}
// =====================================
// Desenha player
// =====================================
function drawPlayer() {
  if (player.sprite) {
    image(player.sprite, player.x, 150, 200, 200);
  } else {
    fill(255, 200, 0);
    rect(player.x, player.y, player.w, player.h);
  }
}
// =====================================
// Resetar menu 
// =====================================
function resetToMenu() {
   if (musicBattle.isPlaying()) {
    musicBattle.stop();
  }
  // reseta batalha
  battleState = "menu";
  
  // reseta vida do player
  playerMon.hp = playerMon.maxHp;

  // reseta treinador final
  trainerTalkState = "idle";

  // reseta posição e câmera
  player.x = 50;
  cameraX = 0;

  currentMon = 0;
playerMon = party[0];

for (let mon of party) {
  mon.hp = mon.maxHp;
}


currentMon = 0;
playerMon = party[0];

}
// =====================================
// Desenha Menu 
// =====================================
function drawMenu() {
  background(80, 140, 200);
  image(menuImage, 0, 0)

  fill(0,0,0);
  textAlign(CENTER);
  textSize(40);
  text(" POKEMONGAME ", width / 2, 80); // também subo o título

  // --- Botão Iniciar ---
  fill(255);
  rect(width/2 - 100, 120, 200, 60, 10);
  fill(0);
  textSize(28);
  text("Iniciar", width/2, 160);

  // --- Botão Sobre ---
  fill(255);
  rect(width/2 - 100, 200, 200, 60, 10);
  fill(0);
  text("README", width/2, 240);

  // --- Botão Dificuldade ---
  fill(255);
  rect(width/2 - 100, 280, 200, 60, 10);
  fill(0);
  textSize(18);
  text("Dificuldade: " + difficulty, width/2, 320);
}
// =====================================
// Desenha sobre 
// =====================================
function drawAbout() {
  background(60, 100, 160);

  fill(255);
  textAlign(CENTER);
  textSize(32);
  text(" SOBRE O JOGO", width/2, 80);

  textSize(18);
  text(
    "use right and left key (direita e esquerda) para andar\n\n" +
    "Tackle da dano no adversario " +
    "e Growl assusta o adversario diminuindo seu proximo ataque\n\n" +
    "Criado por: Rauhan Kniess e Laura Zoffoli ",
    width/2,
    160
  );

  // Botão Voltar
  fill(255);
  rect(width/2 - 100, 280, 200, 60, 10);
  fill(0);
  textSize(26);
  text("Voltar", width/2, 320);
}
// =====================================
//  BATALHA (tela independente)
// =====================================
function drawBattle() {
  background(160, 200, 255);
  textAlign(LEFT, BASELINE);
  textSize(18);
  image(battle_background, 0, 0)

  // =============================
  // 1 — SPRITE DO INIMIGO
  // =============================
  if (enemyMon.sprite) {

  // tamanho padrão
  let enemyW = 140;
  let enemyH = 140;

  // dificuldade impossível = maior
  if (difficulty === "Impossível") {
    enemyW = 220;
    enemyH = 220;
  }

  image(enemyMon.sprite, 420, 90, enemyW, enemyH);
} else {
    fill(255,0,0);
    rect(420, 90, 140, 140);
  }

  // HP do inimigo — logo abaixo do sprite
  fill(255);
  rect(420, 240, 200, 40, 10);

  fill(0);
  textSize(14);
  text(enemyMon.name, 430, 260);
  drawHpBar(430, 280, enemyMon.hp, enemyMon.maxHp);

  
  // =============================
  // TREINADOR DO INIMIGO (intro)
  // =============================
  if (battleState === "intro" && enemyTrainer) {
    image(enemyTrainer, 650, 120, 125, 140);
  }


  // =============================
  // 2 — SPRITE POKEMON DO PLAYER
  // =============================
  if (playerMon.sprite) {
    image(playerMon.sprite, 130, 175, 160, 160);
  } else {
    fill(255,200,0);
    rect(120, 210, 140, 140);
  }

  // HP do player — logo acima do sprite
  fill(255);
  rect(120, 160, 200, 40, 10);

  fill(0);
  text(playerMon.name, 130, 185);
  drawHpBar(130, 200, playerMon.hp, playerMon.maxHp);


  // =============================
  // 3 — CAIXA DE TEXTO
  // =============================
  fill(255);
  image(text_box, 0, 0)

  fill(255, 255, 255);
  textSize(18);

  if (battleState === "intro") {
  text("VAI ! " + enemyMon.name + "!", 40, 370);

  // Transição automática
  setTimeout(() => {
    battleState = "menu";
  }, 1500);
}

  else if (battleState === "menu") {
    text("1 - Tackle(atacar)     |     2 - Growl(assustar)", 40, 370);
  }

  else if (battleState === "anim") {
    text(battleText, 40, 370);
  }

  else if (battleState === "end") {
    text(battleText, 40, 350);
    text("Pressione ESPAÇO para reiniciar", 40, 370);
  }
}
function startBattleMusic() {
  if (musicGameplay.isPlaying()) {
    musicGameplay.stop();
  }
  
  musicBattle.setLoop(true);
  if (!musicBattle.isPlaying()) {
    musicBattle.play();
  }
}
// =====================================
//  Barra de HP
// =====================================
function drawHpBar(x, y, hp, maxHp) {
  fill(180);
  rect(x, y, 100, 12);
  fill(0, 255, 0);
  let w = map(hp, 0, maxHp, 0, 100);
  rect(x, y, w, 12);
}




