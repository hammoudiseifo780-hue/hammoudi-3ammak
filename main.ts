input.onLogoEvent(TouchButtonEvent.Touched, function () {
    for (let index = 0; index < 4; index++) {
        music.setVolume(255)
        music.play(music.stringPlayable("G - B C - D D C ", 204), music.PlaybackMode.UntilDone)
    }
})
basic.showString("Hello!")
music.play(music.createSoundExpression(WaveShape.Noise, 3348, 2425, 255, 255, 5000, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
