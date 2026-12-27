const questionForm = document.getElementById("questionForm");
const questionInput = document.getElementById("questionInput");
const sendButton = document.getElementById("sendButton");

function updateSendButton() {
    sendButton.disabled = questionInput.value.trim() === "";
}

questionForm.addEventListener("submit", (event) => event.preventDefault());
questionInput.addEventListener("input", updateSendButton);
window.addEventListener("pageshow", updateSendButton);