namespace SpriteKind {
    export const Ball = SpriteKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    pacMan.setVelocity(0, -50)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    pacMan.setVelocity(-50, 0)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    pacMan.setVelocity(50, 0)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    pacMan.setVelocity(0, 50)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.gameOver(false)
})
let pacMan: Sprite = null
scene.setBackgroundImage(assets.image`xmasTreeMap`)
music.play(music.createSong(assets.song`jingleBells`), music.PlaybackMode.LoopingInBackground)
pacMan = sprites.create(assets.image`pacMan`, SpriteKind.Player)
let snowGhost = sprites.create(assets.image`snowGhost`, SpriteKind.Enemy)
snowGhost.setPosition(25, 25)
game.onUpdate(function () {
    snowGhost.setVelocity(0, 0)
    if (snowGhost.x < pacMan.x) {
        snowGhost.vx = 40
    } else {
        snowGhost.vx = -40
    }
})
