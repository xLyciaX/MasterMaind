"use strict";

const colors = ["red", "blue", "green", "yellow", "purple"];
let secretCode = [];
let round = 1;
let points1 = 0;
let points2 = 0;
let activePlayer = 1;

let btnActiveHoles;
const btnClear = document.querySelector('.btn[data-action="clear"]');
const btnCheck = document.querySelector('.btn[data-action="check"]');
const btnNewGame = document.querySelector('.btn[data-action="new-game"]');
const dialogWin = document.querySelector("#result-dialog");
const dialogSetting = document.querySelector("#settings-dialog");
const playerLeft = document.querySelector('.player--left');
const playerRight = document.querySelector('.player--right');
const playerLeftPoints = playerLeft.querySelector('.player__score-value');
const playerRightPoints = playerRight.querySelector('.player__score-value');

// Activation peg from color palette
colors.forEach((color) => {
  const pin = document.querySelector(`.peg[data-color="${color}"]`);
  pin.addEventListener("click", function () {
    document
      .querySelector(".is-active .hole:not([data-color])")
      ?.setAttribute("data-color", color);
    updateCheckBtn();
  });
});

dialogWin
  .querySelector(".btn--primary")
  .addEventListener("click", () => dialogWin.close());

settingPhase();

function settingPhase() {
  dialogSetting.showModal();
  const btnSubmit = dialogSetting.querySelector('.btn[value="start"]');
  btnSubmit.addEventListener('click', function(){
    playerLeft.querySelector('.player__name').textContent = dialogSetting.querySelector('.field__input[name="player1"]').value;
    playerRight.querySelector('.player__name').textContent = dialogSetting.querySelector('.field__input[name="player2"]').value;
    settingCode();
  })
}


// Activation holes
function activatePeg(pegList) {
  pegList.forEach((hole) => {
    hole.removeAttribute("disabled");
    hole.addEventListener("click", function () {
      hole.removeAttribute("data-color");
      updateCheckBtn();
    });
  });
}

// Deactivation holes
function deactivatePeg(pegList) {
  pegList.forEach((hole) => {
    hole.setAttribute("disabled", "");
  });
}

// Clear active holes
btnClear.addEventListener("click", clearActiveHoles);

//Add logic to new game button
btnNewGame.addEventListener("click", function () {
  clearAllHoles();
  btnClear.removeAttribute("disabled", "");
  enablePallettePin();
  round = 1;
  settingCode();
});

// Making button avaible when there is all holes choosen
function updateCheckBtn() {
  document.querySelectorAll(".is-active .hole:not([data-color])").length
    ? btnCheck.setAttribute("disabled", "")
    : btnCheck.removeAttribute("disabled");
}


function settingCode() {
  updatePlayersNames();
  passActivate(".row", ".secret");
  changeBtnCheckText("Submit");
  const btnSecretHoles = document.querySelectorAll(
    ".secret__slots .secret__slot",
  );
  changeClassList(btnSecretHoles, "secret__slot", "hole");
  btnActiveHoles = btnSecretHoles;
  activatePeg(btnActiveHoles);
  btnCheck.onclick = function () {
    changeActivePLayer();
    secretCode = processColors(btnActiveHoles);
    console.log(secretCode);
    guessingPhase(btnSecretHoles);
  };
}

function guessingPhase(btnSecretHoles) {
  passActivate(".secret", '.row[data-row="1"]');
  changeBtnCheckText("Check");
  btnSecretHoles.forEach((node) => node.removeAttribute("data-color"));
  changeClassList(btnSecretHoles, "hole", "secret__slot");
  btnActiveHoles = document.querySelectorAll(".row.is-active .hole");
  activatePeg(btnActiveHoles);
  updateCheckBtn();
  btnCheck.onclick = function () {
    deactivatePeg(btnActiveHoles);
    const feedback = checkAnswer();
    showHint(feedback);
    if (feedback[0] === 4) winGame();
    else if (round === 10) looseGame();
    else {
      nextRound();
    }
  };
}

function checkAnswer() {
  const answer = processColors(btnActiveHoles);
  let goodPlace = 0;
  let goodColor = 0;
  let secretCopy = [...secretCode];
  let answerCopy = [...answer];
  answer.forEach((ans, idx) => {
    if (ans === secretCode[idx]) {
      goodPlace++;
      secretCopy.splice(idx - (4 - secretCopy.length), 1);
      answerCopy.splice(idx - (4 - answerCopy.length), 1);
    }
  });
  goodColor = (secretCopy.filter(value => {
    const idx = answerCopy.indexOf(value);
    if (idx === -1) return false;
    else answerCopy.splice(idx, 1);
    return true;
  })).length;
  return [goodPlace, goodColor];
}

function showHint(feedback) {
  const feedbackPeg = document.querySelectorAll(
    ".row.is-active .feedback__key",
  );
  for (let i = 0; i < feedback[0] + feedback[1]; i++) {
    if (i < feedback[0]) feedbackPeg[i].classList.add("feedback__key--exact");
    else feedbackPeg[i].classList.add("feedback__key--partial");
  }
}

function nextRound() {
  round++;
  passActivate(".row.is-active", `.row[data-row="${round}"]`);
  btnActiveHoles = document.querySelectorAll(".row.is-active .hole");
  activatePeg(btnActiveHoles);
  updateCheckBtn();
}

function winGame() {
  btnCheck.setAttribute("disabled", "");
  btnClear.setAttribute("disabled", "");
  dialogWin.querySelector(".dialog__emoji").textContent = "🎉";
  dialogWin.querySelector(".dialog__title").textContent =
    "You cracked the code!";
  dialogWin.querySelector(".dialog__text").innerHTML =
    `Solved in <strong>${round}</strong> tries!`;
  dialogWin.showModal();
  disablePalettePin();
  document.body.classList.add("is-won");
  showSecretCode();
  if(activePlayer === 1) playerLeftPoints.textContent = Number(playerLeftPoints.textContent) + (11-round);
  else playerRightPoints.textContent = Number(playerRightPoints.textContent) + (11-round);
}

function looseGame() {
  btnCheck.setAttribute("disabled", "");
  btnClear.setAttribute("disabled", "");
  dialogWin.querySelector(".dialog__emoji").textContent = "💀";
  dialogWin.querySelector(".dialog__title").textContent =
    "You run out of tries!";
  dialogWin.querySelector(".dialog__text").textContent = "Good luck next time!";
  dialogWin.showModal();
  disablePalettePin();
  document.body.classList.add("is-loose");
  showSecretCode();
  if(activePlayer === 1) playerLeftPoints.textContent = Number(playerLeftPoints.textContent) - 5 ;
  else playerRightPoints.textContent = Number(playerRightPoints.textContent) - 5;
}

function clearActiveHoles() {
  btnActiveHoles.forEach((hole) => hole.removeAttribute("data-color"));
  updateCheckBtn();
}

function processColors(nodeList) {
  const colorList = [];
  nodeList.forEach((node) => {
    colorList.push(node.getAttribute("data-color"));
  });
  return colorList;
}

function changeBtnCheckText(text) {
  document.querySelector('.btn[data-action="check"]').textContent = text;
}

function passActivate(removeFrom, addTo) {
  document
    .querySelector(`${removeFrom}.is-active`)
    .classList.remove("is-active");
  document.querySelector(addTo).classList.add("is-active");
}

function changeActivePLayer(){
  const newActive = activePlayer % 2 + 1;
  passActivate(`.player[data-player="${activePlayer}"]`, `.player[data-player="${newActive}"]`)
  activePlayer = newActive;
}

function updatePlayersNames(){
  if (activePlayer === 1){
    playerLeft.querySelector('.player__role').textContent = 'Codemaker';
    playerRight.querySelector('.player__role').textContent = 'Codebreaker';
  }
  else{
    playerRight.querySelector('.player__role').textContent = 'Codemaker';
    playerLeft.querySelector('.player__role').textContent = 'Codebreaker';
  }
}

function changeClassList(btnSecretHoles, remove, add) {
  btnSecretHoles.forEach((hole) => {
    hole.classList.remove(remove);
    hole.classList.add(add);
  });
}

function disablePalettePin() {
  colors.forEach((color) => {
    const pin = document.querySelector(`.peg[data-color="${color}"]`);
    pin.setAttribute("disabled", "");
  });
}

function enablePallettePin() {
  colors.forEach((color) => {
    const pin = document.querySelector(`.peg[data-color="${color}"]`);
    pin.removeAttribute("disabled");
  });
}

function showSecretCode() {
  const btnSecretHoles = document.querySelectorAll(
    ".secret__slots .secret__slot",
  );
  btnSecretHoles.forEach((hole, idx) => {
    hole.setAttribute("disabled", "");
    hole.setAttribute("data-color", secretCode[idx]);
  });
}

function clearAllHoles() {
  const holes = document.querySelectorAll(".hole");
  holes.forEach((hole) => hole.removeAttribute("data-color"));

  const feedback = document.querySelectorAll(".feedback__key");
  feedback.forEach((fdb) => {
    fdb.classList.remove("feedback__key--exact");
    fdb.classList.remove("feedback__key--partial");
  });

  const secretSlots = document.querySelectorAll(".secret__slot");
  secretSlots.forEach((slt)=> slt.removeAttribute("data-color"));
  console.log(secretSlots);

  document.body.classList.remove("is-won");
  document.body.classList.remove("is-loose");
}
