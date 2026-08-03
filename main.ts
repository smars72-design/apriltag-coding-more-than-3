function spinAround () {
    robotbit.MotorRun(robotbit.Motors.M1A, 255)
    robotbit.MotorRun(robotbit.Motors.M1B, -255)
    robotbit.MotorRun(robotbit.Motors.M2A, 255)
    robotbit.MotorRun(robotbit.Motors.M2B, 255)
    basic.pause(2000)
    robotbit.MotorStopAll()
}
huskylens.initI2c()
huskylens.forgetLearn()
huskylens.initMode(protocolAlgorithm.ALGORITHM_TAG_RECOGNITION)
basic.showIcon(IconNames.Yes)
let pressCount = 1
basic.forever(function () {
    huskylens.request()
    if (huskylens.isAppear(1, HUSKYLENSResultType_t.HUSKYLENSResultBlock)) {
        robotbit.rgb().showColor(neopixel.colors(NeoPixelColors.Green))
        music.play(music.stringPlayable("C5 B B C5 F A C5 B ", 120), music.PlaybackMode.UntilDone)
    } else if (huskylens.isAppear(2, HUSKYLENSResultType_t.HUSKYLENSResultBlock)) {
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.UntilDone)
        spinAround()
    } else if (huskylens.isAppear(3, HUSKYLENSResultType_t.HUSKYLENSResultBlock)) {
        basic.showIcon(IconNames.Heart)
        robotbit.rgb().showColor(neopixel.colors(NeoPixelColors.Indigo))
    }
})
