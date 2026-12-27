const filePicker = document.getElementById("filePicker");
const addFileButton = document.getElementById("addFileButton");
const fileMenu = document.getElementById("fileMenu");

function openFileMenu() {
    fileMenu.hidden = false;
    addFileButton.setAttribute("aria-expanded", "true");
}

function closeFileMenu() {
    fileMenu.hidden = true;
    addFileButton.setAttribute("aria-expanded", "false");
}

function switchFileMenu() {
    if (fileMenu.hidden) {
        openFileMenu();
    } else {
        closeFileMenu();
    }
}

function closeFileMenuAndFocusButton() {
    closeFileMenu();
    addFileButton.focus();
}

function closeFileMenuWithOutsideClick(event) {
    if (!filePicker.contains(event.target)) {
        closeFileMenu();
    }
}

function closeFileMenuWithEscape(event) {
    if (event.key === "Escape" && !fileMenu.hidden) {
        closeFileMenuAndFocusButton();
    }
}

addFileButton.addEventListener("click", switchFileMenu);
fileMenu.addEventListener("click", closeFileMenuAndFocusButton);
document.addEventListener("click", closeFileMenuWithOutsideClick);
document.addEventListener("keydown", closeFileMenuWithEscape);