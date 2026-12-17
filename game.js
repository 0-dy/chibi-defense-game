const FIELD_BOTTOM = 505;
const BAR_TOP = 520;
// 5스테이지마다 맵이 바뀜. 11스테이지부터는 길이 두 갈래 (모든 길은 학교 앞 1110,150에서 끝남)
const MAPS = [
    [[[0, 150], [400, 150], [400, 450], [800, 450], [800, 150], [1110, 150]]],
    [[[0, 420], [250, 420], [250, 160], [560, 160], [560, 420], [860, 420], [860, 150], [1110, 150]]],
    [[[0, 150], [350, 150], [350, 270], [700, 270], [700, 150], [1110, 150]],
     [[0, 450], [850, 450], [850, 330], [1110, 330], [1110, 150]]],
    [[[0, 150], [300, 150], [300, 320], [620, 320], [620, 150], [1110, 150]],
     [[0, 460], [760, 460], [760, 260], [960, 260], [960, 460], [1110, 460], [1110, 150]]]
];
// 사거리 숨김 확률: 1~2 없음, 3~7 30%, 8~12 35%, 13~17 40%, 18~20 45%
const blindChance = (n) => n < 3 ? 0 : n <= 7 ? 0.3 : n <= 12 ? 0.35 : n <= 17 ? 0.4 : 0.45;
const mapIndex = (stage) => Math.min(MAPS.length - 1, Math.floor((stage - 1) / 5));
// 마법소녀 그림(약 67x81)에서 길에 닿으면 안 되는 지점들: 머리, 가운데, 발, 양옆
const BODY_POINTS = [[0, -30], [0, 0], [0, 32], [-24, 0], [24, 0], [-18, 28], [18, 28]];
const ROAD_HALF = 40; // 길 그림 폭 76의 절반 + 여유 2
const STAGE_COUNT = 20;

// 한글·이모지는 Phaser 기본 측정 글자보다 키가 커서 윗부분이 잘림 → 모든 글씨에 측정 글자와 위 여백 추가
const addText = Phaser.GameObjects.GameObjectFactory.prototype.text;
Phaser.GameObjects.GameObjectFactory.prototype.text = function (x, y, text, style) {
    return addText.call(this, x, y, text, { testString: '|MÉqgy학💰⭐🔒', padding: { top: 2 }, ...style });
};

// ---------- 저장 (폰 브라우저에 진행 상황 보관) ----------
const Save = {
    key: 'gakuen_defense_save_v1',
    data: { unlocked: 1, cleared: [], speedUnlocked: false },
    load() {
        try {
            const raw = localStorage.getItem(this.key);
            if (raw) Object.assign(this.data, JSON.parse(raw));
        } catch (e) { /* 저장 불가 환경이면 기본값 사용 */ }
        return this.data;
    },
    write() {
        try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e) { /* 무시 */ }
    },
    clearStage(n) {
        if (!this.data.cleared.includes(n)) this.data.cleared.push(n);
        this.data.unlocked = Math.min(STAGE_COUNT, Math.max(this.data.unlocked, n + 1));
        this.data.speedUnlocked = true;
        this.write();
    }
};
Save.load();

// 스테이지 N 시작 골드 = 앞 웨이브들을 깼다면 모았을 골드
function stageGold(n) {
    let g = 250;
    for (let w = 1; w < n; w++) {
        const count = Math.min(5 + w * 2, 32);
        g += Math.round(count * (10 + Math.floor(w / 3)) * 1.1) + 40 + w * 8;
        if (w % 5 === 0) g += 100;
    }
    return g;
}

function makeButton(scene, x, y, w, h, label, color, onClick, depth = 60, silent = false) {
    const bg = scene.add.rectangle(x, y, w, h, color).setStrokeStyle(3, 0xffffff, 0.6).setDepth(depth);
    const tx = scene.add.text(x, y, label, { fontSize: '28px', color: '#fff', fontStyle: 'bold', stroke: '#000', strokeThickness: 3 })
        .setOrigin(0.5).setDepth(depth + 1);
    bg.setInteractive({ useHandCursor: true });
    bg.on('pointerdown', () => scene.tweens.add({ targets: [bg, tx], scale: 0.93, duration: 60, yoyo: true }));
    bg.on('pointerup', () => { if (!silent) Sfx.click(); onClick(); });
    return [bg, tx];
}

// 소리 켜기/끄기 버튼 (설정은 폰에 저장됨)
function makeSoundButton(scene, x, y, depth) {
    const label = () => (Sfx.muted || Sfx.volume === 0 ? '🔇' : '🔊');
    const bg = scene.add.rectangle(x, y, 90, 46, 0x4a3b78).setStrokeStyle(2, 0x8a76c8).setDepth(depth);
    const tx = scene.add.text(x, y, label(), { fontSize: '24px', color: '#fff' }).setOrigin(0.5).setDepth(depth + 1);
    return {
        bg, tx,
        toggle() { Sfx.toggleMute(); tx.setText(label()); Sfx.click(); },
        refresh() { tx.setText(label()); }
    };
}

// 볼륨 막대 (왼쪽 끝 0% ~ 오른쪽 끝 100%). 누르거나 끌어서 조절
function makeVolumeSlider(scene, x, y, w, depth, onChange) {
    const track = scene.add.rectangle(x, y, w, 12, 0x1b1430).setOrigin(0, 0.5).setStrokeStyle(2, 0x8a76c8).setDepth(depth);
    const fill = scene.add.rectangle(x, y, w * Sfx.volume, 12, 0xffd93b).setOrigin(0, 0.5).setDepth(depth + 1);
    const knob = scene.add.circle(x + w * Sfx.volume, y, 14, 0xffffff).setStrokeStyle(3, 0xc2456b).setDepth(depth + 2);
    const hit = scene.add.zone(x + w / 2, y, w + 36, 48).setDepth(depth + 3).setInteractive({ useHandCursor: true });
    let dragging = false;
    const set = (px) => {
        const v = Phaser.Math.Clamp((px - x) / w, 0, 1);
        Sfx.setVolume(v);
        fill.width = w * v;
        knob.x = x + w * v;
        if (onChange) onChange(v);
    };
    hit.on('pointerdown', (p) => { dragging = true; set(p.worldX); });
    scene.input.on('pointermove', (p) => { if (dragging) set(p.worldX); });
    scene.input.on('pointerup', () => { if (dragging) { dragging = false; Sfx.click(); } });
    return [track, fill, knob, hit];
}

// ---------- 스테이지 선택 화면 ----------
class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    preload() {
        preloadAssets(this);
    }

    create() {
        makeFxTextures(this);
        bakeBackground(this, MAPS[0], 'bg0');
        this.add.rectangle(600, 300, 1200, 600, 0x1b1430, 0.55);
        this.add.particles(0, 0, 'petal', {
            x: { min: -50, max: 1150 }, y: -10, lifespan: 9000,
            speedX: { min: 20, max: 50 }, speedY: { min: 35, max: 60 },
            rotate: { start: 0, end: 360 }, scale: { min: 0.8, max: 1.4 }, frequency: 350, maxParticles: 40
        });

        this.add.text(600, 62, '학원 디펜스', { fontSize: '64px', color: '#fff', fontStyle: 'bold', stroke: '#c2456b', strokeThickness: 10 }).setOrigin(0.5);
        this.add.text(600, 118, '좀비로부터 학교를 지켜라!', { fontSize: '24px', color: '#ffe680' }).setOrigin(0.5);

        const girls = ['apprentice', 'ice', 'fire', 'archmage'];
        girls.forEach((k, i) => {
            const x = i < 2 ? 70 + i * 60 : 1070 + (i - 2) * 60;
            const g = this.add.image(x, 520, 'tower_' + k).setScale(0.55);
            this.tweens.add({ targets: g, y: 505, duration: 700 + i * 120, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
        });

        const save = Save.data;
        for (let n = 1; n <= STAGE_COUNT; n++) {
            const col = (n - 1) % 5, row = Math.floor((n - 1) / 5);
            const x = 360 + col * 120, y = 200 + row * 95;
            const locked = n > save.unlocked;
            const cleared = save.cleared.includes(n);
            const boss = n % 5 === 0;
            const bg = this.add.rectangle(x, y, 104, 80, locked ? 0x3a3446 : boss ? 0x8a2f4a : 0x4a3b78)
                .setStrokeStyle(4, cleared ? 0xffd93b : 0x8a76c8);
            this.add.text(x, y - 10, locked ? '🔒' : String(n), { fontSize: locked ? '28px' : '34px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5);
            this.add.text(x, y + 24, cleared ? '★ 클리어' : boss ? 'BOSS' : '', { fontSize: '15px', color: cleared ? '#ffd93b' : '#ffb3c6' }).setOrigin(0.5);
            if (locked) {
                bg.setInteractive().on('pointerup', () => { Sfx.error(); this.toast(`스테이지 ${n - 1}을(를) 먼저 클리어하세요!`); });
            } else {
                bg.setInteractive({ useHandCursor: true });
                bg.on('pointerup', () => { Sfx.click(); this.scene.start('GameScene', { stage: n }); });
            }
        }

        this.add.text(600, 560, save.speedUnlocked ? '⏩ 2배속 사용 가능' : '🔒 2배속: 스테이지를 한 번 클리어하면 열려요',
            { fontSize: '20px', color: save.speedUnlocked ? '#8dffb0' : '#cccccc' }).setOrigin(0.5);

        this.toastText = this.add.text(600, 155, '', { fontSize: '22px', color: '#fff', backgroundColor: '#c2456b', padding: { x: 12, y: 5 } })
            .setOrigin(0.5).setAlpha(0).setDepth(10);

        const snd = makeSoundButton(this, 1140, 40, 10);
        snd.bg.setInteractive({ useHandCursor: true }).on('pointerup', () => snd.toggle());
        makeVolumeSlider(this, 900, 40, 170, 10, () => snd.refresh());
        Sfx.playMusic(132);
    }

    toast(msg) {
        this.toastText.setText(msg).setAlpha(1);
        this.tweens.killTweensOf(this.toastText);
        this.tweens.add({ targets: this.toastText, alpha: 0, delay: 1200, duration: 400 });
    }
}

// ---------- 게임 화면 ----------
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    init(data) {
        this.stage = (data && data.stage) || 1;
    }

    preload() {
        preloadAssets(this);
    }

    create() {
        this.gameState = { gold: stageGold(this.stage), health: 20, wave: this.stage, score: 0, toSpawn: -1, over: false };
        this.selected = 0;
        this.paused = false;
        this.finished = false;
        this.speed = 1;
        this.time.timeScale = 1;
        this.tweens.timeScale = 1;
        this.vt = 0;
        this.tmpVec = new Phaser.Math.Vector2();

        const mi = mapIndex(this.stage);
        this.routes = MAPS[mi].map(points => {
            const curve = new Phaser.Curves.Path(points[0][0], points[0][1]);
            points.slice(1).forEach(([x, y]) => curve.lineTo(x, y));
            return { curve, length: curve.getLength() };
        });
        this.pathSamples = this.routes.flatMap(r => r.curve.getSpacedPoints(Math.ceil(r.length / 8)));

        makeFxTextures(this);
        bakeBackground(this, MAPS[mi], 'bg' + mi);
        this.add.image(1130, 158, 'school').setScale(0.42).setDepth(2);

        this.enemies = [];
        this.towers = [];
        this.projectiles = [];
        this.projPool = [];
        this.popPool = [];
        this.hpBars = this.add.graphics().setDepth(15);
        this.swooshes = this.add.graphics().setDepth(8.5);
        this.swooshList = [];

        this.createFx();
        this.createUI();
        this.createCards();

        this.ghost = this.add.image(0, 0, 'tower_apprentice').setScale(0.42).setAlpha(0.7).setDepth(8).setVisible(false);
        this.ghostRange = this.add.graphics().setDepth(7);
        this.input.on('pointerdown', (p) => this.onDown(p));
        this.input.on('pointermove', (p) => { if (this.dragging) this.updateDrag(p); });
        this.input.on('pointerup', (p) => this.endDrag(p));
        this.input.on('pointerupoutside', () => this.cancelDrag());

        const autoPause = () => { if (!this.paused && !this.finished) this.setPaused(true); };
        this.game.events.on('blur', autoPause);
        this.game.events.on('hidden', autoPause);
        this.events.once('shutdown', () => {
            this.game.events.off('blur', autoPause);
            this.game.events.off('hidden', autoPause);
        });

        Sfx.playMusic(this.stage % 5 === 0 ? 150 : 132);
        this.updateUI(); // 준비 시간 동안에도 골드·체력이 보이게
        this.blind = false;
        this.showBanner(`스테이지 ${this.stage}`, '#fff');
        const chance = blindChance(this.stage);
        if (chance > 0) this.time.delayedCall(1300, () => this.spinRoulette(chance));
        else this.startPrep();
    }

    // 사거리 룰렛: 돌아가다 멈춘 칸이 '사거리 숨김!'이면 이번 판은 배치할 때 사거리 원이 안 보임
    spinRoulette(chance) {
        this.spinning = true;
        this.blind = Math.random() < chance;
        const R = 128, blindA = chance * Math.PI * 2, cx = 600, cy = 278;
        const parts = [];
        // 뒤쪽 어두운 원 + 은은한 빛
        parts.push(this.add.circle(cx, cy, R + 40, 0x1b1430, 0.55).setDepth(44));
        parts.push(this.add.image(cx, cy, 'ring').setTint(0xffd93b).setScale(2.6).setAlpha(0.35).setDepth(44.1));
        const wheel = this.add.image(cx, cy, makeRouletteTextures(this, chance)).setDepth(45);
        parts.push(wheel);
        // 테두리 전구: 번갈아 깜빡임
        for (let i = 0; i < 20; i++) {
            const a = i * Math.PI / 10;
            const bx = cx + Math.cos(a) * (R + 20), by = cy + Math.sin(a) * (R + 20);
            const glow = this.add.circle(bx, by, 11, i % 2 ? 0xffe680 : 0xff7ab0, 0.45).setDepth(45.4);
            const bulb = this.add.circle(bx, by, 6, i % 2 ? 0xfffbe0 : 0xffd0e4).setStrokeStyle(2, 0x8a5f12).setDepth(45.5);
            this.tweens.add({ targets: [glow, bulb], alpha: 0.3, duration: 220, yoyo: true, repeat: -1, delay: (i % 2) * 220 });
            parts.push(glow, bulb);
        }
        parts.push(this.add.image(cx, cy - R - 14, 'roulette_pointer').setDepth(46));
        const caption = this.add.text(cx, cy + R + 46, `✨ 사거리 룰렛 ✨   숨김 확률 ${Math.round(chance * 100)}%`,
            { fontSize: '28px', color: '#ffe680', fontStyle: 'bold', stroke: '#2b1f4a', strokeThickness: 6 }).setOrigin(0.5).setDepth(46);
        parts.push(caption);

        // 위쪽 화살표가 결과 칸 안쪽(가장자리 15% 제외)에 멈추도록 최종 각도 계산, 5바퀴 돌고 멈춤
        const [a0, a1] = this.blind ? [0, blindA] : [blindA, Math.PI * 2];
        const theta = a0 + (a1 - a0) * (0.15 + Math.random() * 0.7);
        let lastTick = 0;
        this.tweens.add({
            targets: wheel, rotation: Math.PI * 10 - Math.PI / 2 - theta, duration: 2800, ease: 'Cubic.Out',
            onUpdate: () => {
                const k = Math.floor(wheel.rotation / 0.5);
                if (k !== lastTick) { lastTick = k; Sfx.click(); }
            },
            onComplete: () => {
                if (this.blind) Sfx.error(); else Sfx.place();
                caption.setText(this.blind ? '🙈 사거리 숨김!' : '사거리 표시').setColor(this.blind ? '#ff9ecb' : '#8dffb0');
                this.burst(cx, cy - R - 10, this.blind ? 0xff4f86 : 0x5be37a, 24);
                this.burst(cx, cy - R - 10, 0xffd93b, 14);
                this.tweens.add({ targets: caption, scale: 1.15, duration: 160, yoyo: true, ease: 'Back.Out' });
                this.time.delayedCall(1100, () => {
                    parts.forEach(o => { this.tweens.killTweensOf(o); o.destroy(); });
                    this.spinning = false;
                    this.startPrep();
                });
            }
        });
    }

    // 좀비가 오기 전 10초 배치 시간 (게임 시간 기준이라 일시정지·2배속을 따름)
    startPrep() {
        if (this.finished) return;
        this.prepText = this.add.text(600, 98, '', { fontSize: '28px', color: '#ffe680', fontStyle: 'bold', stroke: '#2b1f4a', strokeThickness: 6 })
            .setOrigin(0.5).setDepth(25);
        let left = 10;
        const tick = () => {
            if (this.finished) return;
            if (left === 0) { this.prepText.destroy(); return this.startStage(); }
            this.prepText.setText(`⏳ 배치 준비 시간 ${left}초` + (this.blind ? '  ·  🙈 사거리 숨김!' : ''));
            left--;
            this.time.delayedCall(1000, tick);
        };
        tick();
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
        this.waveText = this.add.text(440, 15, '', style('#4ECDC4')).setDepth(21);
        this.scoreText = this.add.text(720, 15, '', style('#95E1D3')).setDepth(21);

        const btn = (x, label) => {
            const bg = this.add.rectangle(x, 30, 90, 46, 0x4a3b78).setStrokeStyle(2, 0x8a76c8).setDepth(21);
            const tx = this.add.text(x, 30, label, { fontSize: '24px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5).setDepth(22);
            return { bg, tx };
        };
        this.speedBtn = btn(1045, Save.data.speedUnlocked ? '▶ 1x' : '🔒 2x');
        if (!Save.data.speedUnlocked) this.speedBtn.tx.setAlpha(0.5);
        this.pauseBtn = btn(1145, 'II');
        this.soundBtn = makeSoundButton(this, 945, 30, 21);
        // 🔊를 누르면 아래에 뜨는 볼륨 막대. 다른 곳을 누르거나 3초 지나면 닫힘
        this.volPopup = this.add.container(0, 0).setDepth(40).setVisible(false);
        this.volPopup.add(this.add.rectangle(945, 95, 260, 56, 0x2b2140, 0.95).setStrokeStyle(2, 0x8a76c8));
        this.volPopup.add(makeVolumeSlider(this, 835, 95, 220, 41, () => {
            this.soundBtn.refresh();
            this.volHideAt = this.game.loop.time + 3000;
        }));
        this.volHit = this.volPopup.list[4];
        this.volHit.input.enabled = false;

        this.guideText = this.add.text(600, 492, '',
            { fontSize: '20px', color: '#FFFFFF', backgroundColor: '#000000aa', padding: { x: 10, y: 4 } })
            .setOrigin(0.5).setDepth(21);
        this.showGuide();

        this.banner = this.add.text(600, 280, '', { fontSize: '56px', color: '#fff', fontStyle: 'bold', stroke: '#2b1f4a', strokeThickness: 8, align: 'center' })
            .setOrigin(0.5).setDepth(30).setAlpha(0);

        this.pauseLayer = this.makeOverlay('일시정지', '#fff', [
            ['계속하기', 0x3a9d5d, () => this.setPaused(false), true],
            ['스테이지 선택', 0x4a3b78, () => this.scene.start('MenuScene')]
        ]);
        this.pauseLayer.add(this.add.text(445, 290, '🔊', { fontSize: '30px' }).setOrigin(0.5));
        this.pauseLayer.add(makeVolumeSlider(this, 480, 290, 300, 52));
    }

    makeOverlay(title, color, buttons, sub) {
        const layer = this.add.container(0, 0).setDepth(50).setVisible(false);
        layer.add(this.add.rectangle(600, 300, 1200, 600, 0x000000, 0.6).setInteractive());
        layer.add(this.add.text(600, sub ? 190 : 210, title, { fontSize: '60px', color, fontStyle: 'bold', stroke: '#2b1f4a', strokeThickness: 8, align: 'center' }).setOrigin(0.5));
        if (sub) layer.add(this.add.text(600, 265, sub, { fontSize: '26px', color: '#ffe680', align: 'center', lineSpacing: 10 }).setOrigin(0.5));
        const total = buttons.length;
        buttons.forEach(([label, col, cb, silent], i) => {
            const x = 600 + (i - (total - 1) / 2) * 290;
            layer.add(makeButton(this, x, 370, 260, 70, label, col, cb, 51, silent));
        });
        return layer;
    }

    createCards() {
        this.add.rectangle(600, 560, 1200, 80, 0x2b2140).setDepth(20);
        this.cards = TOWER_TYPES.map((t, i) => {
            const cx = 150 + i * 300;
            const bg = this.add.rectangle(cx, 560, 284, 70, 0x3d3060).setStrokeStyle(3, 0x5a4a85).setDepth(21);
            const icon = this.add.image(cx - 105, 556, 'tower_' + t.key).setScale(0.32).setDepth(22);
            const wpn = this.add.image(cx - 92, 568, 'weapon_' + t.key).setScale(0.3).setOrigin(0.5, 0.8).setRotation(0.35).setDepth(22.1);
            const name = this.add.text(cx - 70, 534, t.name, { fontSize: '19px', color: '#fff', fontStyle: 'bold' }).setDepth(22);
            const info = this.add.text(cx - 70, 562, `💰${t.cost}  ·  ${t.desc}`, { fontSize: '17px', color: '#ffe680' }).setDepth(22);
            return { bg, icon, wpn, name, info, type: t };
        });
        this.refreshCards();
    }

    refreshCards() {
        if (!this.cards) return;
        this.cards.forEach((c, i) => {
            const affordable = this.gameState.gold >= c.type.cost;
            c.bg.setStrokeStyle(i === this.selected ? 4 : 3, i === this.selected ? 0xffd93b : 0x5a4a85);
            c.bg.setFillStyle(i === this.selected ? 0x5a4590 : 0x3d3060);
            [c.icon, c.wpn, c.name, c.info].forEach(o => o.setAlpha(affordable ? 1 : 0.4));
        });
    }

    showGuide() {
        const t = TOWER_TYPES[this.selected];
        this.guideText.setText(`${t.name} 선택됨 · 맵을 누른 채로 끌어서 배치 (${t.cost} 골드)`);
    }

    updateUI() {
        this.goldText.setText(`💰 ${this.gameState.gold}`);
        this.healthText.setText(`❤️ ${this.gameState.health}`);
        this.waveText.setText(`🏫 스테이지 ${this.stage}`);
        this.scoreText.setText(`⭐ ${this.gameState.score}`);
        this.refreshCards();
    }

    showBanner(msg, color) {
        this.banner.setText(msg).setColor(color || '#fff').setAlpha(1).setScale(0.6);
        this.tweens.add({ targets: this.banner, scale: 1, duration: 300, ease: 'Back.Out' });
        this.tweens.add({ targets: this.banner, alpha: 0, delay: 1300, duration: 400 });
    }

    flash(msg) {
        this.guideText.setText(msg);
        this.time.delayedCall(1300, () => { if (!this.dragging) this.showGuide(); });
    }

    // ---------- 일시정지 / 배속 ----------
    setPaused(on) {
        this.paused = on;
        this.time.paused = on;
        Sfx.pauseMusic(on);
        if (on) Sfx.pause(); else Sfx.resume();
        this.soundBtn.refresh();
        if (on) this.showVolume(false);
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
        if (!Save.data.speedUnlocked) { Sfx.error(); return this.flash('🔒 2배속은 스테이지를 한 번 클리어하면 열려요!'); }
        Sfx.click();
        this.speed = this.speed === 1 ? 2 : 1;
        this.time.timeScale = this.speed;
        this.tweens.timeScale = this.speed;
        this.fxEmitters.forEach(e => { e.timeScale = this.speed; });
        this.speedBtn.tx.setText(this.speed === 1 ? '▶ 1x' : '⏩ 2x');
        this.speedBtn.bg.setFillStyle(this.speed === 1 ? 0x4a3b78 : 0xc2456b);
    }

    // ---------- 스테이지 (웨이브) ----------
    startStage() {
        const w = this.stage;
        this.updateUI();
        const isBoss = w % 5 === 0;
        this.showBanner(isBoss ? '보스 등장!' : '좀비가 몰려온다!', isBoss ? '#ff6b6b' : '#fff');
        if (isBoss) Sfx.bossAlarm(); else Sfx.start();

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
        list.forEach((type, i) => this.time.delayedCall(1200 + i * interval, () => this.spawnEnemy(type, this.routes[i % this.routes.length])));
    }

    spawnEnemy(typeKey, route) {
        if (this.finished) return;
        const t = ENEMY_TYPES[typeKey];
        const w = this.stage;
        const start = route.curve.getStartPoint();
        const enemy = this.add.image(start.x, start.y, 'enemy_' + typeKey).setScale(t.scale).setOrigin(0.5, 0.8).setDepth(5);
        enemy.route = route;
        enemy.toGo = route.length;
        enemy.type = t;
        enemy.baseScale = t.scale;
        enemy.dist = 0;
        enemy.speed = t.speed * Math.min(1.4, 1 + (w - 1) * 0.03);
        enemy.maxHp = Math.ceil(t.hp * Math.pow(1.12, w - 1));
        enemy.hp = enemy.maxHp;
        enemy.reward = t.reward + Math.floor(w / 3);
        enemy.bob = Math.random() * Math.PI * 2;
        enemy.slowUntil = 0;
        enemy.flashUntil = 0;
        enemy.damage = typeKey === 'boss' ? 5 : 1;
        enemy.pending = 0;
        this.enemies.push(enemy);
        this.gameState.toSpawn--;
    }

    stageClear() {
        this.finished = true;
        this.cancelDrag();
        const firstClear = !Save.data.cleared.includes(this.stage);
        const speedNew = !Save.data.speedUnlocked;
        Save.clearStage(this.stage);
        Sfx.stopMusic();
        Sfx.clear();
        this.burst(600, 250, 0xffd93b, 40);
        const notes = [];
        if (firstClear && this.stage < STAGE_COUNT) notes.push(`스테이지 ${this.stage + 1} 열림!`);
        if (speedNew) notes.push('⏩ 2배속 해금!');
        const buttons = [['다시하기', 0x4a3b78, () => this.scene.restart({ stage: this.stage })],
                         ['스테이지 선택', 0x4a3b78, () => this.scene.start('MenuScene')]];
        if (this.stage < STAGE_COUNT) buttons.push(['다음 스테이지', 0x3a9d5d, () => this.scene.start('GameScene', { stage: this.stage + 1 })]);
        this.makeOverlay(`스테이지 ${this.stage} 클리어!`, '#ffd93b', buttons,
            `남은 체력 ❤️ ${this.gameState.health}  ·  점수 ⭐ ${this.gameState.score}` + (notes.length ? '\n' + notes.join('   ') : ''))
            .setVisible(true);
    }

    gameOver() {
        this.finished = true;
        this.gameState.over = true;
        this.cancelDrag();
        Sfx.stopMusic();
        Sfx.lose();
        this.makeOverlay('학교가 점령당했다...', '#FF6B6B', [
            ['다시하기', 0x3a9d5d, () => this.scene.restart({ stage: this.stage })],
            ['스테이지 선택', 0x4a3b78, () => this.scene.start('MenuScene')]
        ], `스테이지 ${this.stage} 실패 · 점수 ⭐ ${this.gameState.score}`).setVisible(true);
    }

    // ---------- 배치 ----------
    isOnPath(x, y) {
        return BODY_POINTS.some(([dx, dy]) =>
            this.pathSamples.some(p => (x + dx - p.x) ** 2 + (y + dy - p.y) ** 2 < ROAD_HALF * ROAD_HALF));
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
        if (this.finished || this.paused) return;
        const inSoundBtn = p.worldY < 60 && p.worldX > 895 && p.worldX <= 995;
        if (this.volPopup.visible && !inSoundBtn) {
            // 막대 위를 누르면 막대가 처리하고, 그 밖을 누르면 닫기만 함
            if (Math.abs(p.worldX - 945) > 130 || Math.abs(p.worldY - 95) > 28) this.showVolume(false);
            return;
        }
        if (p.worldY < 60) {
            if (p.worldX > 1095) this.setPaused(true);
            else if (p.worldX > 995) this.toggleSpeed();
            else if (inSoundBtn) { Sfx.click(); this.showVolume(!this.volPopup.visible); }
            return;
        }
        if (this.spinning) return; // 룰렛 도는 동안은 배치 막음 (위쪽 버튼은 됨)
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
        if (!this.blind) {
            this.ghostRange.fillStyle(ok ? 0x66ff99 : 0xff5555, 0.18).fillCircle(x, y, t.range);
            this.ghostRange.lineStyle(3, ok ? 0x22cc66 : 0xdd3333, 0.9).strokeCircle(x, y, t.range);
        }
        this.guideText.setText(ok ? `${t.name} 여기에 배치! (손을 떼세요)` : (reason || '여기는 안 돼요'));
    }

    endDrag(p) {
        if (!this.dragging) return;
        const x = p.worldX, y = p.worldY;
        const reason = y >= BAR_TOP - 10 ? '' : this.canPlace(x, y);
        this.cancelDrag();
        if (reason === null) this.placeTower(x, y);
        else if (reason) { Sfx.error(); this.flash(reason); }
    }

    cancelDrag() {
        this.dragging = false;
        if (!this.ghost) return;
        this.ghost.setVisible(false);
        this.ghostRange.clear();
        this.showGuide();
    }

    placeTower(x, y) {
        const t = TOWER_TYPES[this.selected];
        const depth = 3 + y / 1000;
        const ring = this.add.image(x, y + 28, 'ring').setTint(t.color).setScale(0.6, 0.3).setAlpha(0).setDepth(2.5);
        const tower = this.add.image(x, y, 'tower_' + t.key).setScale(0.42).setDepth(depth);
        const weapon = this.add.image(x + 14, y + 12, 'weapon_' + t.key).setOrigin(0.5, 0.8).setScale(0.42)
            .setRotation(0.35).setDepth(depth + 0.0005);
        tower.type = t;
        tower.ring = ring;
        tower.weapon = weapon;
        tower.dir = 1;
        tower.lastFired = -9999;
        this.towers.push(tower);
        this.tweens.add({ targets: [tower, weapon], scale: { from: 0.2, to: 0.42 }, duration: 250, ease: 'Back.Out' });
        this.burst(x, y + 20, t.color, 16);
        Sfx.place();

        this.gameState.gold -= t.cost;
        this.updateUI();
    }

    // ---------- 전투: 무기를 뒤로 젖혔다가 적 방향으로 휘두르며 발사 ----------
    fire(t, target) {
        const tt = t.type;
        const wpn = t.weapon;
        const dir = target.x < t.x ? -1 : 1;
        if (dir !== t.dir) {
            t.dir = dir;
            t.setFlipX(dir < 0);
            wpn.setFlipX(dir < 0);
            wpn.x = t.x + 14 * dir;
        }
        const aim = Math.atan2(target.y - 20 - wpn.y, target.x - wpn.x) + Math.PI / 2;
        const windUp = aim - 1.3 * dir;
        const follow = aim + 0.35 * dir;
        const rest = 0.35 * dir;

        // 이전 동작이 남아 있으면 끊고, 크기를 항상 원래대로 고정
        if (t.swing) t.swing.stop();
        this.tweens.killTweensOf([t, wpn]);
        t.setScale(0.42).setRotation(0);
        wpn.setScale(0.42).setRotation(rest);
        t.swing = this.tweens.chain({
            targets: wpn,
            tweens: [
                { rotation: windUp, duration: 90, ease: 'Quad.Out' },
                { rotation: follow, duration: 70, ease: 'Quad.In', onComplete: () => this.release(t, target, windUp, follow) },
                { rotation: rest, duration: 220, delay: 60, ease: 'Sine.InOut' }
            ]
        });
        this.tweens.add({ targets: t, rotation: 0.1 * dir, duration: 90, delay: 90, yoyo: true, ease: 'Sine.Out' });
    }

    release(t, target, from, to) {
        if (this.finished) return;
        const tt = t.type, wpn = t.weapon;
        const len = wpn.displayHeight * 0.8;
        const tipX = wpn.x + Math.sin(wpn.rotation) * len;
        const tipY = wpn.y - Math.cos(wpn.rotation) * len;

        this.swooshList.push({ x: wpn.x, y: wpn.y, r: len, a0: from - Math.PI / 2, a1: to - Math.PI / 2, ccw: t.dir < 0, color: tt.color, life: 1 });
        this.burst(tipX, tipY, tt.color, 6);
        Sfx.shoot(tt.key);
        t.ring.setAlpha(0.9).setRotation(0);
        this.tweens.add({ targets: t.ring, alpha: 0, rotation: 1.2, duration: 380 });

        if (target.dead) target = this.nearestEnemy(t.x, t.y, tt.range);
        if (!target) return;
        const targets = [target];
        // 여러 마리 공격(빙결): 사거리 안에서 아직 안 느려진 적 → 학교에 가까운 적 순으로 추가
        const r2 = tt.range * tt.range;
        const extra = this.enemies
            .filter(e => !e.dead && e !== target && (t.x - e.x) ** 2 + (t.y - e.y) ** 2 <= r2)
            .sort((a, b) => (this.vt < a.slowUntil) - (this.vt < b.slowUntil) || a.toGo - b.toGo);
        targets.push(...extra.slice(0, (tt.multi || 1) - 1));
        for (const tg of targets) {
            let pr = this.projPool.pop();
            if (!pr) pr = this.add.image(0, 0, tt.shot).setDepth(9);
            pr.setTexture(tt.shot).setPosition(tipX, tipY).setScale(tt.splash ? 0.7 : 0.5).setVisible(true);
            pr.target = tg;
            pr.tower = tt;
            pr.dead = false;
            tg.pending += tt.damage;
            this.projectiles.push(pr);
        }
    }

    nearestEnemy(x, y, range) {
        let best = null, bestD = range * range;
        for (const e of this.enemies) {
            if (e.dead) continue;
            const d = (x - e.x) ** 2 + (y - e.y) ** 2;
            if (d < bestD) { best = e; bestD = d; }
        }
        return best;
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
            Sfx.coin();
            this.popText(e.x, e.y - 40, `+${e.reward}`);
        }
    }

    impact(pr) {
        const tt = pr.tower, tg = pr.target;
        tg.pending = Math.max(0, tg.pending - tt.damage);
        if (tt.splash) {
            const c = this.add.image(tg.x, tg.y - 15, 'ring').setTint(0xff7a1a).setDepth(9).setScale(0.3).setAlpha(0.9);
            this.tweens.add({ targets: c, scale: tt.splash / 60, alpha: 0, duration: 320, onComplete: () => c.destroy() });
            this.burst(tg.x, tg.y - 15, 0xff7a1a, 22);
            this.burst(tg.x, tg.y - 15, 0xffe066, 10);
            this.cameras.main.shake(80, 0.003);
            Sfx.boom();
            for (const e of this.enemies) {
                if (!e.dead && Phaser.Math.Distance.Between(tg.x, tg.y, e.x, e.y) < tt.splash) this.hitEnemy(e, tt.damage, tt);
            }
        } else {
            this.burst(tg.x, tg.y - 20, tt.color, tt.key === 'archmage' ? 14 : 8);
            Sfx.hit();
            this.hitEnemy(tg, tt.damage, tt);
        }
    }

    drawSwooshes(dt) {
        this.swooshes.clear();
        for (const s of this.swooshList) {
            s.life -= dt * 5;
            if (s.life <= 0) continue;
            this.swooshes.lineStyle(10 * s.life, s.color, 0.55 * s.life);
            this.swooshes.beginPath();
            this.swooshes.arc(s.x, s.y, s.r, s.a0, s.a1, s.ccw);
            this.swooshes.strokePath();
            this.swooshes.lineStyle(4 * s.life, 0xffffff, 0.8 * s.life);
            this.swooshes.beginPath();
            this.swooshes.arc(s.x, s.y, s.r, s.a0 + (s.a1 - s.a0) * 0.5, s.a1, s.ccw);
            this.swooshes.strokePath();
        }
        if (this.swooshList.length && this.swooshList[0].life <= 0) this.swooshList = this.swooshList.filter(s => s.life > 0);
    }

    showVolume(on) {
        this.volPopup.setVisible(on);
        this.volHit.input.enabled = on;
        this.volHideAt = this.game.loop.time + 3000;
    }

    update(time, delta) {
        if (this.volPopup.visible && (this.finished || this.game.loop.time > this.volHideAt)) this.showVolume(false);
        if (this.paused || this.finished) return;
        const dt = Math.min(delta, 50) * this.speed / 1000;
        this.vt += dt * 1000;
        const vt = this.vt;
        const p = this.tmpVec;

        for (const e of this.enemies) {
            const slowed = vt < e.slowUntil;
            e.dist += e.speed * (slowed ? 0.5 : 1) * dt;
            e.toGo = e.route.length - e.dist;
            if (e.toGo <= 0) {
                e.dead = true;
                this.gameState.health = Math.max(0, this.gameState.health - e.damage);
                this.updateUI();
                this.cameras.main.shake(150, 0.006);
                this.cameras.main.flash(120, 255, 60, 60);
                Sfx.leak();
                if (this.gameState.health <= 0) return this.gameOver();
                continue;
            }
            e.route.curve.getPoint(e.dist / e.route.length, p);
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
            // 이미 죽을 만큼 공격이 날아가는 적은 건너뛰고, 학교에 가장 가까운 적을 노림
            let target = null, fallback = null;
            const r2 = tt.range * tt.range;
            for (const e of this.enemies) {
                if (e.dead || (t.x - e.x) ** 2 + (t.y - e.y) ** 2 > r2) continue;
                if (!fallback || e.toGo < fallback.toGo) fallback = e;
                if (e.pending >= e.hp) continue;
                if (!target || e.toGo < target.toGo) target = e;
            }
            target = target || fallback;
            if (target) {
                this.fire(t, target);
                t.lastFired = vt;
            }
        }

        for (const pr of this.projectiles) {
            let tg = pr.target;
            if (tg.dead) {
                tg = this.nearestEnemy(pr.x, pr.y, 300);
                if (!tg) { pr.dead = true; continue; }
                pr.target = tg;
                tg.pending += pr.tower.damage;
            }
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

        this.drawSwooshes(dt);

        this.hpBars.clear();
        for (const e of this.enemies) {
            if (e.hp >= e.maxHp && e.type !== ENEMY_TYPES.boss) continue;
            const w = e.type === ENEMY_TYPES.boss ? 70 : 40;
            const y = e.y - e.displayHeight * 0.8 - 8;
            this.hpBars.fillStyle(0x000000, 0.6).fillRect(e.x - w / 2 - 1, y - 1, w + 2, 7);
            this.hpBars.fillStyle(e.hp / e.maxHp > 0.4 ? 0x5be37a : 0xff5050, 1).fillRect(e.x - w / 2, y, w * e.hp / e.maxHp, 5);
        }

        if (this.gameState.toSpawn === 0 && this.enemies.length === 0) this.stageClear();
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
    scene: [MenuScene, GameScene]
};

const game = new Phaser.Game(config);
