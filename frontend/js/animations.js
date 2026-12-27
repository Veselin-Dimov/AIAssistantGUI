const isMotionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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