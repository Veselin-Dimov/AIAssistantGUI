const chatContent = document.getElementById("chatContent");
const messageList = document.getElementById("messageList");

function createMessage(chatId, messageType, content) {
    return {
        chat_id: chatId,
        message_type: messageType,
        content_type: "text",
        content: content,
        file_path: null,
        created_at: new Date().toISOString()
    };
}

function scrollToLastMessage() {
    chatContent.scrollTop = chatContent.scrollHeight;
}

function createFileElement(message) {
    let fileElement;

    if (message.content_type === "image") {
        fileElement = document.createElement("img");
        fileElement.alt = "Attached image";
        fileElement.addEventListener("load", scrollToLastMessage);
    } else if (message.content_type === "audio") {
        fileElement = document.createElement("audio");
        fileElement.controls = true;
    } else {
        fileElement = document.createElement("video");
        fileElement.controls = true;
        fileElement.addEventListener("loadedmetadata", scrollToLastMessage);
    }

    fileElement.src = message.file_path;
    fileElement.classList.add("message-file");
    return fileElement;
}

function createTimeElement(message) {
    const timeElement = document.createElement("time");
    const messageDate = new Date(message.created_at);

    timeElement.classList.add("message-time");
    timeElement.textContent = messageDate.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    return timeElement;
}

function showMessage(message) {
    const messageElement = document.createElement("div");
    messageElement.classList.add("message", message.message_type + "-message");

    if (message.file_path !== null) {
        messageElement.append(createFileElement(message));
    }

    if (message.content !== null) {
        const textElement = document.createElement("p");
        textElement.textContent = message.content;
        messageElement.append(textElement);
    }

    messageElement.append(createTimeElement(message));
    messageList.append(messageElement);
    scrollToLastMessage();
}

function showMessages(messages) {
    messageList.replaceChildren();
    messages.forEach((message) => showMessage(message));
}