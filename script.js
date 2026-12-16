const tipButton = document.querySelector("#tip-button");
const tipMessage = document.querySelector("#tip-message");

if (tipButton && tipMessage) {
  tipButton.addEventListener("click", function () {
    tipMessage.textContent =
      "Learning tip: Take time to understand the risks before making decisions.";
  });
}