let str = "";
const keypress = new Audio('./sound.mp3');

// Function to update display
function updateDisplay() {
    document.getElementById("text").innerText = str;
    document.getElementById("text-area").innerText = str;
}

// Handle key press (both physical and virtual)
function handleKey(key) {
    if (key === "Backspace" || key === "BKSP") {
        str = str.slice(0, -1);
    } else if (key === "Enter" || key === "ENTER") {
        str += "\n";  // new line
    } else if (key === " ") {
        str += " ";
    } else if (
        key === "Shift" || key === "CapsLock" || key === "Tab" ||
        key === "Alt" || key === "Control" || key === "Meta" || key === "ESC"
    ) {
        return; // ignore these keys
    } else {
        str += key;
    }
    updateDisplay();
}


//  1. When pressing real keyboard
document.body.addEventListener('keydown', (event) => {
    keypress.play();
    let keyElement = document.getElementById(event.key.toLowerCase()) || document.getElementById(event.key.toUpperCase());

    if (event.key === "backspace") keyElement = document.getElementById("backspace");
    if (event.key === "enter") keyElement = document.getElementById("enter");
    if (event.key === " ") keyElement = document.getElementById("space");

    if (keyElement) {
        keyElement.style.backgroundColor = 'white';
        keyElement.style.color = 'black';
    }

    handleKey(event.key);
});

document.body.addEventListener('keyup', (event) => {
    let keyElement = document.getElementById(event.key.toLowerCase()) || document.getElementById(event.key.toUpperCase());

    if (event.key === "backspace") keyElement = document.getElementById("backspace");
    if (event.key === "enter") keyElement = document.getElementById("enter");
    if (event.key === " ") keyElement = document.getElementById("space");

    if (keyElement) {
        keyElement.style.backgroundColor = 'black';
        keyElement.style.color = 'white';
    }
});

//  2. When clicking virtual keyboard
let keys = document.getElementsByClassName("key");
for (let i = 0; i < keys.length; i++) {
    keys[i].addEventListener("click", function () {
        keypress.play();
        let key = this.innerText;

        if (this.id === "space") key = " ";
        if (this.id === "backspace") key = "BKSP";
        if (this.id === "enter") key = "enter";

        this.style.backgroundColor = 'white';
        this.style.color = 'black';

        setTimeout(() => {
            this.style.backgroundColor = 'black';
            this.style.color = 'white';
        }, 200);

        handleKey(key);
    });
}





















