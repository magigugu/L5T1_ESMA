let platforms;
let player;
let cursors;
let stars;
let bombs;
let starsCollected = 0;
let starsText;
let gameOverText;
let countdown;
let currentColorIndex = 0;
let lives;

const rainbowColors = [
    0xff0000, // Red
    0xff7f00, // Orange
    0xffff00, // Yellow
    0x00ff00, // Green
    0x0000ff, // Blue
    0x4b0082, // Indigo
    0x8f00ff  // Violet
];

class GameScene extends Phaser.Scene {
    constructor() {
        super("GameScene");
    }

    preload() {

        this.load.image('player', '/assets/images/kyle.png');
        this.load.image('star', '/assets/images/star.png');
        this.load.image('bomb', '/assets/images/bomb.png');
        this.load.image('bg', '/assets/images/sky.png');
        this.load.image('ground', '/assets/images/platform.png');
        
        this.load.audio('star-sound', '/assets/sounds/starSound.wav');
        this.load.audio('boom-sound', '/assets/sounds/boomSound.wav');
        this.load.audio('bg-sound', '/assets/sounds/bgMusic.wav');

    }
    

    create() {

        //sounds
        this.starSou = this.sound.add('star-sound');
        this.boomS = this.sound.add('boom-sound');
        this.bgM = this.sound.add('bg-sound', {volume: 0.4, loop: true });
        this.bgM.play();

        starsCollected = 0;
        currentColorIndex = 0;

        // Background
        this.add.image(0,0,'bg').setScale(50,50);

        // Platforms
        platforms = this.physics.add.staticGroup();
        platforms.create(400, 568, 'ground').setScale(2).refreshBody();
        platforms.create(800, 568, 'ground').setScale(2).refreshBody();
        platforms.create(780, 500, 'ground'); 
        platforms.create(1000, 250, 'ground');
        platforms.create(200, 300, 'ground');

        // Player
        player = this.physics.add.sprite(100, 450, 'player');
        player.setScale(0.10);
        player.setBounce(0.2);
        player.setCollideWorldBounds(true);
        player.body.setGravityY(300);

        // Stars Group
        stars = this.physics.add.group();
        this.spawnStar();
        this.spawnStar();
        this.spawnStar();
        this.spawnStar();

        // Bombs Group
        bombs = this.physics.add.group();
        const bomb = bombs.create(500, 100, 'bomb');
        bomb.setScale(0.10);
        bomb.setBounce(1);
        bomb.setCollideWorldBounds(true);
        bomb.setVelocity(150, 200);

        // UI
        starsText = this.add.text( window.innerWidth - 520, 20,
            'Stars Collected: 0',
            {
                lineSpacing:500,
                fontSize: '20px',
                fill: 'black',
                fontStyle: 'bold'
            }
        );

        gameOverText = this.add.text(window.innerWidth / 2, window.innerHeight / 2, '',
            {
                fontSize: '48px',
                fill: '#ff0000',
                fontStyle: 'bold'
            }
        ).setOrigin(0.5);

        // Keyboard Input
        cursors = this.input.keyboard.createCursorKeys();

        // Collisions
        this.physics.add.collider(player, platforms);
        this.physics.add.collider(stars, platforms);
        this.physics.add.collider(bombs, platforms);

        // Overlaps
        this.physics.add.overlap(player, stars, this.collectStar, null, this);
        this.physics.add.collider(player, bombs, this.hitBomb, null, this);
        
        // Start countdown
        countdown = new CountdownTimer(this, 60);
        lives = new Lives(this, 3);
    }

    gameOver(message = "GAME OVER") {
        if(this.bgM){ this.bgM.stop(); }
        // Stop player movement
        player.setVelocity(0, 0);
        player.disableBody(true, true);

        // Stop physics
        this.physics.pause();

        // Stop the countdown if it exists
        if (countdown) {
            countdown.stop();
        }

    // Show Game Over text
    gameOverText.setText(message);
    gameOverText.setVisible(true);

    // Wait 3 seconds then go to GameOverScene
    this.time.delayedCall(3000, () => {
        this.scene.start("GameOverScene");
    });
    }
    

    spawnStar() {
        const randomX = Phaser.Math.Between(50, 750);

        const star = stars.create(randomX, 0, 'star');

        star.setScale(0.10);
        star.setBounce(0.6);
        star.setCollideWorldBounds(true);
        star.setVelocity(
            Phaser.Math.Between(-100, 100),
            20
        );
    }

    collectStar(playerObject, starObject) {
        this.starSou.play();
        starObject.destroy();
        starsCollected++;
        starsText.setText(`Stars Collected: ${starsCollected}`);

    if (starsCollected >= 20) {
        this.scene.start("WinScene");
        return;
    }

    player.setTint(rainbowColors[currentColorIndex]);
    currentColorIndex++;

    if (currentColorIndex >= rainbowColors.length) {
        currentColorIndex = 0;
    }
    // Increase player size every 5 stars
    if (starsCollected % 5 === 0) {
        player.setScale(player.scaleX * 1.10);
    }
    this.spawnStar();
}

    hitBomb(playerObject, bombObject) {
        this.boomS.play();

    bombObject.destroy();
    for (let i = 0; i < 2; i++) {
        const bomb = bombs.create(
            Phaser.Math.Between(50, 750),
            0,
            'bomb'
        );

        bomb.setScale(0.10);
        bomb.setBounce(1);
        bomb.setCollideWorldBounds(true);
        bomb.setVelocity(
            Phaser.Math.Between(-200, 200),
            Phaser.Math.Between(150, 250)
        );
    }

    lives.loseLife();

    if (lives.isDead()) {
        this.gameOver(500,200,"GAME OVER!").setScale(3);
    } else {
        // Respawn player
        player.setPosition(100, 450);
        player.setVelocity(0, 0);
    }
}


    update() {
        // Prevent movement after game over
        if (!player.active) {
            return;
        }

        // Horizontal movement
        if (cursors.left.isDown) {
            player.setVelocityX(-160);
        }
        else if (cursors.right.isDown) {
            player.setVelocityX(160);
        }
        else {
            player.setVelocityX(0);
        }

        // Jump
        if (cursors.up.isDown && player.body.touching.down) {
            player.setVelocityY(-330);
        }
    }}
