const loginDialog = document.getElementById("loginDialog");
const registerDialog = document.getElementById("registerDialog");
const openLoginButton = document.getElementById("openLoginButton");
const openRegisterButton = document.getElementById("openRegisterButton");
const switchToLoginButton = document.getElementById("switchToLoginButton");
const switchToRegisterButton = document.getElementById("switchToRegisterButton");
const closeLoginButton = document.getElementById("closeLoginButton");
const closeRegisterButton = document.getElementById("closeRegisterButton");

function openLoginDialog() {
    registerDialog.close();
    loginDialog.showModal();
}

function openRegisterDialog() {
    loginDialog.close();
    registerDialog.showModal();
}

openLoginButton.addEventListener("click", openLoginDialog);
openRegisterButton.addEventListener("click", openRegisterDialog);
switchToLoginButton.addEventListener("click", openLoginDialog);
switchToRegisterButton.addEventListener("click", openRegisterDialog);
closeLoginButton.addEventListener("click", () => loginDialog.close());
closeRegisterButton.addEventListener("click", () => registerDialog.close());