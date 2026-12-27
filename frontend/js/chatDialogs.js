const renameDialog = document.getElementById("renameDialog");
const renameForm = document.getElementById("renameForm");
const renameInput = document.getElementById("renameInput");
const cancelRenameButton = document.getElementById("cancelRenameButton");
const deleteDialog = document.getElementById("deleteDialog");
const deleteForm = document.getElementById("deleteForm");
const deletedChatTitle = document.getElementById("deletedChatTitle");
const cancelDeleteButton = document.getElementById("cancelDeleteButton");

let selectedChatId = null;

function openRenameDialog(chat) {
    selectedChatId = chat.chat_id;
    renameInput.value = chat.title;
    renameDialog.showModal();
    renameInput.select();
}

function saveNewTitle(event) {
    const newTitle = renameInput.value.trim();

    if (newTitle === "") {
        event.preventDefault();
        return;
    }

    renameChat(selectedChatId, newTitle);
    showCurrentChat();
}

function openDeleteDialog(chat) {
    selectedChatId = chat.chat_id;
    deletedChatTitle.textContent = chat.title;
    deleteDialog.showModal();
}

function deleteSelectedChat() {
    deleteChat(selectedChatId);
    showCurrentChat();
}

renameForm.addEventListener("submit", saveNewTitle);
cancelRenameButton.addEventListener("click", () => renameDialog.close());
deleteForm.addEventListener("submit", deleteSelectedChat);
cancelDeleteButton.addEventListener("click", () => deleteDialog.close());