const EMAIL_LAST_FRAME = 60;
const confirmEmailDialog = document.getElementById("confirmEmailDialog");
const emailAnimation = createAnimation("emailAnimationContainer", "email.json", false);

function openConfirmEmailDialog() {
    confirmEmailDialog.showModal();

    if (isMotionReduced) {
        emailAnimation.goToAndStop(EMAIL_LAST_FRAME, true);
    } else {
        emailAnimation.playSegments([0, EMAIL_LAST_FRAME], true);
    }
}