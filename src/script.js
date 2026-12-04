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

// Activation active holes
function activatePeg(pegList) {
  pegList.forEach((hole) => {
    hole.addEventListener("click", function () {
      hole.removeAttribute("data-color");
      updateCheckBtn();
    });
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
    processColors(btnActiveHoles);
    guessingPhase(btnSecretHoles);
  };
}

function guessingPhase(btnSecretHoles) {
  passActivate(".secret", '.row[data-row="1"]');
  changeBtnCheckText("Check");
  btnSecretHoles.forEach((node) => node.removeAttribute("data-color"));
  changeClassList(btnSecretHoles, "hole", "secret__slot");
  btnActiveHoles = document.querySelectorAll(".row.is-active .hole");
  console.log(btnActiveHoles);
  activatePeg(btnActiveHoles);
  updateCheckBtn();
  btnCheck.onclick = function () {
    console.log("check answer!");
  };
}

function clearActiveHoles() {
  btnActiveHoles.forEach((hole) => hole.removeAttribute("data-color"));
  updateCheckBtn();
}

function processColors(nodeList) {
  nodeList.forEach((node) => {
    secretCode.push(node.getAttribute("data-color"));
  });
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
