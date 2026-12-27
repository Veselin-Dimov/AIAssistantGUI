const chatList = document.getElementById("chatList");
const chatListEmpty = document.getElementById("chatListEmpty");
const chatTitle = document.getElementById("chatTitle");
const newChatButton = document.getElementById("newChatButton");
const MAX_TITLE_LENGTH = 60;

let currentChatId = null;

function createChat(firstQuestion) {
    const newChat = {
        chat_id: String(Date.now()),
        title: firstQuestion.slice(0, MAX_TITLE_LENGTH),
        created_at: new Date().toISOString()
    };

    addChat(newChat);
    currentChatId = newChat.chat_id;
}

function openChat(chatId) {
    currentChatId = chatId;
    showCurrentChat();
}

function startNewChat() {
    currentChatId = null;
    showCurrentChat();
    questionInput.focus();
}

function createActionButton(symbol, label, action) {
    const actionButton = document.createElement("button");

    actionButton.type = "button";
    actionButton.classList.add("icon-button", "chat-action");
    actionButton.textContent = symbol;
    actionButton.title = label;
    actionButton.setAttribute("aria-label", label);
    actionButton.addEventListener("click", action);
    return actionButton;
}

function createChatItem(chat) {
    const chatItem = document.createElement("li");
    const chatButton = document.createElement("button");

    chatButton.type = "button";
    chatButton.classList.add("chat-button");
    chatButton.textContent = chat.title;
    chatButton.addEventListener("click", () => openChat(chat.chat_id));

    chatItem.classList.add("chat-item");

    if (chat.chat_id === currentChatId) {
        chatItem.classList.add("open-chat");
    }

    chatItem.append(
        chatButton,
        createActionButton("✎", "Rename chat", () => openRenameDialog(chat)),
        createActionButton("×", "Delete chat", () => openDeleteDialog(chat))
    );
    return chatItem;
}

function showChatList(chats) {
    chatListEmpty.hidden = chats.length > 0;
    chatList.replaceChildren();
    chats.forEach((chat) => chatList.append(createChatItem(chat)));
}

function showCurrentChat() {
    const chats = getChats();
    const currentChat = chats.find((chat) => chat.chat_id === currentChatId);

    if (currentChat === undefined) {
        currentChatId = null;
        document.body.classList.add("new-chat");
        chatTitle.textContent = "";
        showMessages([]);
    } else {
        document.body.classList.remove("new-chat");
        chatTitle.textContent = currentChat.title;
        showMessages(getMessages(currentChatId));
    }

    showChatList(chats);
}

newChatButton.addEventListener("click", startNewChat);
showCurrentChat();