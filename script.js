const message = [
  "Initializing Hacking",
  "Reading your Files",
  "Password files Detected",
  "Sending all passwords and personal files to server",
  "Cleaning up",
];

const terminal = document.getElementById("terminal");

function timedelay() {
  let time = Math.floor(Math.random() * 7 + 1) * 1000;
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Ok");
    }, time);
  });
}

async function showMessage() {
  for (const msg of message) {
    let line = document.createElement("div");
    line.innerHTML = `
    ${msg}
    <span class="dots">
        <span>.</span>
        <span>.</span>
        <span>.</span>
    </span>
                  `;

    terminal.appendChild(line);
    await timedelay();
    line.innerHTML = msg + "...";
  }
  
  document.body.style.backgroundColor = "red";
  terminal.style.color = "White";

  await new Promise(res => setTimeout(res, 1000));
  document.body.style.backgroundColor = "black";

    terminal.innerHTML = "";

    let finalMsg = document.createElement("div");
    finalMsg.innerText = "YOU ARE HACKED 💀";
    terminal.style.color = "red";
    terminal.appendChild(finalMsg);
    terminal.style.fontWeight="Bolder"
    terminal.style.fontSize="40px"
}

showMessage();
