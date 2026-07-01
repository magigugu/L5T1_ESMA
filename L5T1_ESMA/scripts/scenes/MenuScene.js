class MenuScene extends Phaser.Scene {
    constructor() {
        super("MenuScene");
    }

    preload() {
        //this.load.audio('bg-sound', '/assets/sounds/bgMusic.wav');
        this.load.image('bg', '/assets/images/sky.png')
        this.load.image('player', '/assets/images/kyle.png');
    }

    create() {
        //this.bgM = this.sound.add('bg-sound', {volume: 0.4, loop: true });
        //this.bgM.play();

        this.add.text(20,10,"KYLE ESMA").setOrigin(0,0); 
        this.add.image(0,0,'player').setOrigin(0,0);
        this.add.image(0,0,'bg').setOrigin(0,0);

        let playText = this.add.text(100,60,"Play Game").setOrigin(0,0).setScale(2,2);
        playText.setInteractive({useHandCursor: true});
        playText.on("pointerdown", () => this.playGame());

        let quitText = this.add.text(100,100,"Quit").setOrigin(0,0).setScale(2,2);
        quitText.setInteractive({useHandCursor: true});
        quitText.on("pointerdown", () => this.quit());
    }

    playGame() {
        this.scene.start('GameScene');
    }

    quit() {
        alert("You have quit the game.");
    }
}

