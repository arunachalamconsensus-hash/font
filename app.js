let size = 30;  // initial font size

function increase() {
    size += 5;
    document.getElementById("text").style.fontSize = size + "px";
}

function decrease() {
    if (size > 10) {
        size -= 5;
    }
    document.getElementById("text").style.fontSize = size + "px";
}
