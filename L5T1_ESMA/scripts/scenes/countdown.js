class CountdownTimer {
    constructor(scene, startTime = 60) {
        this.scene = scene;
        this.timeLeft = startTime;

        // Display timer
        this.timerText = scene.add.text(20, 20,
            `Time: ${this.timeLeft}`,
            {
                fontSize: '20px',
                fill: 'white',
                fontStyle: 'bold'
            }
        );

        // Countdown event
        this.timerEvent = scene.time.addEvent({
            delay: 1000,
            callback: this.tick,
            callbackScope: this,
            loop: true
        });
    }

    tick() {
        this.timeLeft--;

        this.timerText.setText(`Time: ${this.timeLeft}`);

        if (this.timeLeft <= 0) {
            this.timerEvent.remove(false);
            this.scene.gameOver(500,200, "Game over!").setScale(3);
        }
    }

    stop() {
        if (this.timerEvent) {
            this.timerEvent.remove(false);
        }
    }
}