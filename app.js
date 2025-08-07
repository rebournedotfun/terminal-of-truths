
const files = ['styles0.css', 'styles1.css', 'styles2.css', 'styles3.css'];
let currentFile = 0;
let styleEl = document.getElementById('style-text');

function typeText(text, i = 0) {
  if (i < text.length) {
    styleEl.textContent += text[i++];
    setTimeout(() => typeText(text, i), 10);
  } else {
    currentFile++;
    if (currentFile < files.length) {
      styleEl.textContent += "\n\n"; // Space between files
      loadNextFile();
    }
  }
}

function loadNextFile() {
  fetch(files[currentFile])
    .then(res => res.text())
    .then(text => typeText(text));
}

loadNextFile();
