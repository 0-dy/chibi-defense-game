class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        setupAssets(this);

        this.gameState = {
            gold: 300,
            health: 20,
            wave: 1,
            score: 0,
            toSpawn: -1,
            over: false
        };
        this.waveEnding = false;

        this.path = new Phaser.Curves.Path(0, 150);
        this.path.lineTo(400, 150);
        this.path.lineTo(400, 450);
        this.path.lineTo(800, 450);
        this.path.lineTo(800, 150);
        this.path.lineTo(1200, 150);
        this.pathLength = this.path.getLength();

        const g = this.add.graphics();
        g.lineStyle(60, 0xC9A66B, 1);
        this.path.draw(g);

        this.enemies = [];
        this.towers = [];
        this.projectiles = [];

        this.createUI();

        this.input.on('pointerdown', (pointer) => this.placeTower(pointer.worldX, pointer.worldY));

        this.time.delayedCall(1500, () => this.spawnWave());
    }

    createUI() {
        this.add.rectangle(600, 30, 1200, 60, 0x222222).setDepth(10);
        const style = (color) => ({ fontSize: '26px', color, fontStyle: 'bold' });
        this.goldText = this.add.text(30, 15, '', style('#FFD700')).setDepth(11);
        this.healthText = this.add.text(330, 15, '', style('#FF6B6B')).setDepth(11);
        this.waveText = this.add.text(650, 15, '', style('#4ECDC4')).setDepth(11);
        this.scoreText = this.add.text(930, 15, '', style('#95E1D3')).setDepth(11);
        this.updateUI();

        this.guideText = this.add.text(600, 560, '',
            { fontSize: '24px', color: '#FFFFFF', backgroundColor: '#000000aa', padding: { x: 12, y: 6 } })
            .setOrigin(0.5).setDepth(11);
        this.showGuide();
    }

    showGuide() {
        this.guideText.setText('빈 곳을 터치해서 마법소녀 배치 (100 골드)');
    }

    updateUI() {
        this.goldText.setText(`💰 ${this.gameState.gold}`);
        this.healthText.setText(`❤️ ${this.gameState.health}`);
        this.waveText.setText(`🌊 웨이브 ${this.gameState.wave}`);
        this.scoreText.setText(`⭐ ${this.gameState.score}`);
    }

    spawnWave() {
        const count = 4 + this.gameState.wave * 2;
        this.gameState.toSpawn = count;
        for (let i = 0; i < count; i++) {
            this.time.delayedCall(i * 700, () => this.spawnEnemy());
        }
    }

    spawnEnemy() {
        if (this.gameState.over) return;
        const enemy = this.add.image(0, 150, 'enemy').setScale(1.5).setDepth(5);
        enemy.dist = 0;
        enemy.speed = 90 + this.gameState.wave * 8;
        enemy.hp = 1 + Math.floor(this.gameState.wave / 2);
        this.enemies.push(enemy);
        this.gameState.toSpawn--;
    }

    isOnPath(x, y) {
        const p = new Phaser.Math.Vector2();
        for (let t = 0; t <= 1; t += 0.005) {
            this.path.getPoint(t, p);
            if (Phaser.Math.Distance.Between(x, y, p.x, p.y) < 45) return true;
        }
        return false;
    }

    placeTower(x, y) {
        if (this.gameState.over || y < 70) return;
        const cost = 100;
        if (this.gameState.gold < cost) return this.flash('골드가 부족해요!');
        if (this.isOnPath(x, y)) return this.flash('길 위에는 놓을 수 없어요!');
        if (this.towers.some(t => Phaser.Math.Distance.Between(x, y, t.x, t.y) < 50)) return;

        const tower = this.add.image(x, y, 'tower').setScale(1.6).setDepth(3);
        tower.range = 170;
        tower.fireRate = 600;
        tower.lastFired = 0;
        this.towers.push(tower);

        this.gameState.gold -= cost;
        this.updateUI();

        const range = this.add.circle(x, y, tower.range, 0xFFFFFF, 0.15).setDepth(2);
        this.time.delayedCall(600, () => range.destroy());
    }

    flash(msg) {
        this.guideText.setText(msg);
        this.time.delayedCall(1200, () => this.showGuide());
    }

    update(time, delta) {
        if (this.gameState.over) return;
        const dt = delta / 1000;
        const p = new Phaser.Math.Vector2();

        for (const e of this.enemies) {
            e.dist += e.speed * dt;
            if (e.dist >= this.pathLength) {
                e.dead = true;
                this.gameState.health--;
                this.updateUI();
                if (this.gameState.health <= 0) return this.gameOver();
                continue;
            }
            this.path.getPoint(e.dist / this.pathLength, p);
            e.setPosition(p.x, p.y);
        }

        for (const t of this.towers) {
            if (time - t.lastFired < t.fireRate) continue;
            const target = this.enemies.find(e => !e.dead &&
                Phaser.Math.Distance.Between(t.x, t.y, e.x, e.y) < t.range);
            if (target) {
                const proj = this.add.image(t.x, t.y - 20, 'projectile').setScale(1.5).setDepth(4);
                proj.target = target;
                this.projectiles.push(proj);
                t.lastFired = time;
            }
        }

        for (const pr of this.projectiles) {
            const tg = pr.target;
            if (tg.dead) { pr.dead = true; continue; }
            const ang = Phaser.Math.Angle.Between(pr.x, pr.y, tg.x, tg.y);
            pr.x += Math.cos(ang) * 500 * dt;
            pr.y += Math.sin(ang) * 500 * dt;
            pr.rotation += 10 * dt;
            if (Phaser.Math.Distance.Between(pr.x, pr.y, tg.x, tg.y) < 18) {
                pr.dead = true;
                tg.hp--;
                if (tg.hp <= 0) {
                    tg.dead = true;
                    this.gameState.gold += 25;
                    this.gameState.score += 10;
                    this.updateUI();
                }
            }
        }

        this.enemies = this.enemies.filter(e => { if (e.dead) e.destroy(); return !e.dead; });
        this.projectiles = this.projectiles.filter(pr => { if (pr.dead) pr.destroy(); return !pr.dead; });

        if (this.gameState.toSpawn === 0 && this.enemies.length === 0 && !this.waveEnding) {
            this.waveEnding = true;
            this.time.delayedCall(2000, () => {
                this.waveEnding = false;
                this.gameState.wave++;
                this.gameState.gold += 100;
                this.updateUI();
                this.spawnWave();
            });
        }
    }

    gameOver() {
        this.gameState.over = true;
        this.add.rectangle(600, 300, 1200, 600, 0x000000, 0.6).setDepth(19);
        this.add.text(600, 260, `게임 오버!\n최종 점수: ${this.gameState.score}`,
            { fontSize: '48px', color: '#FF6B6B', align: 'center', fontStyle: 'bold' })
            .setOrigin(0.5).setDepth(20);
        this.add.text(600, 380, '터치해서 다시 시작', { fontSize: '28px', color: '#FFFFFF' })
            .setOrigin(0.5).setDepth(20);
        this.time.delayedCall(500, () => this.input.once('pointerdown', () => this.scene.restart()));
    }
}

const config = {
    type: Phaser.AUTO,
    width: 1200,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#7EC850',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: GameScene
};

const game = new Phaser.Game(config);
