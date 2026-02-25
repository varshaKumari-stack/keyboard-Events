const handleKeyPress = (event) => {
  document.querySelector(".keypress").innerHTML =
    `key pressed: <span class='highlight'>${event.key}</span>`;

  document.querySelector(".keycode").innerHTML =
    `key code: <span class='highlight'>${event.code}</span>`;

  document.querySelector(".charcode").innerHTML =
    event.key.length === 1
      ? `char code: <span class='highlight'>${event.key.charCodeAt(0)}</span>`
      : `char code: <span class='highlight'>N/A</span>`;

  document.querySelector(".eventtype").innerHTML =
    `event type: <span class='highlight'>${event.type}</span>`;
};

let Input = document.getElementById("myInput");

Input.addEventListener("keydown", handleKeyPress);
