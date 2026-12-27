const EMAIL_LAST_FRAME = 60;
const isMotionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const confirmEmailDialog = document.getElementById("confirmEmailDialog");

function createAnimation(containerId, fileName, isLooped) {
    return lottie.loadAnimation({
        container: document.getElementById(containerId),
        renderer: "svg",
        loop: isLooped,
        autoplay: false,
        path: "animations/" + fileName,
        rendererSettings: { preserveAspectRatio: "xMidYMid slice" }
    });
}

const startAnimation = createAnimation("startAnimationContainer", "start.json", true);
const emailAnimation = createAnimation("emailAnimationContainer", "email.json", false);

function openConfirmEmailDialog() {
    confirmEmailDialog.showModal();

    if (isMotionReduced) {
        emailAnimation.goToAndStop(EMAIL_LAST_FRAME, true);
    } else {
        emailAnimation.playSegments([0, EMAIL_LAST_FRAME], true);
    }
}

if (!isMotionReduced) {
    startAnimation.play();
}