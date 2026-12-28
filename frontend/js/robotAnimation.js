const ROBOT_LAST_FRAME = 94;
const robotAnimation = createAnimation("robotAnimationContainer", "robot.json", false);

function startRobotAnimation() {
    robotAnimation.playSegments([0, ROBOT_LAST_FRAME], true);
}

function turnRobotAnimation() {
    robotAnimation.setDirection(-robotAnimation.playDirection);
    robotAnimation.play();
}

if (!isMotionReduced) {
    robotAnimation.addEventListener("DOMLoaded", startRobotAnimation);
    robotAnimation.addEventListener("complete", turnRobotAnimation);
}