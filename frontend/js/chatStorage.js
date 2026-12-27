function readList(listName) {
    return JSON.parse(localStorage.getItem(listName)) || [];
}

function saveList(listName, list) {
    localStorage.setItem(listName, JSON.stringify(list));
}

function getChats() {
    return readList("chats");
}

function addChat(newChat) {
    const chats = getChats();

    chats.unshift(newChat);
    saveList("chats", chats);
}

function renameChat(chatId, newTitle) {
    const chats = getChats();
    const renamedChat = chats.find((chat) => chat.chat_id === chatId);

    renamedChat.title = newTitle;
    saveList("chats", chats);
}

function deleteChat(chatId) {
    const remainingChats = getChats().filter((chat) => chat.chat_id !== chatId);
    const remainingMessages = readList("messages").filter((message) => message.chat_id !== chatId);

    saveList("chats", remainingChats);
    saveList("messages", remainingMessages);
}

function getMessages(chatId) {
    return readList("messages").filter((message) => message.chat_id === chatId);
}

function addMessage(newMessage) {
    const messages = readList("messages");

    messages.push(newMessage);
    saveList("messages", messages);
}