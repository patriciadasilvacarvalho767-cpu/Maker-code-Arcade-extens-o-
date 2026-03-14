//% color="#9B59B6" weight=100 icon="\uf11b" block="Game Boy"
namespace gameBoy {

    export const enum SpriteColor {
        //% block="Blue"
        Blue,
        //% block="Green"
        Green,
        //% block="Red"
        Red
    }

    //% block="set %sprite=variables_get(mySprite) to Sprite Color %color"
    //% weight=100
    export function setSpriteColor(sprite: Sprite, color: SpriteColor): void {
        let img = sprite.image
        let w = img.width
        let h = img.height
        let newImg = image.create(w, h)
        for (let x = 0; x < w; x++) {
            for (let y = 0; y < h; y++) {
                let pixel = img.getPixel(x, y)
                if (pixel === 0) { newImg.setPixel(x, y, 0); continue }
                let light = pixel >= 8
                if (color === SpriteColor.Blue) {
                    newImg.setPixel(x, y, light ? 9 : 8)
                } else if (color === SpriteColor.Green) {
                    newImg.setPixel(x, y, light ? 7 : 6)
                } else if (color === SpriteColor.Red) {
                    newImg.setPixel(x, y, light ? 4 : 2)
                }
            }
        }
        sprite.setImage(newImg)
    }
}
