async function sendAccount(account) {
    const response = await sendToApi(LOGIN_PATH, account);

    if (response.status === 401 || response.status === 422) {
        showAccountError("Wrong email or password, or the email is not confirmed yet.");
        return;
    }

    if (!response.ok) {
        throw new Error("Login failed with status " + response.status);
    }

    const tokens = await response.json();
    localStorage.setItem("accessToken", tokens.access_token);
    localStorage.setItem("refreshToken", tokens.refresh_token);
    window.location.href = "index.html";
}