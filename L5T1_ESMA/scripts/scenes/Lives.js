class Lives {
    constructor(scene, totalLives = 3) {
        this.scene = scene;
        this.lives = totalLives;
        this.hearts = [];

        this.createHearts();
    }

    createHearts() {
        for (let i = 0; i < this.lives; i++) {
            const heart = this.scene.add.text(
                50 + (i * 35),
                50,
                "O",
                {
                    fontSize: "28px"
                }
            );

            this.hearts.push(heart);
        }
    }

    loseLife() {
        if (this.lives <= 0) return;

        this.lives--;

        this.hearts[this.lives].setVisible(false);

        return this.lives;
    }

    getLives() {
        return this.lives;
    }

    isDead() {
        return this.lives <= 0;
    }
}