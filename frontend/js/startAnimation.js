const startAnimation = createAnimation("startAnimationContainer", "start.json", true);

if (!isMotionReduced) {
    startAnimation.play();
}