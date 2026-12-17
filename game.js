const FIELD_BOTTOM = 505;
const BAR_TOP = 520;
const WAYPOINTS = [[0, 150], [400, 150], [400, 450], [800, 450], [800, 150], [1110, 150]];

class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    preload() {
        preloadAssets(this);
    }

    create() {
        this.gameState = { gold: 250, health: 20, wave: 0, score: 0, toSpawn: -1, over: false };
        this.waveEnding = false;
        this.selected = 0;
        this.paused = false;
        this.speed = 1;
        this.vt = 0;
        this.tmpVec = new Phaser.Math.Vector2();

        this.path = new Phaser.Curves.Path(WAYPOINTS[0][0], WAYPOINTS[0][1]);
        WAYPOINTS.slice(1).forEach(([x, y]) => this.path.lineTo(x, y));
        this.pathLength = this.path.getLength();
        this.pathSamples = this.path.getSpacedPoints(200);

        makeFxTextures(this);
        bakeBackground(this, WAYPOINTS);
        this.add.image(1130, 158, 'school').setScale(0.42).setDepth(2);

        this.enemies = [];
        this.towers = [];
        this.projectiles = [];
        this.projPool = [];
        this.popPool = [];
        this.hpBars = this.add.graphics().setDepth(15);

        this.createFx();
        this.createUI();
        this.createCards();

        this.ghost = this.add.image(0, 0, 'tower_apprentice').setScale(0.42).setAlpha(0.7).setDepth(8).setVisible(false);
        this.ghostRange = this.add.graphics().setDepth(7);
        this.input.on('pointerdown', (p) => this.onDown(p));
        this.input.on('pointermove', (p) => { if (this.dragging) this.updateDrag(p); });
        this.input.on('pointerup', (p) => this.endDrag(p));
        this.input.on('pointerupoutside', () => this.cancelDrag());

        const autoPause = () => { if (!this.paused && !this.gameState.over) this.setPaused(true); };
        this.game.events.on('blur', autoPause);
        this.game.events.on('hidden', autoPause);
        this.events.once('shutdown', () => {
            this.game.events.off('blur', autoPause);
            this.game.events.off('hidden', autoPause);
        });

        this.time.delayedCall(1500, () => this.startNextWave());
    }

    // ---------- 이펙트 ----------
    createFx() {
        this.petals = this.add.particles(0, 0, 'petal', {
            x: { min: -50, max: 1150 }, y: -10,
            lifespan: 9000, speedX: { min: 20, max: 50 }, speedY: { min: 35, max: 60 },
            rotate: { start: 0, end: 360 }, scale: { min: 0.8, max: 1.4 }, alpha: { start: 0.9, end: 0.4 },
            frequency: 450, maxParticles: 40
        }).setDepth(14);

        this.trailFx = this.add.particles(0, 0, 'spark', {
            lifespan: 260, scale: { start: 0.5, end: 0 }, alpha: { start: 0.8, end: 0 },
            blendMode: 'ADD', emitting: false, maxParticles: 300
        }).setDepth(8);

        this.burstFx = this.add.particles(0, 0, 'spark', {
            lifespan: 420, speed: { min: 60, max: 220 }, scale: { start: 0.7, end: 0 },
            alpha: { start: 1, end: 0 }, blendMode: 'ADD', emitting: false, maxParticles: 400
        }).setDepth(10);

        this.puffFx = this.add.particles(0, 0, 'spark', {
            lifespan: 500, speed: { min: 40, max: 140 }, scale: { start: 1, end: 0.2 },
            alpha: { start: 0.9, end: 0 }, tint: 0xffffff, gravityY: -60, emitting: false, maxParticles: 200
        }).setDepth(10);

        this.fxEmitters = [this.petals, this.trailFx, this.burstFx, this.puffFx];
    }

    burst(x, y, color, count) {
        this.burstFx.setParticleTint(color);
        this.burstFx.explode(count, x, y);
    }

    popText(x, y, msg) {
        let t = this.popPool.pop();
        if (!t) {
            t = this.add.text(0, 0, '', { fontSize: '22px', color: '#FFD700', fontStyle: 'bold', stroke: '#000', strokeThickness: 4 })
                .setOrigin(0.5).setDepth(12);
        }
        t.setText(msg).setPosition(x, y).setAlpha(1).setVisible(true);
        this.tweens.add({ targets: t, y: y - 40, alpha: 0, duration: 700,
            onComplete: () => { t.setVisible(false); this.popPool.push(t); } });
    }

    // ---------- UI ----------
    createUI() {
        this.add.rectangle(600, 30, 1200, 60, 0x222222).setDepth(20);
        const style = (color) => ({ fontSize: '26px', color, fontStyle: 'bold' });
        this.goldText = this.add.text(24, 15, '', style('#FFD700')).setDepth(21);
        this.healthText = this.add.text(250, 15, '', style('#FF6B6B')).setDepth(21);
        this.waveText = this.add.text(460, 15, '', style('#4ECDC4')).setDepth(21);
        this.scoreText = this.add.text(720, 15, '', style('#95E1D3')).setDepth(21);

        const btn = (x, label) => {
            const bg = this.add.rectangle(x, 30, 90, 46, 0x4a3b78).setStrokeStyle(2, 0x8a76c8).setDepth(21);
            const tx = this.add.text(x, 30, label, { fontSize: '24px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5).setDepth(22);
            return { bg, tx };
        };
        this.speedBtn = btn(1045, '▶ 1x');
        this.pauseBtn = btn(1145, 'II');

        this.guideText = this.add.text(600, 492, '',
            { fontSize: '20px', color: '#FFFFFF', backgroundColor: '#000000aa', padding: { x: 10, y: 4 } })
            .setOrigin(0.5).setDepth(21);
        this.showGuide();

        this.banner = this.add.text(600, 280, '', { fontSize: '56px', color: '#fff', fontStyle: 'bold', stroke: '#2b1f4a', strokeThickness: 8 })
            .setOrigin(0.5).setDepth(30).setAlpha(0);

        this.pauseLayer = this.add.container(0, 0).setDepth(50).setVisible(false);
        this.pauseLayer.add([
            this.add.rectangle(600, 300, 1200, 600, 0x000000, 0.55),
            this.add.text(600, 250, '일시정지', { fontSize: '64px', color: '#fff', fontStyle: 'bold', stroke: '#2b1f4a', strokeThickness: 8 }).setOrigin(0.5),
            this.add.text(600, 340, '화면을 터치하면 계속합니다', { fontSize: '28px', color: '#ffe680' }).setOrigin(0.5)
        ]);
    }

    createCards() {
        this.add.rectangle(600, 560, 1200, 80, 0x2b2140).setDepth(20);
        this.cards = TOWER_TYPES.map((t, i) => {
            const cx = 150 + i * 300;
            const bg = this.add.rectangle(cx, 560, 284, 70, 0x3d3060).setStrokeStyle(3, 0x5a4a85).setDepth(21);
            const icon = this.add.image(cx - 105, 556, 'tower_' + t.key).setScale(0.32).setDepth(22);
            const name = this.add.text(cx - 70, 534, t.name, { fontSize: '19px', color: '#fff', fontStyle: 'bold' }).setDepth(22);
            const info = this.add.text(cx - 70, 562, `💰${t.cost}  ·  ${t.desc}`, { fontSize: '17px', color: '#ffe680' }).setDepth(22);
            return { bg, icon, name, info, type: t };
        });
        this.refreshCards();
    }

    refreshCards() {
        if (!this.cards) return;
        this.cards.forEach((c, i) => {
            const affordable = this.gameState.gold >= c.type.cost;
            c.bg.setStrokeStyle(i === this.selected ? 4 : 3, i === this.selected ? 0xffd93b : 0x5a4a85);
            c.bg.setFillStyle(i === this.selected ? 0x5a4590 : 0x3d3060);
            [c.icon, c.name, c.info].forEach(o => o.setAlpha(affordable ? 1 : 0.4));
        });
    }

    showGuide() {
        const t = TOWER_TYPES[this.selected];
        this.guideText.setText(`${t.name} 선택됨 · 맵을 누른 채로 끌어서 배치 (${t.cost} 골드)`);
    }

    updateUI() {
        this.goldText.setText(`💰 ${this.gameState.gold}`);
        this.healthText.setText(`❤️ ${this.gameState.health}`);
        this.waveText.setText(`🌊 웨이브 ${this.gameState.wave}`);
        this.scoreText.setText(`⭐ ${this.gameState.score}`);
        this.refreshCards();
    }

    showBanner(msg, color) {
        this.banner.setText(msg).setColor(color || '#fff').setAlpha(1).setScale(0.6);
        this.tweens.add({ targets: this.banner, scale: 1, duration: 300, ease: 'Back.Out' });
        this.tweens.add({ targets: this.banner, alpha: 0, delay: 1300, duration: 400 });
    }

    // ---------- 일시정지 / 배속 ----------
    setPaused(on) {
        this.paused = on;
        this.time.paused = on;
        if (on) {
            this.tweens.pauseAll();
            this.fxEmitters.forEach(e => e.pause());
            this.cancelDrag();
        } else {
            this.tweens.resumeAll();
            this.fxEmitters.forEach(e => e.resume());
        }
        this.pauseLayer.setVisible(on);
        this.pauseBtn.tx.setText(on ? '▶' : 'II');
    }

    toggleSpeed() {
        this.speed = this.speed === 1 ? 2 : 1;
        this.time.timeScale = this.speed;
        this.tweens.timeScale = this.speed;
        this.fxEmitters.forEach(e => { e.timeScale = this.speed; });
        this.speedBtn.tx.setText(this.speed === 1 ? '▶ 1x' : '⏩ 2x');
        this.speedBtn.bg.setFillStyle(this.speed === 1 ? 0x4a3b78 : 0xc2456b);
    }

    // ---------- 웨이브 ----------
    startNextWave() {
        const w = ++this.gameState.wave;
        this.updateUI();
        const isBoss = w % 5 === 0;
        this.showBanner(isBoss ? `웨이브 ${w} · 보스 등장!` : `웨이브 ${w}`, isBoss ? '#ff6b6b' : '#fff');

        const count = Math.min(5 + w * 2, 32);
        const list = [];
        for (let i = 0; i < count; i++) {
            const r = Math.random();
            const tankChance = w >= 4 ? Math.min(0.3, 0.06 * (w - 3)) : 0;
            const runnerChance = w >= 2 ? Math.min(0.35, 0.1 * (w - 1)) : 0;
            list.push(r < tankChance ? 'tank' : r < tankChance + runnerChance ? 'runner' : 'walker');
        }
        if (isBoss) list.push('boss');

        this.gameState.toSpawn = list.length;
        const interval = Math.max(350, 800 - w * 30);
        list.forEach((type, i) => this.time.delayedCall(1200 + i * interval, () => this.spawnEnemy(type)));
    }

    spawnEnemy(typeKey) {
        if (this.gameState.over) return;
        const t = ENEMY_TYPES[typeKey];
        const w = this.gameState.wave;
        const enemy = this.add.image(0, 150, 'enemy_' + typeKey).setScale(t.scale).setOrigin(0.5, 0.8).setDepth(5);
        enemy.type = t;
        enemy.baseScale = t.scale;
        enemy.dist = 0;
        enemy.speed = t.speed * Math.min(1.6, 1 + (w - 1) * 0.04);
        enemy.maxHp = Math.ceil(t.hp * Math.pow(1.18, w - 1));
        enemy.hp = enemy.maxHp;
        enemy.reward = t.reward + Math.floor(w / 3);
        enemy.bob = Math.random() * Math.PI * 2;
        enemy.slowUntil = 0;
        enemy.flashUntil = 0;
        enemy.damage = typeKey === 'boss' ? 5 : 1;
        this.enemies.push(enemy);
        this.gameState.toSpawn--;
    }

    // ---------- 배치 ----------
    isOnPath(x, y) {
        return this.pathSamples.some(p => (x - p.x) ** 2 + (y - p.y) ** 2 < 45 * 45);
    }

    canPlace(x, y) {
        const cost = TOWER_TYPES[this.selected].cost;
        if (y < 75 || y > FIELD_BOTTOM || x < 20 || x > 1180) return '';
        if (this.gameState.gold < cost) return '골드가 부족해요!';
        if (this.isOnPath(x, y)) return '길 위에는 놓을 수 없어요!';
        if (x > 1050 && y < 250) return '학교 위에는 놓을 수 없어요!';
        if (this.towers.some(t => Phaser.Math.Distance.Between(x, y, t.x, t.y) < 55)) return '너무 가까워요!';
        return null;
    }

    onDown(p) {
        if (this.gameState.over) return;
        if (this.paused) return this.setPaused(false);
        if (p.worldY < 60) {
            if (p.worldX > 1095) this.setPaused(true);
            else if (p.worldX > 995) this.toggleSpeed();
            return;
        }
        if (p.worldY >= BAR_TOP) {
            this.selected = Phaser.Math.Clamp(Math.floor(p.worldX / 300), 0, TOWER_TYPES.length - 1);
            this.ghost.setTexture('tower_' + TOWER_TYPES[this.selected].key);
            this.refreshCards();
            this.showGuide();
        }
        this.dragging = true;
        this.updateDrag(p);
    }

    updateDrag(p) {
        const x = p.worldX, y = p.worldY;
        this.ghostRange.clear();
        if (y >= BAR_TOP - 10) {
            this.ghost.setVisible(false);
            return;
        }
        const t = TOWER_TYPES[this.selected];
        const reason = this.canPlace(x, y);
        const ok = reason === null;
        this.ghost.setVisible(true).setPosition(x, y).setTint(ok ? 0xffffff : 0xff8888);
        this.ghostRange.fillStyle(ok ? 0x66ff99 : 0xff5555, 0.18).fillCircle(x, y, t.range);
        this.ghostRange.lineStyle(3, ok ? 0x22cc66 : 0xdd3333, 0.9).strokeCircle(x, y, t.range);
        this.guideText.setText(ok ? `${t.name} 여기에 배치! (손을 떼세요)` : (reason || '여기는 안 돼요'));
    }

    endDrag(p) {
        if (!this.dragging) return;
        const x = p.worldX, y = p.worldY;
        const reason = y >= BAR_TOP - 10 ? '' : this.canPlace(x, y);
        this.cancelDrag();
        if (reason === null) this.placeTower(x, y);
        else if (reason) this.flash(reason);
    }

    cancelDrag() {
        this.dragging = false;
        this.ghost.setVisible(false);
        this.ghostRange.clear();
        this.showGuide();
    }

    placeTower(x, y) {
        const t = TOWER_TYPES[this.selected];
        const ring = this.add.image(x, y + 28, 'ring').setTint(t.color).setScale(0.6, 0.3).setAlpha(0).setDepth(2.5);
        const tower = this.add.image(x, y, 'tower_' + t.key).setScale(0.42).setDepth(3 + y / 1000);
        tower.type = t;
        tower.ring = ring;
        tower.lastFired = -9999;
        this.towers.push(tower);
        this.tweens.add({ targets: tower, scale: { from: 0.2, to: 0.42 }, duration: 250, ease: 'Back.Out' });
        this.burst(x, y + 20, t.color, 16);

        this.gameState.gold -= t.cost;
        this.updateUI();
    }

    flash(msg) {
        this.guideText.setText(msg);
        this.time.delayedCall(1200, () => { if (!this.dragging) this.showGuide(); });
    }

    // ---------- 전투 ----------
    fire(t, target) {
        const tt = t.type;
        const tipX = t.x + 26, tipY = t.y - 34;

        this.tweens.add({ targets: t, scaleX: 0.46, scaleY: 0.38, duration: 70, yoyo: true });
        this.burst(tipX, tipY, tt.color, 5);
        t.ring.setAlpha(0.9).setRotation(0);
        this.tweens.add({ targets: t.ring, alpha: 0, rotation: 1.2, duration: 380 });

        let pr = this.projPool.pop();
        if (!pr) pr = this.add.image(0, 0, tt.shot).setDepth(9);
        pr.setTexture(tt.shot).setPosition(tipX, tipY).setScale(tt.splash ? 0.7 : 0.5).setVisible(true);
        pr.target = target;
        pr.tower = tt;
        pr.dead = false;
        this.projectiles.push(pr);
    }

    hitEnemy(e, dmg, tower) {
        e.hp -= dmg;
        e.flashUntil = this.vt + 90;
        e.squash = 1;
        if (tower.slow) e.slowUntil = this.vt + 1500;
        if (e.hp <= 0 && !e.dead) {
            e.dead = true;
            this.gameState.gold += e.reward;
            this.gameState.score += e.reward;
            this.updateUI();
            this.puffFx.explode(10, e.x, e.y - 20);
            this.popText(e.x, e.y - 40, `+${e.reward}`);
        }
    }

    impact(pr) {
        const tt = pr.tower, tg = pr.target;
        if (tt.splash) {
            const c = this.add.image(tg.x, tg.y - 15, 'ring').setTint(0xff7a1a).setDepth(9).setScale(0.3).setAlpha(0.9);
            this.tweens.add({ targets: c, scale: tt.splash / 60, alpha: 0, duration: 320, onComplete: () => c.destroy() });
            this.burst(tg.x, tg.y - 15, 0xff7a1a, 22);
            this.burst(tg.x, tg.y - 15, 0xffe066, 10);
            this.cameras.main.shake(80, 0.003);
            for (const e of this.enemies) {
                if (!e.dead && Phaser.Math.Distance.Between(tg.x, tg.y, e.x, e.y) < tt.splash) this.hitEnemy(e, tt.damage, tt);
            }
        } else {
            this.burst(tg.x, tg.y - 20, tt.color, tt.key === 'archmage' ? 14 : 8);
            this.hitEnemy(tg, tt.damage, tt);
        }
    }

    update(time, delta) {
        if (this.paused || this.gameState.over) return;
        const dt = Math.min(delta, 50) * this.speed / 1000;
        this.vt += dt * 1000;
        const vt = this.vt;
        const p = this.tmpVec;

        for (const e of this.enemies) {
            const slowed = vt < e.slowUntil;
            e.dist += e.speed * (slowed ? 0.5 : 1) * dt;
            if (e.dist >= this.pathLength) {
                e.dead = true;
                this.gameState.health = Math.max(0, this.gameState.health - e.damage);
                this.updateUI();
                this.cameras.main.shake(150, 0.006);
                this.cameras.main.flash(120, 255, 60, 60);
                if (this.gameState.health <= 0) return this.gameOver();
                continue;
            }
            this.path.getPoint(e.dist / this.pathLength, p);
            e.bob += dt * (slowed ? 6 : 12);
            e.setPosition(p.x, p.y + 18 - Math.abs(Math.sin(e.bob)) * 6);
            e.setDepth(5 + p.y / 1000);
            if (e.squash > 0) {
                e.squash = Math.max(0, e.squash - dt * 8);
                e.setScale(e.baseScale * (1 + e.squash * 0.15), e.baseScale * (1 - e.squash * 0.12));
            }
            if (vt < e.flashUntil) e.setTint(0xff6666);
            else if (slowed) e.setTint(0x99ddff);
            else e.clearTint();
        }

        for (const t of this.towers) {
            const tt = t.type;
            if (vt - t.lastFired < tt.fireRate) continue;
            let target = null;
            const r2 = tt.range * tt.range;
            for (const e of this.enemies) {
                if (e.dead || (t.x - e.x) ** 2 + (t.y - e.y) ** 2 > r2) continue;
                if (!target || e.dist > target.dist) target = e;
            }
            if (target) {
                this.fire(t, target);
                t.lastFired = vt;
            }
        }

        for (const pr of this.projectiles) {
            const tg = pr.target;
            if (tg.dead) { pr.dead = true; continue; }
            const tx = tg.x, ty = tg.y - 20;
            const ang = Math.atan2(ty - pr.y, tx - pr.x);
            pr.x += Math.cos(ang) * 560 * dt;
            pr.y += Math.sin(ang) * 560 * dt;
            pr.rotation += 10 * dt;
            this.trailFx.setParticleTint(pr.tower.color);
            this.trailFx.emitParticleAt(pr.x, pr.y, 1);
            if ((pr.x - tx) ** 2 + (pr.y - ty) ** 2 < 20 * 20) {
                pr.dead = true;
                this.impact(pr);
            }
        }

        if (this.enemies.some(e => e.dead)) {
            this.enemies = this.enemies.filter(e => { if (e.dead) e.destroy(); return !e.dead; });
        }
        if (this.projectiles.some(pr => pr.dead)) {
            this.projectiles = this.projectiles.filter(pr => {
                if (pr.dead) { pr.setVisible(false); this.projPool.push(pr); }
                return !pr.dead;
            });
        }

        this.hpBars.clear();
        for (const e of this.enemies) {
            if (e.hp >= e.maxHp && e.type !== ENEMY_TYPES.boss) continue;
            const w = e.type === ENEMY_TYPES.boss ? 70 : 40;
            const y = e.y - e.displayHeight * 0.8 - 8;
            this.hpBars.fillStyle(0x000000, 0.6).fillRect(e.x - w / 2 - 1, y - 1, w + 2, 7);
            this.hpBars.fillStyle(e.hp / e.maxHp > 0.4 ? 0x5be37a : 0xff5050, 1).fillRect(e.x - w / 2, y, w * e.hp / e.maxHp, 5);
        }

        if (this.gameState.toSpawn === 0 && this.enemies.length === 0 && !this.waveEnding) {
            this.waveEnding = true;
            const bonus = 30 + this.gameState.wave * 5;
            this.gameState.gold += bonus;
            this.updateUI();
            this.showBanner(`클리어! +${bonus} 골드`, '#ffd93b');
            this.time.delayedCall(2500, () => {
                this.waveEnding = false;
                this.startNextWave();
            });
        }
    }

    gameOver() {
        this.gameState.over = true;
        this.cancelDrag();
        this.add.rectangle(600, 300, 1200, 600, 0x000000, 0.6).setDepth(40);
        this.add.text(600, 250, `게임 오버!\n웨이브 ${this.gameState.wave} · 점수 ${this.gameState.score}`,
            { fontSize: '48px', color: '#FF6B6B', align: 'center', fontStyle: 'bold' })
            .setOrigin(0.5).setDepth(41);
        this.add.text(600, 380, '터치해서 다시 시작', { fontSize: '28px', color: '#FFFFFF' })
            .setOrigin(0.5).setDepth(41);
        this.time.delayedCall(800, () => this.input.once('pointerdown', () => {
            if (this.speed === 2) this.toggleSpeed();
            this.scene.restart();
        }));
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
    render: {
        powerPreference: 'high-performance',
        antialias: true
    },
    fps: { target: 60 },
    input: { activePointers: 1 },
    disableContextMenu: true,
    scene: GameScene
};

const game = new Phaser.Game(config);
