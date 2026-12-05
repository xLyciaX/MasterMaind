const colors = ["red", "blue", "green", "yellow", "purple"];
let secretCode = [];
let round = 1;
let guessing = false;

let btnActiveHoles;
const btnClear = document.querySelector('.btn[data-action="clear"]');
const btnCheck = document.querySelector('.btn[data-action="check"]');
settingPhase();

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

// Making button avaible when there is all holes choosen
function updateCheckBtn() {
  document.querySelectorAll(".is-active .hole:not([data-color])").length
    ? btnCheck.setAttribute("disabled", "")
    : btnCheck.removeAttribute("disabled");
}

function settingPhase() {
  passActivate(".row", ".secret");
  changeBtnCheckText("Submit");
  const btnSecretHoles = document.querySelectorAll(
    ".secret__slots .secret__slot",
  );
  changeClassList(btnSecretHoles, "secret__slot", "hole");
  btnActiveHoles = btnSecretHoles;
  activatePeg(btnActiveHoles);
  btnCheck.onclick = function () {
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
    const feedback = checkAnswer();
    showHint(feedback);
    nextRound();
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
  const setSecretCopy = new Set([...secretCopy]);
  const setAnswerCopy = new Set([...answerCopy]);

  goodColor = setSecretCopy.intersection(setAnswerCopy).size;
  return [goodPlace, goodColor];
}

function showHint(feedback) {
  console.log(feedback);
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
  deactivatePeg(btnActiveHoles);
  passActivate(".row.is-active", `.row[data-row="${round}"]`);
  btnActiveHoles = document.querySelectorAll(".row.is-active .hole");
  activatePeg(btnActiveHoles);
  updateCheckBtn();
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

function changeClassList(btnSecretHoles, remove, add) {
  btnSecretHoles.forEach((hole) => {
    hole.classList.remove(remove);
    hole.classList.add(add);
  });
}
