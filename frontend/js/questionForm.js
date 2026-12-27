const questionForm = document.getElementById("questionForm");
const questionInput = document.getElementById("questionInput");
const sendButton = document.getElementById("sendButton");

function updateForm() {
    sendButton.disabled = questionInput.value.trim() === "";

    questionInput.style.height = "auto";
    questionInput.style.height = questionInput.scrollHeight + "px";
}

function sendMessage(event) {
    event.preventDefault();

    const questionText = questionInput.value.trim();

    if (questionText === "") {
        return;
    }

    if (currentChatId === null) {
        createChat(questionText);
    }

    addMessage(createMessage(currentChatId, "request", questionText));
    addMessage(getAnswer(currentChatId));
    showCurrentChat();

    questionInput.value = "";
    updateForm();
}

function sendWithEnter(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        questionForm.requestSubmit();
    }
}

questionForm.addEventListener("submit", sendMessage);
questionInput.addEventListener("input", updateForm);
questionInput.addEventListener("keydown", sendWithEnter);
updateForm();