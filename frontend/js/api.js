const API_ADDRESS = "http://127.0.0.1:8000";
const LOGIN_PATH = "/login";
const SIGN_UP_PATH = "/sign_up";

function sendToApi(path, data) {
    return fetch(API_ADDRESS + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
}