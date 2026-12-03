namespace SpriteKind {
    export const Ball = SpriteKind.create()
    export const wall = SpriteKind.create()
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
sprites.onOverlap(SpriteKind.Player, SpriteKind.wall, function (sprite, otherSprite) {
	
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.gameOver(false)
})
let pacMan: Sprite = null
scene.setBackgroundImage(assets.image`xmasTreeMap`)
let walls = sprites.create(assets.image`spriteXmasTree`, SpriteKind.wall)
music.play(music.createSong(assets.song`jingleBells`), music.PlaybackMode.LoopingInBackground)
pacMan = sprites.create(assets.image`pacMan`, SpriteKind.Player)
let snowGhost = sprites.create(assets.image`snowGhost`, SpriteKind.Enemy)
snowGhost.setPosition(25, 25)
pacMan.setStayInScreen(true)
snowGhost.setStayInScreen(true)
game.onUpdateInterval(1000, function () {
    if (Math.abs(pacMan.x - snowGhost.x) < Math.abs(pacMan.y - snowGhost.y)) {
        if (snowGhost.y > pacMan.y) {
            snowGhost.vy = -35
            snowGhost.vx = 0
        } else {
            snowGhost.vy = 35
            snowGhost.vx = 0
        }
    } else {
        if (snowGhost.x < pacMan.x) {
            snowGhost.vx = 35
            snowGhost.vy = 0
        } else {
            snowGhost.vx = -35
            snowGhost.vy = 0
        }
    }
})
