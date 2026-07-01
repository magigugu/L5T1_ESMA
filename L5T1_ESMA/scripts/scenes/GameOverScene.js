class GameOverScene extends Phaser.Scene {
    constructor() {
        super("GameOverScene");
    }

    create() {
        this.cameras.main.setBackgroundColor("#000");

        this.add.text(400, 180, "GAME OVER", {
            fontSize: "64px",
            color: "#ff0000",
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.add.text(400, 280, "Press SPACE to Restart", {
            fontSize: "28px",
            color: "#ffffff"
        }).setOrigin(0.5);

        this.input.keyboard.once("keydown-SPACE", () => {
            this.scene.start("GameScene");
        });
    }
}
