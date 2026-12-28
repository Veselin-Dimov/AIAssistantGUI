async function sendAccount(account) {
    const response = await sendToApi(SIGN_UP_PATH, account);

    if (response.status === 400 || response.status === 422) {
        showAccountError("The account was not created. Try another email or password.");
        return;
    }

    if (!response.ok) {
        throw new Error("Sign up failed with status " + response.status);
    }

    openConfirmEmailDialog();
}

function openLoginPage() {
    window.location.href = "login.html";
}

confirmEmailDialog.addEventListener("close", openLoginPage);