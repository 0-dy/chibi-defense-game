const config = {
    type: Phaser.AUTO,
    width: 1200,
    height: 600,
    parent: 'game-container',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: GameScene
};

const game = new Phaser.Game(config);

class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        // 에셋 셋업 (치비 캐릭터)
        setupAssets(this);

        // 게임 상태
        this.gameState = {
            gold: 500,
            health: 20,
            wave: 1,
            enemiesSpawned: 0,
            maxEnemiesPerWave: 5,
            score: 0
        };

        // 경로 정의 (적이 따라올 길)
        this.path = new Phaser.Curves.Path(100, 150);
        this.path.lineTo(400, 150);
        this.path.lineTo(400, 400);
        this.path.lineTo(800, 400);
        this.path.lineTo(800, 150);
        this.path.lineTo(1100, 150);

        // 경로 그리기 (시각화)
        this.drawPath();

        // 그룹 생성
        this.enemies = this.physics.add.group();
        this.towers = this.physics.add.group();
        this.projectiles = this.physics.add.group();

        // UI 생성
        this.createUI();

        // 클릭 이벤트 (타워 배치)
        this.input.on('pointerdown', (pointer) => {
            this.placeTower(pointer.x, pointer.y);
        });

        // 웨이브 시작
        this.time.delayedCall(1000, () => this.spawnWave());

        // 게임 루프
        this.time.addEvent({
            delay: 100,
            callback: () => this.updateTowerAttack(),
            loop: true
        });
    }

    drawPath() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.lineStyle(50, 0x8B7355, 1);
        this.path.draw(graphics);
        graphics.generateTexture('path', 1200, 600);
        graphics.destroy();

        this.add.image(0, 0, 'path').setOrigin(0, 0);
    }

    createUI() {
        // 배경
        this.add.rectangle(600, 30, 1200, 60, 0x222222).setDepth(10);

        // 텍스트
        this.goldText = this.add.text(50, 15, `💰 Gold: ${this.gameState.gold}`,
            { fontSize: '20px', fill: '#FFD700', fontStyle: 'bold' }).setDepth(11);
        this.healthText = this.add.text(350, 15, `❤️ Health: ${this.gameState.health}`,
            { fontSize: '20px', fill: '#FF6B6B', fontStyle: 'bold' }).setDepth(11);
        this.waveText = this.add.text(700, 15, `🌊 Wave: ${this.gameState.wave}`,
            { fontSize: '20px', fill: '#4ECDC4', fontStyle: 'bold' }).setDepth(11);
        this.scoreText = this.add.text(1000, 15, `📊 Score: ${this.gameState.score}`,
            { fontSize: '20px', fill: '#95E1D3', fontStyle: 'bold' }).setDepth(11);

        // 타워 배치 가이드
        this.guideText = this.add.text(600, 300, '마우스 클릭으로 타워 배치 (비용: 100 gold)',
            { fontSize: '16px', fill: '#FFFFFF', align: 'center',
              backgroundColor: '#000000', padding: { x: 10, y: 5 } }).setDepth(5);
        this.guideText.setX(600 - this.guideText.width / 2);
    }

    updateUI() {
        this.goldText.setText(`💰 Gold: ${this.gameState.gold}`);
        this.healthText.setText(`❤️ Health: ${this.gameState.health}`);
        this.waveText.setText(`🌊 Wave: ${this.gameState.wave}`);
        this.scoreText.setText(`📊 Score: ${this.gameState.score}`);
    }

    spawnWave() {
        for (let i = 0; i < this.gameState.maxEnemiesPerWave; i++) {
            this.time.delayedCall(i * 500, () => this.spawnEnemy());
        }
    }

    spawnEnemy() {
        const enemy = this.add.sprite(0, 0, 'enemy');

        enemy.setData('health', 1);
        enemy.setData('speed', 150);
        enemy.setDepth(5);

        const follower = { t: 0, vec: new Phaser.Math.Vector2() };
        this.tweens.timeline({
            tweens: [
                {
                    targets: follower,
                    t: 1,
                    duration: 8000,
                    ease: 'Linear',
                    onUpdate: () => {
                        this.path.getPoint(follower.t, follower.vec);
                        enemy.setX(follower.vec.x);
                        enemy.setY(follower.vec.y);
                    },
                    onComplete: () => {
                        this.gameState.health -= 1;
                        this.updateUI();
                        enemy.destroy();

                        if (this.gameState.health <= 0) {
                            this.gameOver();
                        }

                        if (this.enemies.children.entries.length === 0 &&
                            this.gameState.enemiesSpawned >= this.gameState.maxEnemiesPerWave) {
                            this.nextWave();
                        }
                    }
                }
            ]
        });

        enemy.setData('follower', follower);
        this.enemies.add(enemy);
        this.gameState.enemiesSpawned++;
    }

    placeTower(x, y) {
        const cost = 100;

        // UI 영역 제외
        if (y < 60) return;

        // 비용 체크
        if (this.gameState.gold < cost) {
            console.log('Gold 부족!');
            return;
        }

        // 타워 생성 (치비 마법사)
        const tower = this.add.sprite(x, y, 'tower');

        tower.setData('range', 150);
        tower.setData('damage', 1);
        tower.setData('fireRate', 500);
        tower.setData('lastFired', 0);
        tower.setDepth(3);

        this.towers.add(tower);

        // 비용 차감
        this.gameState.gold -= cost;
        this.updateUI();

        // 범위 표시
        const range = this.add.circle(x, y, tower.getData('range'), 0x00FF00, 0.1);
        range.setDepth(2);
        this.time.delayedCall(500, () => range.destroy());
    }

    updateTowerAttack() {
        const now = this.time.now;

        this.towers.children.entries.forEach(tower => {
            const lastFired = tower.getData('lastFired');
            const fireRate = tower.getData('fireRate');

            if (now - lastFired < fireRate) return;

            // 범위 내 적 찾기
            const enemies = this.enemies.children.entries;
            let target = null;

            for (let enemy of enemies) {
                const distance = Phaser.Math.Distance.Between(
                    tower.x, tower.y, enemy.x, enemy.y
                );

                if (distance < tower.getData('range')) {
                    target = enemy;
                    break;
                }
            }

            if (target) {
                // 공격
                this.fireProjectile(tower, target);
                tower.setData('lastFired', now);
            }
        });
    }

    fireProjectile(tower, target) {
        const projectile = this.add.sprite(tower.x, tower.y, 'projectile');

        projectile.setData('damage', tower.getData('damage'));
        projectile.setDepth(4);

        this.physics.moveTo(projectile, target.x, target.y, 300);

        // 충돌 체크
        const checkCollision = () => {
            if (Phaser.Math.Distance.Between(projectile.x, projectile.y, target.x, target.y) < 15) {
                target.setData('health', target.getData('health') - projectile.getData('damage'));

                if (target.getData('health') <= 0) {
                    this.gameState.gold += 50;
                    this.gameState.score += 10;
                    this.updateUI();
                    target.destroy();
                }

                projectile.destroy();
                clearInterval(collision);
            }

            if (projectile.active === false) {
                clearInterval(collision);
            }
        };

        const collision = setInterval(checkCollision, 50);

        // 화면 밖으로 나가면 제거
        this.physics.world.on('worldbounds', () => {
            if (!projectile.active) return;
            projectile.destroy();
        });
    }

    nextWave() {
        this.gameState.wave += 1;
        this.gameState.maxEnemiesPerWave += 2;
        this.gameState.enemiesSpawned = 0;
        this.gameState.gold += 100;
        this.updateUI();

        this.time.delayedCall(2000, () => this.spawnWave());
    }

    gameOver() {
        this.physics.pause();
        this.add.text(600, 300, `게임 오버!\n최종 점수: ${this.gameState.score}`,
            { fontSize: '40px', fill: '#FF0000', align: 'center' })
            .setOrigin(0.5)
            .setDepth(20);
    }
}
