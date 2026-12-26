// 맵: 9x9칸(한 칸 80px) 정사각형. 메뉴에서 골라 시작, 3·4번 맵은 길이 두 갈래(좀비가 번갈아 옴).
// paths: 칸 좌표로 적은 길의 꺾이는 점(-1 = 화면 밖에서 등장, 마지막 점 = 학교).
// grid: o = 마법소녀 칸, S = 학교, . = 빈 풀밭(장식), # = 길(보기용, 실제 길은 paths)
const CELL = 80;
const MAPS = [
    { paths: [[[-1, 1], [7, 1], [7, 4], [1, 4], [1, 7], [8, 7]]], grid: [
        '.........',
        '########.',
        '.oooooo#.',
        '..oooo.#.',
        '.#######.',
        '.#oooooo.',
        '.#.oooo..',
        '.#######S',
        '.........'] },
    { paths: [[[1, -1], [1, 7], [4, 7], [4, 1], [7, 1], [7, 8]]], grid: [
        '.#.......',
        '.#..####.',
        'o#oo#oo#o',
        'o#oo#oo#o',
        '.#oo#oo#.',
        '.#oo#oo#.',
        '.#..#..#.',
        '.####..#.',
        '.......S.'] },
    { paths: [[[-1, 1], [6, 1], [6, 4], [8, 4]], [[-1, 7], [6, 7], [6, 4], [8, 4]]], grid: [
        '.........',
        '#######..',
        '..oooo#o.',
        '..oooo#o.',
        '......##S',
        '..oooo#o.',
        '..oooo#o.',
        '#######..',
        '.........'] },
    { paths: [[[-1, 1], [2, 1], [2, 4], [5, 4], [5, 1], [8, 1]], [[-1, 7], [7, 7], [7, 1], [8, 1]]], grid: [
        '......o..',
        '###oo###S',
        '.o#oo#o#.',
        '.o#oo#o#.',
        '.o####o#.',
        '..oooo.#.',
        '..o.o.o#.',
        '########.',
        '.........'] }
];
// 칸 좌표 → 픽셀 좌표(칸 가운데)로 바꿔 둔 맵
const MAP_PX = MAPS.map(m => {
    const px = ([c, r]) => [c * CELL + CELL / 2, r * CELL + CELL / 2];
    const cells = (ch) => m.grid.flatMap((row, r) => [...row].map((g, c) => (g === ch ? px([c, r]) : null))).filter(Boolean);
    return { paths: m.paths.map(p => p.map(px)), slots: cells('o'), grass: cells('.'), school: cells('S')[0] };
});

// 랜덤 소환: 값은 고정, 종류는 TOWER_TYPES의 weight 비율로 뽑고 ★1로 나옴.
// 같은 종류·같은 별 2명을 겹치면 별 +1 (최대 ★4). 별마다 데미지·공격 속도·사거리가 오름
const SUMMON_COST = 100;
// 합성: 같은 등급 3명 → 한 단계 위 등급 중 무작위 1명. 신화(4)가 최고
const MERGE_COUNT = 3;
const TOP_GRADE = GRADES.length - 1;
const gradeValue = (g) => SUMMON_COST * MERGE_COUNT ** g; // 그 등급을 만드는 데 든 소환 값
const sellPrice = (g) => Math.floor(gradeValue(g) / 2);
const pickOfGrade = (g, not) => Phaser.Utils.Array.GetRandom(TOWER_TYPES.filter(t => t.grade === g && t !== not));
const rerollCost = (g) => 50 * MERGE_COUNT ** g; // 바꾸기: 같은 등급 다른 마법소녀로
// 강화: 등급 묶음(일반·희귀·영웅·전설+신화)마다 레벨당 공격 +10%, 값은 레벨마다 늘어남
const UP_NAMES = ['일반', '희귀', '영웅', '전설·신화'];
const UP_BASE = [100, 200, 300, 500];
const UP_STEP = 0.1;
const upGroup = (g) => Math.min(g, UP_NAMES.length - 1);
const upCost = (grp, lv) => UP_BASE[grp] * (lv + 1);
// 한 판 = 맵 하나에서 웨이브 50개. 10·20·30·40·50번째는 보스 웨이브(앞에서 사거리 룰렛)
const WAVE_COUNT = 50;
// 업적: [key, 이름, 조건 설명]. 달성은 Save.data.ach에 저장 (보상 없이 기록만)
const ACHIEVEMENTS = [
    ['wave10', '첫 보스 격파', '웨이브 10 깨기'],
    ['legend', '전설의 시작', '전설 마법소녀 만들기'],
    ['myth', '신화 탄생', '신화 마법소녀 만들기'],
    ['perfect20', '완벽한 수비', '체력을 하나도 안 잃고 웨이브 20 깨기'],
    ['nomyth30', '신화 없이도', '신화 없이 웨이브 30 깨기'],
    ['rich', '부자 마법소녀', '골드 5000 모으기'],
    ['upgrade10', '강화 장인', '한 판에서 강화 레벨 합 10'],
    ['map1', '등굣길 지킴이', '맵 1 클리어'],
    ['allmaps', '학교의 수호자', '맵 4개 모두 클리어'],
    ['endless60', '끝없는 싸움', '무한 모드에서 웨이브 60 깨기'],
    ['collect', '마법소녀 수집가', '도감에 마법소녀 24명 모두 모으기'],
    ['zombies', '좀비 박사', '좀비 9종 모두 만나기']
];
const isBossWave = (w) => w % 10 === 0;
// 사거리 숨김 확률: 보스 웨이브 10 30% → 50 50%
const blindChance = (w) => Math.min(0.9, 0.25 + w / 200); // 무한 모드에서 100% 넘지 않게
const MAP_NAMES = ['벚꽃 등굣길', '운동장 지그재그', '두 갈래 교문', '미로 정원'];
const MAP_HP = [1.6, 1.6, 1.3, 1.3]; // 뒤 맵일수록 좀비 체력 배수
const START_GOLD = 500;
const waveBonus = (w) => 30 + w * 4;
// 좀비가 오기 전 준비 시간: 첫 웨이브 10초, 그다음부터 5초
const prepSeconds = (w) => (w === 1 ? 10 : 5);

// ---------- 화면 배치: 폰을 세로로 들면 세로 화면, 가로(또는 PC)면 가로 화면 ----------
const isPortrait = () => window.innerHeight > window.innerWidth;
// 짧은 쪽은 720으로 두고, 긴 쪽은 기기 화면 비율에 맞춰 늘려서 빈 띠 없이 꽉 채움
const screenSize = (port) => {
    const r = port ? window.innerHeight / window.innerWidth : window.innerWidth / window.innerHeight;
    const long = Math.round(Phaser.Math.Clamp(720 * r, port ? 1180 : 1100, 1600));
    return port ? { w: 720, h: long } : { w: long, h: 720 };
};
// 맵(필드)에서 화면에 보여줄 부분 (맵 좌표). 필드 카메라가 이 부분을 필드 칸에 맞춰 키우거나 줄임
const FIELD_VIEW = { x: 0, y: 0, w: 720, h: 720 };
// 좀비까지 거리의 제곱: 발끝(e.y)이 아니라 눈에 보이는 몸 가운데로 잼 (원 안에 몸이 보이면 공격)
// AI 좀비 그림이 가늘어서 옆으로 살짝 넓혀 통통하게 보이게 함
const ZOMBIE_WIDE = 1.25;
const distSq = (x, y, e) => (x - e.x) ** 2 + (y - (e.y - e.displayHeight * 0.3)) ** 2;
function layout(scene) {
    const W = scene.scale.width, H = scene.scale.height, port = H > W;
    const top = port ? 76 : 64;
    const field = port ? { x: 0, y: top, w: W, h: 720 } : { x: 0, y: top, w: W - 400, h: H - top };
    const panel = port ? { x: 0, y: top + 720, w: W, h: H - top - 720 } : { x: W - 400, y: top, w: 400, h: H - top };
    return { W, H, port, top, field, panel };
}

// 한글·이모지는 Phaser 기본 측정 글자보다 키가 커서 윗부분이 잘림 → 모든 글씨에 측정 글자와 위 여백 추가
const addText = Phaser.GameObjects.GameObjectFactory.prototype.text;
Phaser.GameObjects.GameObjectFactory.prototype.text = function (x, y, text, style) {
    return addText.call(this, x, y, text, { testString: '|MÉqgy학💰⭐🔒', padding: { top: 2 }, ...style });
};

// ---------- 저장 (폰 브라우저에 진행 상황 보관) ----------
// unlocked: 열린 맵 수, cleared: 50웨이브까지 깬 맵 번호(0부터), best: 맵별 최고 웨이브
const Save = {
    key: 'gakuen_defense_save_v2',
    data: { unlocked: 1, cleared: [], best: {}, speedUnlocked: false, seen: [], seenZ: [], ach: [], tutorialDone: false },
    load() {
        try {
            const raw = localStorage.getItem(this.key);
            const d = raw && JSON.parse(raw);
            // 모양이 이상한 기록은 무시 (웨이브 클리어 때 멈추는 것 방지)
            if (d && Number.isFinite(d.unlocked) && Array.isArray(d.cleared) && d.best && typeof d.best === 'object') Object.assign(this.data, d);
            for (const k of ['seen', 'seenZ', 'ach']) if (!Array.isArray(this.data[k])) this.data[k] = [];
        } catch (e) { console.warn('저장 기록을 못 읽음', e); }
        return this.data;
    },
    write() {
        try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e) { console.warn('저장 실패', e); }
    },
    // 도감: 처음 만난 마법소녀 기록
    // list: 'seen'(마법소녀) / 'seenZ'(좀비) / 'ach'(업적). 새로 넣었으면 true
    see(key, list = 'seen') {
        if (this.data[list].includes(key)) return false;
        this.data[list].push(key);
        this.write();
        return true;
    },
    // 웨이브 w를 깼을 때: 최고 기록, 첫 보스(10웨이브)를 깨면 2배속 해금, 50이면 맵 클리어·다음 맵 열림
    waveCleared(map, w) {
        this.data.best[map] = Math.max(this.data.best[map] || 0, w);
        if (w >= 10) this.data.speedUnlocked = true;
        if (w >= WAVE_COUNT) {
            if (!this.data.cleared.includes(map)) this.data.cleared.push(map);
            this.data.unlocked = Math.min(MAPS.length, Math.max(this.data.unlocked, map + 2));
        }
        this.write();
    }
};
Save.load();

// 색을 밝게/어둡게 (k>0 밝게)
const shade = (c, k) => { const f = (v) => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)); return (f(c >> 16) << 16) | (f((c >> 8) & 255) << 8) | f(c & 255); };
const css = (c, a = 1) => `rgba(${c >> 16},${(c >> 8) & 255},${c & 255},${a})`;
// 반짝이는 둥근 버튼 그림: 위는 밝고 아래는 어두운 색, 위쪽 광택, 아래 그림자 테두리
function btnTexture(scene, w, h, color) {
    w = Math.round(w); h = Math.round(h);
    const key = `btn_${w}_${h}_${color}`;
    canvasTexture(scene, key, w, h, (ctx) => {
        const r = Math.min(16, h / 2.6), d = Math.max(3, Math.round(h * 0.09)); // d: 아래 두께(입체감)
        ctx.fillStyle = css(shade(color, -0.5)); ctx.beginPath(); ctx.roundRect(1, 1, w - 2, h - 2, r); ctx.fill();
        const g = ctx.createLinearGradient(0, 0, 0, h - d);
        g.addColorStop(0, css(shade(color, 0.3))); g.addColorStop(1, css(shade(color, -0.1)));
        ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(1, 1, w - 2, h - 2 - d, r); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.roundRect(6, 4, w - 12, (h - d) * 0.4, r * 0.8); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(2, 2, w - 4, h - 4, r); ctx.stroke();
    });
    return key;
}
// 둥근 판(조작 칸·정보 상자·창): 은은한 위아래 색 차이 + 금빛 테두리
function panelTexture(scene, w, h, color, border = 0xe9c46a, r = 18) {
    w = Math.round(w); h = Math.round(h);
    const key = `panel_${w}_${h}_${color}_${border}_${r}`;
    canvasTexture(scene, key, w, h, (ctx) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, css(shade(color, 0.12))); g.addColorStop(1, css(shade(color, -0.18)));
        ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(2, 2, w - 4, h - 4, r); ctx.fill();
        if (border !== null) {
            ctx.strokeStyle = css(border, 0.9); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(2.5, 2.5, w - 5, h - 5, r); ctx.stroke();
            ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(7, 7, w - 14, h - 14, Math.max(4, r - 5)); ctx.stroke();
        }
    });
    return key;
}

function makeButton(scene, x, y, w, h, label, color, onClick, depth = 60, silent = false) {
    const bg = scene.add.image(x, y, btnTexture(scene, w, h, color)).setDepth(depth);
    const tx = scene.add.text(x, y, label, { fontSize: '28px', color: '#fff', fontStyle: 'bold', stroke: '#000', strokeThickness: 3 })
        .setOrigin(0.5).setDepth(depth + 1);
    bg.setInteractive({ useHandCursor: true });
    // 이 버튼 위에서 누르고 뗐을 때만 동작 (마법소녀를 끌다가 버튼 위에서 떼면 무시)
    let armed = false;
    bg.on('pointerdown', () => { armed = true; scene.tweens.add({ targets: [bg, tx], scale: 0.93, duration: 60, yoyo: true }); });
    bg.on('pointerout', () => { armed = false; });
    bg.on('pointerup', () => { if (!armed) return; armed = false; if (!silent) Sfx.click(); onClick(); });
    return [bg, tx];
}

// 글씨가 폭 w보다 넓으면 그만큼 줄임
function fitText(t, w) {
    t.setScale(1);
    if (t.width > w) t.setScale(w / t.width);
    return t;
}

// 소리 켜기/끄기 버튼 (설정은 폰에 저장됨)
function makeSoundButton(scene, x, y, depth, w = 90) {
    const label = () => (Sfx.muted || Sfx.volume === 0 ? '🔇' : '🔊');
    const bg = scene.add.image(x, y, btnTexture(scene, w, 46, 0x4a3b78)).setDepth(depth);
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
    hit.on('pointerdown', (p) => { dragging = true; set(p.x); });
    scene.input.on('pointermove', (p) => { if (dragging) set(p.x); });
    scene.input.on('pointerup', () => { if (dragging) { dragging = false; Sfx.click(); } });
    return [track, fill, knob, hit];
}

// 화면 방향이 바뀌면 다시 배치하라고 알림
function onRelayout(scene, fn) {
    scene.game.events.on('relayout', fn);
    scene.events.once('shutdown', () => scene.game.events.off('relayout', fn));
}

// ---------- 맵 선택 화면 ----------
class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    preload() {
        preloadAssets(this);
    }

    create() {
        makeFxTextures(this);
        const { W, H, port } = layout(this);
        onRelayout(this, () => this.scene.restart());
        MAP_PX.forEach((m, i) => { if (!this.textures.exists('bg' + i)) bakeBackground(this, m, 'bg' + i).destroy(); });
        if (this.textures.exists('prop_menubg')) { const mb = this.add.image(W / 2, H / 2, 'prop_menubg'); mb.setScale(Math.max(W / mb.width, H / mb.height)); } // AI 메뉴 배경 그림
        else this.add.image(W / 2, H / 2, 'bg0', 'map').setScale(Math.max(W, H) / 720);
        this.add.rectangle(W / 2, H / 2, W, H, 0x1b1430, this.textures.exists('prop_menubg') ? 0.35 : 0.55);
        this.add.particles(0, 0, 'petal', {
            x: { min: -50, max: W - 50 }, y: -10, lifespan: 9000 * H / 600,
            speedX: { min: 20, max: 50 }, speedY: { min: 35, max: 60 },
            rotate: { start: 0, end: 360 }, scale: { min: 0.8, max: 1.4 }, frequency: 350, maxParticles: 40
        });

        const titleY = port ? 170 : 62;
        this.add.text(W / 2, titleY, '학원 디펜스', { fontSize: '64px', color: '#fff', fontStyle: 'bold', stroke: '#c2456b', strokeThickness: 10 }).setOrigin(0.5);
        this.add.text(W / 2, titleY + 56, '좀비로부터 학교를 지켜라!', { fontSize: '24px', color: '#ffe680' }).setOrigin(0.5);

        // 맵 고르기: 맵마다 웨이브 50개. 앞 맵을 클리어해야 다음 맵이 열림
        const save = Save.data;
        const cols = 2, cw = port ? 330 : 380, ch = port ? 200 : 180;
        const gx = W / 2 - (cols - 1) * cw / 2, gy = port ? 400 : 250;
        MAPS.forEach((m, i) => {
            const x = gx + (i % cols) * cw, y = gy + Math.floor(i / cols) * ch;
            const locked = i >= save.unlocked;
            const cleared = save.cleared.includes(i);
            const bg = this.add.image(x, y, panelTexture(this, cw - 20, ch - 20, locked ? 0x3a3446 : 0x4a3b78, cleared ? 0xffd93b : locked ? 0x6a6080 : 0xb9a8e8, 20));
            if (!locked) this.add.image(x - cw / 2 + 80, y, 'bg' + i, 'map').setScale(110 / 720);
            const tx = locked ? x : x + 50;
            this.add.text(tx, y - 40, locked ? '🔒' : `맵 ${i + 1}`, { fontSize: '22px', color: '#b9a8e8' }).setOrigin(0.5);
            this.add.text(tx, y, MAP_NAMES[i], { fontSize: '26px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5);
            this.add.text(tx, y + 40, cleared ? `★ 클리어${save.best[i] > WAVE_COUNT ? ` · 최고 ${save.best[i]}` : ''}` : locked ? '앞 맵을 클리어하면 열려요' : `최고 웨이브 ${save.best[i] || 0}/${WAVE_COUNT}`,
                { fontSize: '18px', color: cleared ? '#ffd93b' : '#ffe680' }).setOrigin(0.5);
            if (locked) {
                bg.setInteractive().on('pointerup', () => { Sfx.error(); this.toast(`${MAP_NAMES[i - 1]}을(를) 먼저 클리어하세요!`); });
            } else {
                bg.setInteractive({ useHandCursor: true });
                bg.on('pointerup', () => { Sfx.click(); this.scene.start('GameScene', { map: i }); });
            }
        });
        const noteY = gy + Math.ceil(MAPS.length / cols) * ch - 40;
        this.add.text(W / 2, noteY, save.speedUnlocked ? '⏩ 2배속 사용 가능' : '🔒 2배속: 웨이브 10(첫 보스)을 깨면 열려요',
            { fontSize: '20px', color: save.speedUnlocked ? '#8dffb0' : '#cccccc' }).setOrigin(0.5);
        makeButton(this, W / 2 - 150, noteY + 62, 280, 60, `📖 도감  ${save.seen.length}/${TOWER_TYPES.length}`, 0x7b4fd6, () => this.openCodex(), 5)[1].setFontSize(24);
        makeButton(this, W / 2 + 150, noteY + 62, 280, 60, `🏆 업적  ${save.ach.length}/${ACHIEVEMENTS.length}`, 0xb5832a, () => this.openAch(), 5)[1].setFontSize(24);

        // 마법소녀들: 가로면 양쪽 아래 구석, 세로면 아래에 한 줄
        ['cat', 'fox', 'ninetail', 'moonrabbit'].forEach((k, i) => {
            const x = port ? W / 2 + (i - 1.5) * 130 : (i < 2 ? 70 + i * 60 : W - 130 + (i - 2) * 60);
            const y = port ? noteY + 170 : H - 90;
            const g = this.add.image(x, y, 'tower_' + k).setScale(port ? 0.7 : 0.55);
            this.tweens.add({ targets: g, y: y - 15, duration: 700 + i * 120, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
        });

        this.toastText = this.add.text(W / 2, titleY + 95, '', { fontSize: '22px', color: '#fff', backgroundColor: '#c2456b', padding: { x: 12, y: 5 } })
            .setOrigin(0.5).setAlpha(0).setDepth(10);

        const snd = makeSoundButton(this, W - 60, 40, 10);
        snd.bg.setInteractive({ useHandCursor: true }).on('pointerup', () => snd.toggle());
        makeVolumeSlider(this, W - 300, 40, 170, 10, () => snd.refresh());
        Sfx.playMusic(132);
    }

    // 도감: 만난 마법소녀는 그림·이름, 아직 못 만난 마법소녀는 검은 그림자. 누르면 설명
    openCodex(tab = 'girls') {
        const { W, H, port } = layout(this), seen = Save.data.seen;
        if (this.codex) this.codex.destroy();
        const box = this.codex = this.add.container(0, 0).setDepth(20);
        box.add(this.add.rectangle(W / 2, H / 2, W, H, 0x1b1430).setInteractive());
        const info = this.add.text(W / 2, 40, `📖 도감  ${seen.length}/${TOWER_TYPES.length}  ·  눌러서 설명 보기`, { fontSize: '24px', color: '#ffe680', fontStyle: 'bold', align: 'center', wordWrap: { width: W - 320 } }).setOrigin(0.5);
        box.add(info);
        box.add(makeButton(this, W - 50, 40, 60, 56, '✕', 0x4a3b78, () => { box.destroy(); this.codex = null; }, 21));
        const tabBtn = makeButton(this, 80, 40, 130, 52, tab === 'girls' ? '🧟 좀비' : '✨ 마법소녀', 0x7b4fd6, () => this.openCodex(tab === 'girls' ? 'zombies' : 'girls'), 21);
        fitText(tabBtn[1].setFontSize(20), 120);
        box.add(tabBtn);
        if (tab === 'zombies') return this.codexZombies(box, info);
        const cw = Math.min(150, (W - 40) / 6), rowH = port ? 180 : 122, top = port ? 120 : 82;
        GRADES.forEach((gr, gi) => {
            const list = TOWER_TYPES.filter(t => t.grade === gi), y0 = top + gi * rowH;
            box.add(this.add.rectangle(W / 2, y0 + rowH / 2 - 4, cw * 6 + 10, rowH - 8, gr.hex, 0.14).setStrokeStyle(2, gr.hex, 0.6));
            list.forEach((t, i) => {
                const x = W / 2 + (i - (list.length - 1) / 2) * cw, has = seen.includes(t.key);
                const img = this.add.image(x, y0 + rowH * 0.4, 'tower_' + t.key).setScale(port ? 0.55 : 0.4);
                if (!has) img.setTint(0x000000).setAlpha(0.6);
                const name = this.add.text(x, y0 + rowH - 22, has ? t.name.replace(' 마법소녀', '') : '???', { fontSize: '15px', color: has ? gr.color : '#777' }).setOrigin(0.5);
                fitText(name, cw - 6);
                img.setInteractive({ useHandCursor: true }).on('pointerup', () => {
                    Sfx.click();
                    info.setText(has ? `${'★'.repeat(gi + 1)} ${t.name} — ${t.desc}` : `${'★'.repeat(gi + 1)} 아직 못 만났어요`);
                });
                box.add([img, name]);
            });
        });
    }

    // 도감 좀비 탭: 일반 좀비 6종 / 보스 3종
    codexZombies(box, info) {
        const { W, port } = layout(this), seenZ = Save.data.seenZ, keys = Object.keys(ENEMY_TYPES);
        info.setText(`🧟 좀비 도감  ${seenZ.length}/${keys.length}  ·  눌러서 설명 보기`);
        const rows = [keys.filter(k => !ENEMY_TYPES[k].boss), keys.filter(k => ENEMY_TYPES[k].boss)];
        const cw = Math.min(170, (W - 40) / 6), rowH = port ? 230 : 190, top = port ? 140 : 100;
        rows.forEach((row, ri) => {
            const y0 = top + ri * (rowH + 20);
            box.add(this.add.rectangle(W / 2, y0 + rowH / 2, cw * 6 + 10, rowH, ri ? 0xff3d3d : 0x5be37a, 0.12).setStrokeStyle(2, ri ? 0xff6b6b : 0x5be37a, 0.6));
            row.forEach((k, i) => {
                const e = ENEMY_TYPES[k], has = seenZ.includes(k), x = W / 2 + (i - (row.length - 1) / 2) * cw;
                const img = this.add.image(x, y0 + rowH * 0.45, 'enemy_' + k).setScale(Math.min(0.7, e.scale * (port ? 1.5 : 1.25)));
                if (!has) img.setTint(0x000000).setAlpha(0.6);
                const name = this.add.text(x, y0 + rowH - 22, has ? e.name.replace(/ ?좀비 ?/, '') : '???', { fontSize: '16px', color: has ? (ri ? '#ff9e9e' : '#c8ffc8') : '#777' }).setOrigin(0.5);
                fitText(name, cw - 6);
                img.setInteractive({ useHandCursor: true }).on('pointerup', () => { Sfx.click(); info.setText(has ? `${e.name} — ${e.desc}` : '아직 못 만났어요'); });
                box.add([img, name]);
            });
        });
    }

    // 업적 목록
    openAch() {
        const { W, H } = layout(this), got = Save.data.ach;
        const box = this.add.container(0, 0).setDepth(20);
        box.add(this.add.rectangle(W / 2, H / 2, W, H, 0x1b1430).setInteractive());
        box.add(this.add.text(W / 2, 40, `🏆 업적  ${got.length}/${ACHIEVEMENTS.length}`, { fontSize: '28px', color: '#ffd93b', fontStyle: 'bold' }).setOrigin(0.5));
        box.add(makeButton(this, W - 50, 40, 60, 56, '✕', 0x4a3b78, () => box.destroy(), 21));
        const rowH = Math.min(70, (H - 100) / ACHIEVEMENTS.length), rw = Math.min(640, W - 40);
        ACHIEVEMENTS.forEach(([key, name, desc], i) => {
            const y = 90 + i * rowH + rowH / 2, has = got.includes(key);
            box.add(this.add.rectangle(W / 2, y, rw, rowH - 6, has ? 0x5a4a20 : 0x2b2140).setStrokeStyle(2, has ? 0xffd93b : 0x4a3b78));
            box.add(this.add.text(W / 2 - rw / 2 + 16, y, `${has ? '🏆' : '🔒'} ${name}`, { fontSize: '20px', color: has ? '#ffd93b' : '#aaa', fontStyle: 'bold' }).setOrigin(0, 0.5));
            box.add(fitText(this.add.text(W / 2 + rw / 2 - 16, y, desc, { fontSize: '17px', color: has ? '#fff' : '#888' }).setOrigin(1, 0.5), rw / 2 - 10));
        });
    }

    toast(msg) {
        this.toastText.setText(msg).setAlpha(1);
        this.tweens.killTweensOf(this.toastText);
        this.tweens.add({ targets: this.toastText, alpha: 0, delay: 1200, duration: 400 });
    }
}

// ---------- 게임 화면 (맵·전투). 위쪽 바, 카드, 안내, 일시정지 같은 화면 글씨는 Hud가 맡음 ----------
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    init(data) {
        this.mapId = (data && data.map) || 0;
        this.upLv = UP_NAMES.map(() => 0);
        this.bossShown = {};
        this.tutStep = 0;
        this.endless = false;
        this.hadMyth = false;
    }

    upMul(grade) { return 1 + UP_STEP * this.upLv[upGroup(grade)]; }

    preload() {
        preloadAssets(this);
    }

    create() {
        this.gameState = { gold: START_GOLD, health: 20, wave: 1, score: 0, toSpawn: -1, over: false };
        this.selectedTower = null;
        this.paused = false;
        this.time.paused = false; // 일시정지 화면에서 맵 선택으로 나가면 시계·움직임이 멈춘 채 남아 있어서 풀어 줌
        this.tweens.resumeAll();
        this.finished = false;
        this.result = null;
        this.speed = 1;
        this.time.timeScale = 1;
        this.tweens.timeScale = 1;
        this.vt = 0;
        this.tmpVec = new Phaser.Math.Vector2();
        this.hud = null;

        const mi = this.mapId, map = MAP_PX[mi];
        this.routes = map.paths.map(points => {
            const curve = new Phaser.Curves.Path(points[0][0], points[0][1]);
            points.slice(1).forEach(([x, y]) => curve.lineTo(x, y));
            return { curve, length: curve.getLength() };
        });
        this.slots = map.slots.map(([x, y]) => ({ x, y, tower: null }));

        makeFxTextures(this);
        bakeBackground(this, map, 'bg' + mi);
        this.add.image(map.school[0], map.school[1] + 30, 'school').setOrigin(0.5, 1).setScale(0.3).setDepth(4.9);
        this.cameras.main.setBackgroundColor('#7EC850');
        this.applyCamera();
        onRelayout(this, () => {
            this.applyCamera();
            if (this.hud) this.hud.scene.restart({ game: this });
        });

        this.enemies = [];
        this.towers = [];
        this.projectiles = [];
        this.projPool = [];
        this.popPool = [];
        this.hpBars = this.add.graphics().setDepth(15);
        this.swooshes = this.add.graphics().setDepth(8.5);
        this.swooshList = [];

        this.createFx();
        this.banner = this.add.text(360, 300, '', { fontSize: '56px', color: '#fff', fontStyle: 'bold', stroke: '#2b1f4a', strokeThickness: 8, align: 'center' })
            .setOrigin(0.5).setDepth(30).setAlpha(0);

        this.ghost = this.add.image(0, 0, 'tower_' + TOWER_TYPES[0].key).setScale(0.42).setAlpha(0.75).setDepth(8).setVisible(false);
        this.rangeGfx = this.add.graphics().setDepth(2.6); // 고른 마법소녀의 사거리 원
        this.slotGfx = this.add.graphics().setDepth(2.7);  // 끌 때 놓을 칸 표시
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
            this.scene.stop('Hud');
        });
        this.scene.launch('Hud', { game: this });

        Sfx.playMusic(132);
        this.blind = false;
        this.showBanner(MAP_NAMES[mi], '#fff');
        this.time.delayedCall(1300, () => this.nextWave());
    }

    // 다음 웨이브 준비: 보스 웨이브면 사거리 룰렛 → 준비 시간 → 웨이브 시작
    nextWave() {
        if (this.finished) return;
        const w = this.gameState.wave;
        this.blind = false;
        this.drawRange();
        if (this.hud) this.hud.refreshInfo();
        if (isBossWave(w) && this.mapId > 0) this.spinRoulette(blindChance(w)); // 첫 맵은 초보용이라 룰렛 없음
        else this.startPrep();
    }

    // 필드 카메라: 맵의 보여줄 부분(FIELD_VIEW)을 화면의 필드 칸에 꽉 차게 맞춤
    applyCamera() {
        const f = layout(this).field, cam = this.cameras.main;
        cam.setViewport(f.x, f.y, f.w, f.h);
        cam.setZoom(Math.min(f.w / FIELD_VIEW.w, f.h / FIELD_VIEW.h));
        cam.centerOn(FIELD_VIEW.x + FIELD_VIEW.w / 2, FIELD_VIEW.y + FIELD_VIEW.h / 2);
    }

    inField(p) {
        const c = this.cameras.main;
        return p.x >= c.x && p.x < c.x + c.width && p.y >= c.y && p.y < c.y + c.height;
    }

    fieldPoint(p) {
        return this.cameras.main.getWorldPoint(p.x, p.y);
    }

    // 사거리 룰렛: 돌아가다 멈춘 칸이 '사거리 숨김!'이면 이번 판은 배치할 때 사거리 원이 안 보임
    spinRoulette(chance) {
        this.spinning = true;
        this.blind = Math.random() < chance;
        const R = 128, blindA = chance * Math.PI * 2, cx = 360, cy = 330;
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
                this.drawRange();
                this.burst(cx, cy - R - 10, this.blind ? 0xff4f86 : 0x5be37a, 24);
                this.burst(cx, cy - R - 10, 0xffd93b, 14);
                this.tweens.add({ targets: caption, scale: 1.15, duration: 160, yoyo: true, ease: 'Back.Out' });
                this.time.delayedCall(1100, () => {
                    parts.forEach(o => { this.tweens.killTweensOf(o); o.destroy(); });
                    this.spinning = false;
                    if (this.hud) this.hud.refreshInfo();
                    this.startPrep();
                });
            }
        });
    }

    // 좀비가 오기 전 10초 배치 시간 (게임 시간 기준이라 일시정지·2배속을 따름)
    startPrep() {
        if (this.finished) return;
        this.prepText = this.add.text(360, 36, '', { fontSize: '28px', color: '#ffe680', fontStyle: 'bold', stroke: '#2b1f4a', strokeThickness: 6 })
            .setOrigin(0.5).setDepth(25);
        const w = this.gameState.wave;
        let left = prepSeconds(w);
        const text = this.prepText;
        const tick = () => {
            if (this.finished || !text.scene) return; // 판을 나갔다 오면 예전 판 글씨가 지워져 있음 (그대로 쓰면 게임이 멈춤)
            if (left === 0) { text.destroy(); return this.startWave(); }
            text.setText(`⏳ 웨이브 ${w} 준비 ${left}초` + (this.blind ? '  ·  🙈 사거리 숨김!' : ''));
            left--;
            this.time.delayedCall(1000, tick);
        };
        tick();
    }

    // ---------- 이펙트 ----------
    createFx() {
        this.petals = this.add.particles(0, 0, 'petal', {
            x: { min: -50, max: 700 }, y: -10,
            lifespan: 12000, speedX: { min: 20, max: 50 }, speedY: { min: 35, max: 60 },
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

        // 별빛 마법소녀에게 공격 속도를 받는 마법소녀 주변에 올라가는 금빛 별빛
        this.buffFx = this.add.particles(0, 0, 'spark', {
            lifespan: 900, speedY: { min: -70, max: -35 }, speedX: { min: -15, max: 15 }, scale: { start: 0.55, end: 0 },
            alpha: { start: 1, end: 0 }, tint: [0xfff3a0, 0xffd6f4, 0xffffff], blendMode: 'ADD', emitting: false, maxParticles: 200
        }).setDepth(9);

        this.fxEmitters = [this.petals, this.trailFx, this.burstFx, this.puffFx, this.buffFx];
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

    // 화면 글씨는 Hud에 맡김 (Hud가 아직 준비 전이면 Hud가 시작할 때 스스로 채움)
    updateUI() {
        if (this.gameState.gold >= 5000) this.achieve('rich');
        if (this.hud) this.hud.updateUI();
    }
    showGuide() { if (this.hud) this.hud.showGuide(); }
    flash(msg) { if (this.hud) this.hud.flash(msg); }
    setGuide(msg) { if (this.hud) this.hud.guideText.setText(msg); }

    showBanner(msg, color) {
        this.banner.setText(msg).setColor(color || '#fff').setAlpha(1).setScale(0.6);
        this.tweens.add({ targets: this.banner, scale: 1, duration: 300, ease: 'Back.Out' });
        this.tweens.add({ targets: this.banner, alpha: 0, delay: 1300, duration: 400 });
    }

    // ---------- 일시정지 / 배속 ----------
    setPaused(on) {
        this.paused = on;
        this.time.paused = on;
        Sfx.pauseMusic(on);
        if (on) Sfx.pause(); else Sfx.resume();
        if (on) {
            this.tweens.pauseAll();
            this.fxEmitters.forEach(e => e.pause());
            this.cancelDrag();
        } else {
            this.tweens.resumeAll();
            this.fxEmitters.forEach(e => e.resume());
        }
        if (this.hud) this.hud.showPause(on);
    }

    toggleSpeed() {
        if (!Save.data.speedUnlocked) { Sfx.error(); return this.flash('🔒 2배속은 웨이브 10(첫 보스)을 깨면 열려요!'); }
        Sfx.click();
        this.speed = this.speed === 1 ? 2 : 1;
        this.time.timeScale = this.speed;
        this.tweens.timeScale = this.speed;
        this.fxEmitters.forEach(e => { e.timeScale = this.speed; });
        if (this.hud) this.hud.refreshButtons();
    }

    // ---------- 웨이브 ----------
    startWave() {
        const w = this.gameState.wave;
        this.updateUI();
        const isBoss = isBossWave(w);
        this.showBanner(isBoss ? `웨이브 ${w}\n보스 등장!` : `웨이브 ${w}`, isBoss ? '#ff6b6b' : '#fff');
        if (isBoss) { Sfx.bossAlarm(); Sfx.playMusic(150); } else Sfx.start();

        const count = Math.min(6 + w, 30);
        // 웨이브가 올라갈수록 특수 좀비가 섞임: [종류, 처음 나오는 웨이브, 웨이브당 확률 증가, 최대 확률]
        const mix = [['runner', 3, 0.04, 0.3], ['swimmer', 5, 0.02, 0.15], ['tank', 6, 0.02, 0.25],
                     ['broadcaster', 8, 0.015, 0.1], ['nurse', 12, 0.01, 0.08]];
        const list = [];
        for (let i = 0; i < count; i++) {
            let r = Math.random(), type = 'walker';
            for (const [k, from, step, max] of mix) {
                const ch = w >= from ? Math.min(max, step * (w - from + 1)) : 0;
                if (r < ch) { type = k; break; }
                r -= ch;
            }
            list.push(type);
        }
        if (isBoss) list.push(...(BOSS_WAVES[w] || BOSS_WAVES[WAVE_COUNT])); // 무한 모드(51~)는 마지막 보스 3명

        this.waveSpawned = false;
        this.gameState.toSpawn = list.length;
        const interval = Math.max(350, 800 - w * 10);
        list.forEach((type, i) => this.time.delayedCall(1200 + i * interval, () => this.spawnEnemy(type, this.routes[i % this.routes.length])));
    }

    // 웨이브 하나를 다 막았을 때: 보너스 골드 → 50이면 맵 클리어, 아니면 다음 웨이브
    waveClear() {
        const w = this.gameState.wave;
        this.gameState.toSpawn = -1;
        Save.waveCleared(this.mapId, w);
        this.checkWaveAch(w);
        if (w >= WAVE_COUNT && !this.endless) return this.mapClear();
        const bonus = waveBonus(w);
        this.gameState.gold += bonus;
        this.gameState.wave++;
        Sfx.coin();
        if (isBossWave(w)) Sfx.playMusic(132);
        this.showBanner(`웨이브 ${w} 방어 성공!\n💰 +${bonus}`, '#ffd93b');
        if (this.hud) this.hud.refreshButtons(); // 10웨이브를 깨면 2배속이 열림
        this.updateUI();
        this.time.delayedCall(1300, () => this.nextWave());
    }

    spawnEnemy(typeKey, route) {
        if (this.finished) return;
        const t = ENEMY_TYPES[typeKey];
        const w = this.gameState.wave;
        const start = route.curve.getStartPoint();
        const enemy = this.add.image(start.x, start.y, 'enemy_' + typeKey).setScale(t.scale * ZOMBIE_WIDE, t.scale).setOrigin(0.5, 0.8).setDepth(5);
        this.tweens.add({ targets: enemy, alpha: { from: 0, to: 1 }, duration: 250 }); // 넓은 화면에선 등장 지점이 보여서 스르륵 나타나게
        enemy.route = route;
        enemy.toGo = route.length;
        enemy.type = t;
        enemy.baseScale = t.scale;
        enemy.dist = 0;
        enemy.speed = t.speed * Math.min(1.4, 1 + (w - 1) * 0.01);
        enemy.maxHp = Math.ceil(t.hp * Math.pow(1.11, w - 1) * MAP_HP[this.mapId]);
        enemy.hp = enemy.maxHp;
        enemy.reward = t.reward + Math.floor(w / 5);
        enemy.bob = Math.random() * Math.PI * 2;
        enemy.slowUntil = 0;
        enemy.flashUntil = 0;
        enemy.damage = typeKey === 'principal' ? 8 : t.boss ? 5 : 1;
        enemy.pending = 0;
        enemy.stunUntil = 0;
        enemy.poisonUntil = 0;
        enemy.poisonDps = 0;
        enemy.hasteUntil = 0;
        enemy.nextHeal = this.vt + 2000;
        this.enemies.push(enemy);
        this.gameState.toSpawn--;
        if (Save.see(typeKey, 'seenZ') && Save.data.seenZ.length >= Object.keys(ENEMY_TYPES).length) this.achieve('zombies');
        // 보스는 판마다 처음 나올 때 소개 카드
        if (t.boss && !this.bossShown[typeKey]) {
            this.bossShown[typeKey] = true;
            if (this.hud) this.hud.bossIntro(typeKey);
        }
    }

    // 결과 화면 내용은 this.result에 두고 Hud가 그림 (화면 방향이 바뀌어 Hud를 다시 그려도 유지)
    mapClear() {
        this.finished = true;
        this.cancelDrag();
        Sfx.stopMusic();
        Sfx.clear();
        this.burst(360, 300, 0xffd93b, 40);
        const next = this.mapId + 1;
        const buttons = [['다시하기', 0x4a3b78, () => this.scene.restart({ map: this.mapId })],
                         ['맵 선택', 0x4a3b78, () => this.scene.start('MenuScene')]];
        buttons.push(['♾ 무한 모드', 0xc2456b, () => this.goEndless()]);
        if (next < MAPS.length) buttons.push(['다음 맵', 0x3a9d5d, () => this.scene.start('GameScene', { map: next })]);
        this.result = [`${MAP_NAMES[this.mapId]} 클리어!`, '#ffd93b', buttons,
            `웨이브 ${WAVE_COUNT} 모두 방어!  ·  점수 ⭐ ${this.gameState.score}` + (next < MAPS.length ? `\n${MAP_NAMES[next]} 열림!` : '')];
        if (this.hud) this.hud.showResult();
    }

    achieve(key) {
        if (!Save.see(key, 'ach')) return;
        const a = ACHIEVEMENTS.find(x => x[0] === key);
        Sfx.clear();
        if (this.hud) this.hud.achToast(a[1]);
    }

    checkWaveAch(w) {
        if (w >= 10) this.achieve('wave10');
        if (w >= 20 && this.gameState.health >= 20) this.achieve('perfect20');
        if (w >= 30 && !this.hadMyth) this.achieve('nomyth30');
        if (w >= WAVE_COUNT && this.mapId === 0) this.achieve('map1');
        if (Save.data.cleared.length >= MAPS.length) this.achieve('allmaps');
        if (this.endless && w >= 60) this.achieve('endless60');
    }

    // 맵 클리어 뒤 웨이브 51부터 계속 (지금 마법소녀·골드 그대로)
    goEndless() {
        this.endless = true;
        this.finished = false;
        this.result = null;
        this.gameState.wave++;
        Sfx.playMusic(132);
        if (this.hud) this.hud.scene.restart({ game: this });
        this.showBanner('♾ 무한 모드!', '#ff9ecb');
        this.time.delayedCall(1300, () => this.nextWave());
    }

    gameOver() {
        this.finished = true;
        this.gameState.over = true;
        this.cancelDrag();
        Sfx.stopMusic();
        Sfx.lose();
        this.result = ['학교가 점령당했다...', '#FF6B6B', [
            ['다시하기', 0x3a9d5d, () => this.scene.restart({ map: this.mapId })],
            ['맵 선택', 0x4a3b78, () => this.scene.start('MenuScene')]
        ], `웨이브 ${this.gameState.wave}에서 실패 · 최고 기록 웨이브 ${Save.data.best[this.mapId] || 0}\n점수 ⭐ ${this.gameState.score}`];
        if (this.hud) this.hud.showResult();
    }

    // ---------- 칸·소환·합성 ----------
    // 소환: 값을 내고 SUMMON_ODDS 확률로 등급을 뽑은 뒤 그 등급의 마법소녀 1명을 빈 칸 중 아무 데나 놓음
    summon() {
        if (this.finished || this.paused) return;
        const free = this.slots.filter(s => !s.tower);
        if (this.gameState.gold < SUMMON_COST) { Sfx.error(); return this.flash('골드가 부족해요!'); }
        if (!free.length) { Sfx.error(); return this.flash('빈 칸이 없어요! 합성하거나 팔아서 자리를 만드세요'); }
        let r = Math.random() * 100, grade = 0;
        while (grade < TOP_GRADE && r >= SUMMON_ODDS[grade]) r -= SUMMON_ODDS[grade++];
        const type = pickOfGrade(grade);
        this.gameState.gold -= SUMMON_COST;
        const t = this.placeTower(Phaser.Utils.Array.GetRandom(free), type);
        this.flash(`🎲 [${GRADES[grade].name}] ${type.name} 등장!`);
        this.selectTower(t);
        this.updateUI();
    }

    // 마법소녀 1명 = 몸 + 무기 + 발밑 고리 + 등급 글씨. 칸(slot)에 묶여 있음
    placeTower(slot, type) {
        const { x, y } = slot;
        const depth = 3 + y / 1000;
        const ring = this.add.image(x, y + 28, 'ring').setTint(type.color).setScale(0.6, 0.3).setAlpha(0).setDepth(2.5);
        const tower = this.add.image(x, y, 'tower_' + type.key).setScale(0.42).setDepth(depth);
        const weapon = this.add.image(x + 13, y + 19, 'weapon_' + type.weapon).setOrigin(0.5, 0.8).setScale(0.42)
            .setRotation(0.35).setDepth(depth + 0.0005);
        if (this.textures.exists('atk_' + type.key)) weapon.setVisible(false); // 동작 그림이 있는 마법소녀는 손으로 공격
        const g = GRADES[type.grade];
        tower.gradeText = this.add.text(x, y + 37, '★'.repeat(type.grade + 1), { fontSize: '14px', color: g.color, fontStyle: 'bold', stroke: '#2b1f4a', strokeThickness: 4 })
            .setOrigin(0.5).setDepth(depth + 0.001);
        tower.type = type;
        tower.ring = ring;
        tower.weapon = weapon;
        tower.dir = 1;
        tower.lastFired = -9999;
        tower.slot = slot;
        slot.tower = tower;
        tower.dmg = type.damage * this.upMul(type.grade);
        Save.see(type.key);
        if (Save.data.seen.length >= TOWER_TYPES.length) this.achieve('collect');
        if (type.grade >= 3) this.achieve('legend');
        if (type.grade >= 4) { this.achieve('myth'); this.hadMyth = true; }
        tower.rate = type.fireRate;
        tower.range = type.range;
        tower.multi = type.multi || 1;
        tower.chain = type.chain || 0;
        tower.buff = type.buff || 1;
        tower.buffMul = 1;
        this.towers.push(tower);
        this.tweens.add({ targets: [tower, weapon], scale: { from: 0.2, to: 0.42 }, duration: 250, ease: 'Back.Out' });
        this.burst(x, y + 20, type.color, 16);
        if (type.grade >= 3) this.burst(x, y, g.hex, 30);
        Sfx.place();
        return tower;
    }

    removeTower(t) {
        if (t.swing) t.swing.stop();
        this.tweens.killTweensOf([t, t.weapon, t.ring]);
        [t, t.weapon, t.ring, t.gradeText].forEach(o => o.destroy());
        if (t.slot.tower === t) t.slot.tower = null;
        this.towers = this.towers.filter(o => o !== t);
        if (this.selectedTower === t) this.selectTower(null);
    }

    // 칸을 옮기면 몸·무기·고리·등급 글씨를 같이 옮김
    moveTowerTo(t, slot) {
        if (t.slot.tower === t) t.slot.tower = null;
        t.slot = slot;
        slot.tower = t;
        const { x, y } = slot, depth = 3 + y / 1000;
        if (t.swing) t.swing.stop();
        this.tweens.killTweensOf([t, t.weapon]);
        t.setPosition(x, y).setDepth(depth).setScale(0.42).setRotation(0);
        t.weapon.setPosition(x + 13 * t.dir, y + 19).setDepth(depth + 0.0005).setScale(0.42).setRotation(0.35 * t.dir);
        t.ring.setPosition(x, y + 28);
        t.gradeText.setPosition(x, y + 37).setDepth(depth + 0.001);
    }

    // 고른 마법소녀와 함께 합칠 같은 등급 2명: 같은 종류를 먼저, 그다음 가까운 순
    mergeMates(a) {
        if (a.type.grade >= TOP_GRADE) return [];
        const d = (o) => (a.x - o.x) ** 2 + (a.y - o.y) ** 2;
        return this.towers.filter(o => o !== a && o.type.grade === a.type.grade)
            .sort((p, q) => (q.type === a.type) - (p.type === a.type) || d(p) - d(q))
            .slice(0, MERGE_COUNT - 1);
    }

    // 합성 버튼: 같은 등급 3명 → 고른 자리에 윗등급 무작위 1명
    mergeSelected(a = this.selectedTower) {
        if (!a || !this.towers.includes(a) || this.finished || this.paused) return;
        const grade = a.type.grade;
        if (grade >= TOP_GRADE) { Sfx.error(); return this.flash('신화는 최고 등급이에요!'); }
        const mates = this.mergeMates(a);
        if (mates.length < MERGE_COUNT - 1) {
            Sfx.error();
            return this.flash(`[${GRADES[grade].name}] 마법소녀가 ${MERGE_COUNT}명 있어야 해요 (지금 ${mates.length + 1}명)`);
        }
        const slot = a.slot;
        for (const o of [a, ...mates]) {
            this.burst(o.x, o.y, o.type.color, 12);
            this.removeTower(o);
        }
        const type = pickOfGrade(grade + 1);
        const t = this.placeTower(slot, type);
        const g = GRADES[grade + 1];
        this.burst(t.x, t.y, 0xffd93b, 30);
        this.burst(t.x, t.y, g.hex, 30);
        if (grade + 1 >= 3) this.cameras.main.flash(250, 255, 240, 200);
        Sfx.clear();
        this.flash(`✨ 합성 성공! [${g.name}] ${type.name}`);
        this.selectTower(t);
    }

    sellSelected(t = this.selectedTower) {
        if (!t || !this.towers.includes(t) || this.finished || this.paused) return;
        const price = sellPrice(t.type.grade);
        this.gameState.gold += price;
        this.popText(t.x, t.y - 40, `+${price}`);
        this.puffFx.explode(10, t.x, t.y);
        Sfx.coin();
        this.removeTower(t);
        this.updateUI();
    }

    sellAllCommons() {
        if (this.finished || this.paused) return;
        const list = this.towers.filter(t => t.type.grade === 0);
        const price = sellPrice(0) * list.length;
        list.forEach(t => { this.puffFx.explode(6, t.x, t.y); this.removeTower(t); });
        this.gameState.gold += price;
        Sfx.coin();
        this.flash(`💰 일반 ${list.length}명 판매 +${price}`);
        this.drawRange();
        this.updateUI();
    }

    // 바꾸기: 값을 내고 같은 자리에 같은 등급의 다른 마법소녀
    rerollSelected(t = this.selectedTower) {
        if (!t || !this.towers.includes(t) || this.finished || this.paused) return;
        const cost = rerollCost(t.type.grade);
        if (this.gameState.gold < cost) { Sfx.error(); return this.flash('골드가 부족해요!'); }
        this.gameState.gold -= cost;
        const slot = t.slot, type = pickOfGrade(t.type.grade, t.type);
        this.removeTower(t);
        const n = this.placeTower(slot, type);
        this.flash(`🔄 [${GRADES[type.grade].name}] ${type.name}(으)로 바뀌었어요!`);
        this.selectTower(n);
        this.updateUI();
    }

    // 강화: 그 등급 묶음의 마법소녀 공격력이 모두 올라감 (새로 나오는 마법소녀에도 적용)
    upgrade(grp) {
        if (this.finished) return;
        const cost = upCost(grp, this.upLv[grp]);
        if (this.gameState.gold < cost) { Sfx.error(); return this.flash('골드가 부족해요!'); }
        this.gameState.gold -= cost;
        this.upLv[grp]++;
        if (this.upLv.reduce((a, b) => a + b, 0) >= 10) this.achieve('upgrade10');
        for (const t of this.towers) if (upGroup(t.type.grade) === grp) {
            t.dmg = t.type.damage * this.upMul(t.type.grade);
            this.burst(t.x, t.y, GRADES[t.type.grade].hex, 8);
        }
        Sfx.coin();
        this.updateUI();
        if (this.hud) this.hud.refreshInfo();
    }

    selectTower(t) {
        this.selectedTower = t;
        this.drawRange();
        if (this.hud) this.hud.refreshInfo();
    }

    // 고른 마법소녀의 사거리 원 (사거리 숨김 판이면 안 그림)
    drawRange() {
        const t = this.selectedTower;
        this.rangeGfx.clear();
        if (!t) return;
        // 합성 미리보기: 합성 버튼을 누르면 같이 쓰일 2명을 분홍 테두리로 표시
        const mates = this.mergeMates(t);
        if (mates.length >= MERGE_COUNT - 1) {
            this.rangeGfx.lineStyle(4, 0xff7ab0, 0.95);
            mates.forEach(o => this.rangeGfx.strokeEllipse(o.slot.x, o.slot.y + 30, 80, 36)); // 발밑 받침을 분홍으로
        }
        if (this.blind) return;
        this.rangeGfx.fillStyle(t.type.color, 0.12).fillCircle(t.x, t.y, t.range);
        this.rangeGfx.lineStyle(3, t.type.color, 0.8).strokeCircle(t.x, t.y, t.range);
    }

    slotAt(x, y) {
        return this.slots.find(s => Math.abs(s.x - x) <= CELL / 2 && Math.abs(s.y - y) <= CELL / 2) || null;
    }

    // 볼륨 막대가 열려 있던 터치는 막대만 닫고 다른 동작으로 이어지지 않게 함
    volumeBlocks() {
        return this.hud && (this.hud.volPopup.visible || this.hud.volClosedFrame === this.game.loop.frame);
    }

    // 마법소녀를 누르면 고르기, 누른 채 끌면 옮기기(빈 칸) / 합성(같은 종류·별) / 자리 바꾸기(다른 마법소녀)
    onDown(p) {
        if (this.finished || this.paused || this.volumeBlocks() || (this.hud && this.hud.modal) || !this.inField(p)) return;
        const { x, y } = this.fieldPoint(p);
        const slot = this.slotAt(x, y);
        if (!slot || !slot.tower) return this.selectTower(null);
        this.dragFrom = slot;
        this.dragStart = { x: p.x, y: p.y };
        this.dragging = true;
        this.selectTower(slot.tower);
    }

    dragMoved(p) {
        return Math.hypot(p.x - this.dragStart.x, p.y - this.dragStart.y) > (p.wasTouch ? 20 : 12); // 터치는 손떨림 감안
    }

    updateDrag(p) {
        const t = this.dragFrom && this.dragFrom.tower;
        if (!t || !this.dragMoved(p)) return;
        const { x, y } = this.fieldPoint(p);
        this.ghost.setTexture('tower_' + t.type.key).setVisible(this.inField(p)).setPosition(x, y);
        t.setAlpha(0.35);
        const target = this.inField(p) ? this.slotAt(x, y) : null;
        this.slotGfx.clear();
        if (!target || target === this.dragFrom) return this.showGuide();
        const other = target.tower;
        this.slotGfx.lineStyle(4, 0xffffff, 0.95).strokeEllipse(target.x, target.y + 30, 82, 38);
        this.setGuide(other ? '자리 바꾸기 (손을 떼세요)' : '여기로 옮기기 (손을 떼세요)');
    }

    endDrag(p) {
        if (!this.dragging) return;
        const from = this.dragFrom, t = from && from.tower;
        const pt = this.fieldPoint(p);
        const target = this.dragMoved(p) && this.inField(p) ? this.slotAt(pt.x, pt.y) : null;
        this.cancelDrag();
        if (!t || !target || target === from) return;
        const other = target.tower;
        if (other) this.moveTowerTo(other, from);
        this.moveTowerTo(t, target);
        Sfx.place();
        this.selectTower(t);
    }

    cancelDrag() {
        this.dragging = false;
        if (this.dragFrom && this.dragFrom.tower) this.dragFrom.tower.setAlpha(1);
        this.dragFrom = null;
        if (!this.ghost) return;
        this.ghost.setVisible(false);
        this.slotGfx.clear();
        this.showGuide();
    }

    // ---------- 전투: 무기를 뒤로 젖혔다가 적 방향으로 휘두르며 발사 ----------
    fire(t, target) {
        const tt = t.type;
        const wpn = t.weapon;
        const dir = target.x < t.x ? -1 : 1;
        if (dir !== t.dir) {
            t.dir = dir;
            wpn.setFlipX(dir < 0);
            wpn.x = t.x + 13 * dir;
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
        t.setFlipX(dir > 0); // 그림이 왼쪽을 가리켜서 오른쪽 적이면 뒤집음
        this.playAttackAnim(t);
    }

    // Wan 2.2로 만든 공격 동작(팔 뻗기)을 앞으로 재생했다가 거꾸로 되돌림
    playAttackAnim(t) {
        const key = 'atk_' + t.type.key;
        if (!this.textures.exists(key)) return;
        if (t.anim) t.anim.stop();
        const last = this.textures.get(key).frameTotal - 2; // __BASE 프레임 빼고 마지막 번호
        t.setTexture(key, 0);
        t.anim = this.tweens.addCounter({
            from: 0, to: last, duration: 160, yoyo: true, hold: 140, ease: 'Sine.Out',
            onUpdate: (tw) => { if (t.active) t.setFrame(Math.round(tw.getValue())); },
            onComplete: () => { t.anim = null; if (t.active) t.setTexture('tower_' + t.type.key); }
        });
    }

    release(t, target, from, to) {
        if (this.finished) return;
        const tt = t.type, wpn = t.weapon;
        const len = wpn.displayHeight * 0.8;
        const tipX = wpn.x + Math.sin(wpn.rotation) * len;
        const tipY = wpn.y - Math.cos(wpn.rotation) * len;

        this.swooshList.push({ x: wpn.x, y: wpn.y, r: len, a0: from - Math.PI / 2, a1: to - Math.PI / 2, ccw: t.dir < 0, color: tt.color, life: 1 });
        this.burst(tipX, tipY, tt.color, 6);
        Sfx.shoot(tt.sfx);
        t.ring.setAlpha(0.9).setRotation(0);
        this.tweens.add({ targets: t.ring, alpha: 0, rotation: 1.2, duration: 380 });

        if (target.dead) target = this.nearestEnemy(t.x, t.y, t.range);
        if (!target) return;
        const targets = [target];
        // 여러 마리 공격(빙결): 사거리 안에서 아직 안 느려진 적 → 학교에 가까운 적 순으로 추가
        const r2 = t.range * t.range;
        const extra = this.enemies
            .filter(e => !e.dead && e !== target && distSq(t.x, t.y, e) <= r2)
            .sort((a, b) => (this.vt < a.slowUntil) - (this.vt < b.slowUntil) || a.toGo - b.toGo);
        targets.push(...extra.slice(0, t.multi - 1));
        for (const tg of targets) {
            let pr = this.projPool.pop();
            if (!pr) pr = this.add.image(0, 0, tt.shot).setDepth(9);
            pr.setTexture(tt.shot).setPosition(tipX, tipY).setScale(tt.splash ? 0.7 : 0.5).setVisible(true);
            pr.target = tg;
            pr.tower = tt;
            pr.src = t;
            pr.crit = tt.crit && Math.random() < tt.crit; // 치명타: 2.5배
            pr.dmg = t.dmg * (pr.crit ? 2.5 : 1);
            pr.dead = false;
            tg.pending += t.dmg;
            this.projectiles.push(pr);
        }
    }

    nearestEnemy(x, y, range) {
        let best = null, bestD = range * range;
        for (const e of this.enemies) {
            if (e.dead) continue;
            const d = distSq(x, y, e);
            if (d < bestD) { best = e; bestD = d; }
        }
        return best;
    }

    hitEnemy(e, dmg, tower) {
        e.hp -= dmg;
        e.flashUntil = this.vt + 90;
        e.squash = 1;
        if (tower.slow && !e.type.noSlow) { e.slowUntil = this.vt + 1500; e.slowMul = 1 - tower.slow; }
        if (e.hp <= 0) this.killEnemy(e, tower);
    }

    killEnemy(e, tower) {
        if (e.dead) return;
        e.dead = true;
        const reward = e.reward + ((tower && tower.gold) || 0); // 햄스터: 처치 골드 추가
        this.gameState.gold += reward;
        this.gameState.score += reward;
        this.updateUI();
        this.puffFx.explode(10, e.x, e.y - 20);
        Sfx.coin();
        this.popText(e.x, e.y - 40, `+${reward}`);
    }

    impact(pr) {
        const tt = pr.tower, tg = pr.target, t = pr.src;
        tg.pending = Math.max(0, tg.pending - pr.dmg);
        if (tt.splash) {
            const c = this.add.image(tg.x, tg.y - 15, 'ring').setTint(tt.color).setDepth(9).setScale(0.3).setAlpha(0.9);
            this.tweens.add({ targets: c, scale: tt.splash / 60, alpha: 0, duration: 320, onComplete: () => c.destroy() });
            this.burst(tg.x, tg.y - 15, tt.color, 22);
            this.burst(tg.x, tg.y - 15, 0xffe066, 10);
            this.cameras.main.shake(80, 0.003);
            Sfx.boom();
            for (const e of this.enemies) {
                if (!e.dead && Phaser.Math.Distance.Between(tg.x, tg.y, e.x, e.y) < tt.splash) this.hitEnemy(e, pr.dmg, tt);
            }
        } else {
            this.burst(tg.x, tg.y - 20, tt.color, tt.el === 'arcane' || pr.crit ? 14 : 8);
            Sfx.hit();
            this.hitEnemy(tg, pr.dmg, tt);
        }
        if (pr.crit) this.popText(tg.x, tg.y - 58, '치명타!');
        const boss = tg.type.boss;
        if (tt.poison) {
            // 독은 겹치지 않고 더 센 독으로 4초 새로 걸림
            tg.poisonDps = Math.max(this.vt < tg.poisonUntil ? tg.poisonDps : 0, pr.dmg * tt.poison);
            tg.poisonUntil = this.vt + 4000;
            tg.poisonSrc = tt; // 독으로 잡아도 처치 골드 추가가 붙게
        }
        if (tt.knock && !tg.dead) tg.dist = Math.max(0, tg.dist - tt.knock * (boss ? 0.3 : 1));
        if (tt.stun && !tg.dead) tg.stunUntil = this.vt + tt.stun * (boss ? 0.5 : 1);
        if (t.chain) this.chainLightning(tg, t.chain, pr.dmg * 0.7, tt);
    }

    // 번개: 맞은 적에서 가까운 적으로 튀며 연쇄 피해
    chainLightning(from, count, dmg, tt) {
        const hit = new Set([from]);
        const g = this.add.graphics().setDepth(9.5);
        let cur = from;
        for (let i = 0; i < count; i++) {
            let next = null, best = 110 * 110;
            for (const e of this.enemies) {
                if (e.dead || hit.has(e)) continue;
                const d = (cur.x - e.x) ** 2 + (cur.y - e.y) ** 2;
                if (d < best) { best = d; next = e; }
            }
            if (!next) break;
            g.lineStyle(5, tt.color, 0.6).lineBetween(cur.x, cur.y - 20, next.x, next.y - 20);
            g.lineStyle(2, 0xffffff, 1).lineBetween(cur.x, cur.y - 20, next.x, next.y - 20);
            hit.add(next);
            this.hitEnemy(next, dmg, tt);
            cur = next;
        }
        this.tweens.add({ targets: g, alpha: 0, duration: 220, onComplete: () => g.destroy() });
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

    update(time, delta) {
        if (this.paused || this.finished) return;
        const dt = Math.min(delta, 50) * this.speed / 1000;
        this.vt += dt * 1000;
        const vt = this.vt;
        const p = this.tmpVec;

        // 방송부: 주변 좀비 빠르게 / 양호교사: 2초마다 주변 좀비 체력 10% 회복
        for (const a of this.enemies) {
            if (a.type.haste) for (const e of this.enemies) if ((a.x - e.x) ** 2 + (a.y - e.y) ** 2 < 100 * 100) e.hasteUntil = vt + 200;
            if (a.type.heal && vt >= a.nextHeal) {
                a.nextHeal = vt + 2000;
                for (const e of this.enemies) {
                    if (e.dead || e.hp >= e.maxHp || (a.x - e.x) ** 2 + (a.y - e.y) ** 2 > 110 * 110) continue;
                    e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.1);
                    this.burst(e.x, e.y - 20, 0x5be37a, 5);
                }
            }
        }

        for (const e of this.enemies) {
            const slowed = vt < e.slowUntil, stunned = vt < e.stunUntil, poisoned = vt < e.poisonUntil;
            if (poisoned) {
                e.hp -= e.poisonDps * dt;
                if (e.hp <= 0) { this.killEnemy(e, e.poisonSrc); continue; }
            }
            const speedMul = stunned ? 0 : (slowed ? e.slowMul : 1) * (vt < e.hasteUntil ? 1.3 : 1);
            e.dist += e.speed * speedMul * dt;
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
            e.bob += dt * 12 * speedMul;
            e.setPosition(p.x, p.y + 18 - Math.abs(Math.sin(e.bob)) * 6);
            e.setDepth(5 + p.y / 1000);
            if (e.squash > 0) {
                e.squash = Math.max(0, e.squash - dt * 8);
                e.setScale(e.baseScale * ZOMBIE_WIDE * (1 + e.squash * 0.15), e.baseScale * (1 - e.squash * 0.12));
            }
            if (vt < e.flashUntil) e.setTint(0xff6666);
            else if (stunned) e.setTint(0xc8b8ff);
            else if (slowed) e.setTint(0x99ddff);
            else if (poisoned) e.setTint(0xb8ff8a);
            else e.clearTint();
        }

        // 별빛 마법소녀: 사거리 안 다른 마법소녀의 공격 간격을 줄임 (여러 명이면 가장 센 것 하나만)
        for (const t of this.towers) t.buffMul = 1;
        for (const s of this.towers) {
            if (!s.type.support) continue;
            const r2 = s.range * s.range;
            for (const t of this.towers) if (t !== s && (t.x - s.x) ** 2 + (t.y - s.y) ** 2 <= r2) t.buffMul = Math.min(t.buffMul, s.buff);
            if (vt - (s.pulseAt || 0) > 1500) {
                s.pulseAt = vt;
                s.ring.setAlpha(0.9).setRotation(0);
                this.tweens.add({ targets: s.ring, alpha: 0, rotation: 1.2, duration: 600 });
                this.burst(s.x, s.y - 30, s.type.color, 5);
            }
        }

        if (vt - (this.buffSparkAt || 0) > 350) { // 공격 속도를 받는 중인 마법소녀 표시
            this.buffSparkAt = vt;
            for (const t of this.towers) if (t.buffMul < 1) this.buffFx.explode(1, t.x + Phaser.Math.Between(-20, 20), t.y + Phaser.Math.Between(-55, 10));
        }

        for (const t of this.towers) {
            if (!t.dmg || vt - t.lastFired < t.rate * t.buffMul) continue;
            // 이미 죽을 만큼 공격이 날아가는 적은 건너뛰고, 학교에 가장 가까운 적을 노림
            let target = null, fallback = null;
            const r2 = t.range * t.range;
            for (const e of this.enemies) {
                if (e.dead || distSq(t.x, t.y, e) > r2) continue;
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
                tg.pending += pr.dmg;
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
            if (e.hp >= e.maxHp && !e.type.boss) continue;
            const w = e.type.boss ? 70 : 40;
            const y = e.y - e.displayHeight * 0.8 - 8;
            this.hpBars.fillStyle(0x000000, 0.6).fillRect(e.x - w / 2 - 1, y - 1, w + 2, 7);
            this.hpBars.fillStyle(e.hp / e.maxHp > 0.4 ? 0x5be37a : 0xff5050, 1).fillRect(e.x - w / 2, y, w * e.hp / e.maxHp, 5);
        }

        if (this.gameState.toSpawn === 0 && this.enemies.length === 0) this.waveClear();
    }
}

// ---------- 게임 화면 위에 겹치는 화면 글씨 (위쪽 바, 아래/오른쪽 카드 칸, 일시정지·결과 화면) ----------
// 화면 방향이 바뀌면 통째로 다시 그림. 게임 상태는 GameScene(this.g)에 있음
class Hud extends Phaser.Scene {
    constructor() {
        super({ key: 'Hud' });
    }

    init(data) {
        this.g = data.game;
    }

    create() {
        const g = this.g, L = this.L = layout(this);
        g.hud = this;
        this.modal = null; // 씬 객체가 재사용되므로 예전 창 기록 지움
        this.tutHand = null;
        this.events.once('shutdown', () => { if (g.hud === this) g.hud = null; });

        // 위쪽 바: 골드·체력·웨이브·점수 + 소리·배속·일시정지 버튼
        this.add.image(0, 0, panelTexture(this, L.W, L.top, 0x2a1d45, null, 0)).setOrigin(0);
        this.add.rectangle(0, L.top - 3, L.W, 3, 0xe9c46a, 0.85).setOrigin(0);
        const ty = L.top / 2;
        const style = (color) => ({ fontSize: L.port ? '22px' : '26px', color, fontStyle: 'bold' });
        const xs = L.port ? [12, 132, 222, 398] : [24, 220, 380, 620];
        this.goldText = this.add.text(xs[0], ty, '', style('#FFD700')).setOrigin(0, 0.5);
        this.healthText = this.add.text(xs[1], ty, '', style('#FF6B6B')).setOrigin(0, 0.5);
        this.waveText = this.add.text(xs[2], ty, '', style('#4ECDC4')).setOrigin(0, 0.5);
        this.scoreText = this.add.text(xs[3], ty, '', style('#95E1D3')).setOrigin(0, 0.5);

        const bw = L.port ? 64 : 90, gap = 8;
        const bx = (i) => L.W - gap - bw / 2 - i * (bw + gap); // 오른쪽부터 0: 일시정지, 1: 배속, 2: 소리
        const btn = (i, label, onDown) => {
            const bg = this.add.image(bx(i), ty, btnTexture(this, bw, 46, 0x4a3b78)).setDepth(21);
            const tx = this.add.text(bx(i), ty, label, { fontSize: L.port ? '20px' : '24px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5).setDepth(22);
            bg.setInteractive({ useHandCursor: true }).on('pointerdown', onDown);
            return { bg, tx };
        };
        this.pauseBtn = btn(0, 'II', () => { if (!g.finished && !g.paused) g.setPaused(true); });
        this.speedBtn = btn(1, '', () => { if (!g.finished && !g.paused) g.toggleSpeed(); });
        this.soundBtn = makeSoundButton(this, bx(2), ty, 21, bw);
        this.soundBtn.bg.setInteractive({ useHandCursor: true }).on('pointerdown', () => {
            if (g.finished || g.paused) return;
            Sfx.click();
            this.showVolume(!this.volPopup.visible);
        });

        // 🔊를 누르면 아래에 뜨는 볼륨 막대. 다른 곳을 누르거나 3초 지나면 닫힘
        const vx = Math.min(bx(2), L.W - 136), vy = L.top + 36;
        this.volPopup = this.add.container(0, 0).setDepth(40).setVisible(false);
        this.volPopup.add(this.add.rectangle(vx, vy, 260, 56, 0x2b2140, 0.95).setStrokeStyle(2, 0x8a76c8));
        this.volPopup.add(makeVolumeSlider(this, vx - 110, vy, 220, 41, () => {
            this.soundBtn.refresh();
            this.volHideAt = this.game.loop.time + 3000;
        }));
        this.volHit = this.volPopup.list[4];
        this.volHit.input.enabled = false;
        this.input.on('pointerdown', (p, over) => {
            if (!this.volPopup.visible || over.includes(this.volHit) || over.includes(this.soundBtn.bg)) return;
            this.showVolume(false);
            this.volClosedFrame = this.game.loop.frame;
        });

        // 조작 칸 (세로: 맵 아래, 가로: 맵 오른쪽): 안내 · 소환 버튼 · 고른 마법소녀 정보(합성·판매)
        const P = L.panel;
        this.add.image(P.x, P.y, panelTexture(this, P.w, P.h, 0x2b2148, null, 0)).setOrigin(0);
        this.guideText = this.add.text(P.x + P.w / 2, P.y + 26, '',
            { fontSize: '19px', color: '#FFFFFF', backgroundColor: '#000000aa', padding: { x: 10, y: 4 }, align: 'center', wordWrap: { width: P.w - 24 } })
            .setOrigin(0.5).setDepth(21);
        this.createPanel(P);
        // 마법소녀를 끄는 동안 손가락이 조작 칸 위로 가도 GameScene이 놓침 없이 받게 넘겨줌
        this.input.on('pointermove', (p) => { if (g.dragging) g.updateDrag(p); });
        this.input.on('pointerup', (p) => g.endDrag(p));

        this.pauseLayer = this.makeOverlay('일시정지', '#fff', [
            ['계속하기', 0x3a9d5d, () => g.setPaused(false), true],
            ['맵 선택', 0x4a3b78, () => g.scene.start('MenuScene')]
        ]);
        this.pauseLayer.add(this.add.text(L.W / 2 - 185, L.H / 2 - 10, '🔊', { fontSize: '30px' }).setOrigin(0.5));
        this.pauseLayer.add(makeVolumeSlider(this, L.W / 2 - 150, L.H / 2 - 10, 300, 52));

        this.updateUI();
        this.refreshButtons();
        this.showGuide();
        if (g.paused) this.showPause(true);
        if (g.result) this.showResult();
        if (!Save.data.tutorialDone && g.mapId === 0) { g.tutStep = g.tutStep || 0; this.startTutorial(); }
    }

    makeOverlay(title, color, buttons, sub) {
        const L = this.L;
        const layer = this.add.container(0, 0).setDepth(50).setVisible(false);
        layer.add(this.add.rectangle(L.W / 2, L.H / 2, L.W, L.H, 0x000000, 0.6).setInteractive());
        layer.add(this.add.text(L.W / 2, L.H / 2 - (sub ? 110 : 90), title, { fontSize: L.port ? '50px' : '60px', color, fontStyle: 'bold', stroke: '#2b1f4a', strokeThickness: 8, align: 'center' }).setOrigin(0.5));
        if (sub) layer.add(this.add.text(L.W / 2, L.H / 2 - 35, sub, { fontSize: '26px', color: '#ffe680', align: 'center', lineSpacing: 10 }).setOrigin(0.5));
        const total = buttons.length, gap = Math.min(290, (L.W - 40) / total); // 가로 화면: 버튼이 많으면 좁혀서 화면 안에
        buttons.forEach(([label, col, cb, silent], i) => {
            // 가로 화면은 버튼을 옆으로, 세로 화면은 위아래로 나란히
            const x = L.port ? L.W / 2 : L.W / 2 + (i - (total - 1) / 2) * gap;
            const y = L.port ? L.H / 2 + 70 + i * 90 : L.H / 2 + 70;
            const b = makeButton(this, x, y, L.port ? 360 : Math.min(260, gap - 20), 70, label, col, cb, 51, silent);
            fitText(b[1], b[0].width - 16);
            layer.add(b);
        });
        return layer;
    }

    createPanel(P) {
        const g = this.g, cx = P.x + P.w / 2, bw = P.w - 40;
        const sw = Math.round(bw * 0.64), uw = bw - sw - 10;
        this.summonBtn = makeButton(this, P.x + 20 + sw / 2, P.y + 98, sw, 80, `🎲 소환  💰${SUMMON_COST}`, 0x7b4fd6, () => g.summon(), 21, true);
        fitText(this.summonBtn[1], sw - 16);
        this.upBtn = makeButton(this, P.x + 20 + sw + 10 + uw / 2, P.y + 98, uw, 80, '⬆ 강화', 0x2f8f6a, () => this.openUpgrade(), 21);
        fitText(this.upBtn[1], uw - 12);
        const odds = this.add.text(cx, P.y + 156, SUMMON_ODDS.map((p, i) => (p ? `${GRADES[i].name} ${p}%` : '')).filter(Boolean).join(' · ') + ' · 전설·신화는 합성으로',
            { fontSize: '16px', color: '#b9a8e8' }).setOrigin(0.5).setDepth(21);
        fitText(odds, bw);

        // 고른 마법소녀 정보 상자
        const top = P.y + 180, left = P.x + 20, bh = 200;
        this.add.image(cx, top + bh / 2, panelTexture(this, bw, bh, 0x3f3170)).setDepth(21);
        this.infoIcon = this.add.image(left + 52, top + 62, 'tower_' + TOWER_TYPES[0].key).setScale(0.5).setDepth(22);
        this.infoName = this.add.text(left + 110, top + 30, '', { fontSize: '22px', color: '#fff', fontStyle: 'bold' }).setOrigin(0, 0.5).setDepth(22);
        this.infoStats = this.add.text(left + 110, top + 50, '', { fontSize: '17px', color: '#ffe680', wordWrap: { width: bw - 120 }, lineSpacing: 4 })
            .setOrigin(0, 0).setDepth(22); // 위에서 아래로 늘어나게 (줄이 많아져도 이름과 안 겹침)
        this.infoStatsH = bh - 36 - 25 - 8 - 50; // 합성 버튼 위까지
        // 합성·판매 버튼은 그림 아래에 상자 폭을 반씩 나눠 씀 (좁은 가로 화면에서도 글씨가 안 넘치게)
        const btnW = (bw - 40) / 3, by = top + bh - 36, bx = (i) => left + 10 + btnW / 2 + i * (btnW + 10);
        this.btnW = btnW;
        const ask = (grade, msg, fn) => (grade >= 2 ? this.confirm(msg, fn) : fn()); // 영웅 이상은 한 번 더 물어봄
        this.mergeBtn = makeButton(this, bx(0), by, btnW, 50, '✨ 합성', 0xc2456b, () => {
            const t = g.selectedTower;
            if (!t || g.mergeMates(t).length < MERGE_COUNT - 1) return g.mergeSelected(t);
            ask(t.type.grade, `[${GRADES[t.type.grade].name}] ${MERGE_COUNT}명을 합성할까요?\n(분홍 테두리 2명도 같이 사라져요)`, () => g.mergeSelected(t));
        }, 22, true);
        this.rerollBtn = makeButton(this, bx(1), by, btnW, 50, '🔄 바꾸기', 0x2f6f9f, () => {
            const t = g.selectedTower;
            if (t) ask(t.type.grade, `${t.type.name}을(를) 같은 등급\n다른 마법소녀로 바꿀까요? (💰${rerollCost(t.type.grade)})`, () => g.rerollSelected(t));
        }, 22, true);
        this.sellBtn = makeButton(this, bx(2), by, btnW, 50, '판매', 0x4a3b78, () => {
            const t = g.selectedTower;
            if (t) ask(t.type.grade, `${t.type.name}을(를) 팔까요? (+${sellPrice(t.type.grade)})`, () => g.sellSelected(t));
        }, 22, true);
        [this.mergeBtn, this.rerollBtn, this.sellBtn].forEach(b => b[1].setFontSize(22));
        this.infoW = bw - 120; // 이름 글씨가 상자 밖으로 안 나가게 맞출 폭
        makeButton(this, cx, top + bh + 42, bw, 52, '💰 일반 모두 팔기', 0x4a3b78, () => {
            const n = g.towers.filter(t => t.type.grade === 0).length;
            if (!n) { Sfx.error(); return this.flash('팔 일반 마법소녀가 없어요'); }
            this.confirm(`일반 마법소녀 ${n}명을 모두 팔까요?\n(+${sellPrice(0) * n})`, () => g.sellAllCommons());
        }, 21)[1].setFontSize(22);
        this.add.text(cx, top + bh + 94, `같은 등급 ${MERGE_COUNT}명을 합성하면 윗등급 무작위!`, { fontSize: '16px', color: '#b9a8e8' }).setOrigin(0.5).setDepth(21);
        this.refreshInfo();
    }

    // 고른 마법소녀 정보·합성/판매 버튼 다시 그리기
    refreshInfo() {
        const g = this.g, t = g.selectedTower;
        const parts = [this.infoIcon, ...this.mergeBtn, ...this.rerollBtn, ...this.sellBtn];
        parts.forEach(o => o.setVisible(!!t));
        this.summonBtn.forEach(o => o.setAlpha(g.gameState.gold >= SUMMON_COST ? 1 : 0.45));
        if (!t) {
            this.infoName.setText('마법소녀를 눌러서 고르세요').setColor('#fff');
            this.infoStats.setText('누른 채 끌면 다른 칸으로 옮겨요').setScale(1);
            fitText(this.infoName, this.infoW);
            return;
        }
        const tt = t.type, num = (v) => (Math.round(v * 10) / 10).toString();
        const range = g.blind && !g.spinning ? '?' : t.range; // 사거리 숨김 룰렛이면 숫자도 숨김 (도는 중엔 결과 안 들키게)
        this.infoIcon.setTexture('tower_' + tt.key);
        fitText(this.infoName.setText(tt.name), this.infoW);
        this.infoName.setColor(GRADES[tt.grade].color);
        this.infoStats.setText(`${'★'.repeat(tt.grade + 1)} ` + (tt.support
            ? `공격 ${num(t.dmg)} · 사거리 ${range} 안 마법소녀 공격 속도 +${Math.round((1 / t.buff - 1) * 100)}% (✨ 별빛 표시)`
            : `공격 ${num(t.dmg)}${g.upLv[upGroup(tt.grade)] ? ` (강화 Lv.${g.upLv[upGroup(tt.grade)]})` : ''} · ${num(1000 / t.rate)}회/초 · 사거리 ${range}` +
              (tt.splash ? ' · 범위 공격' : '') + (tt.slow ? ` · ${t.multi}마리 감속` : '') +
              (t.chain ? ` · ${t.chain}마리 연쇄` : '') + (tt.poison ? ' · 독' : '') +
              (tt.knock ? ' · 밀쳐내기' : '') + (tt.stun ? ' · 기절' : '') +
              (tt.crit ? ` · 치명타 ${Math.round(tt.crit * 100)}%` : '') + (tt.gold ? ` · 처치 골드 +${tt.gold}` : '')));
        this.infoStats.setScale(Math.min(1, this.infoStatsH / this.infoStats.height)); // 줄이 너무 많으면 버튼에 안 닿게 줄임
        const have = g.mergeMates(t).length + 1, canMerge = have >= MERGE_COUNT;
        this.mergeBtn.forEach(o => o.setAlpha(canMerge ? 1 : 0.45));
        this.mergeBtn[1].setText(tt.grade >= TOP_GRADE ? '최고 등급' : `✨ 합성 ${Math.min(have, MERGE_COUNT)}/${MERGE_COUNT}`);
        this.sellBtn[1].setText(`💰 판매 +${sellPrice(t.type.grade)}`);
        this.rerollBtn[1].setText(`🔄 바꾸기 ${rerollCost(t.type.grade)}`);
        this.rerollBtn.forEach(o => o.setAlpha(g.gameState.gold >= rerollCost(t.type.grade) ? 1 : 0.45));
        [this.mergeBtn, this.rerollBtn, this.sellBtn].forEach(b => fitText(b[1].setFontSize(22), this.btnW - 10));
    }

    // 업적 달성 알림: 위쪽 바 아래로 잠깐 내려왔다 사라짐
    achToast(name) {
        const L = this.L, t = this.add.text(L.W / 2, L.top + 10, `🏆 업적 달성! ${name}`, { fontSize: '24px', color: '#2b1f4a', fontStyle: 'bold', backgroundColor: '#ffd93b', padding: { x: 16, y: 8 } })
            .setOrigin(0.5, 0).setDepth(48).setAlpha(0);
        this.tweens.chain({ targets: t, tweens: [{ alpha: 1, y: L.top + 30, duration: 250 }, { alpha: 0, delay: 1800, duration: 400 }], onComplete: () => t.destroy() });
    }

    // 보스가 처음 나올 때: 그림 + 이름 + 특징 카드
    bossIntro(key) {
        const L = this.L, f = L.field, e = ENEMY_TYPES[key], cx = f.x + f.w / 2, cy = f.y + f.h * 0.72;
        const c = this.add.container(cx, cy).setDepth(44).setAlpha(0);
        c.add(this.add.rectangle(0, 0, Math.min(520, f.w - 20), 120, 0x2b1f4a, 0.92).setStrokeStyle(4, 0xff6b6b));
        c.add(this.add.image(-Math.min(520, f.w - 20) / 2 + 60, 6, 'enemy_' + key).setScale(0.55));
        c.add(this.add.text(-Math.min(520, f.w - 20) / 2 + 120, -22, `👹 ${e.name} 등장!`, { fontSize: '26px', color: '#ff9e9e', fontStyle: 'bold' }).setOrigin(0, 0.5));
        c.add(this.add.text(-Math.min(520, f.w - 20) / 2 + 120, 20, e.desc, { fontSize: '19px', color: '#fff', wordWrap: { width: Math.min(520, f.w - 20) - 140 } }).setOrigin(0, 0.5));
        this.tweens.chain({ targets: c, tweens: [{ alpha: 1, duration: 250 }, { alpha: 0, delay: 2600, duration: 400 }], onComplete: () => c.destroy() });
    }

    // 처음 하는 사람 안내 (맵 1 첫 판): 소환 → 합성 → 강화를 손가락으로 짚어 줌. 글씨를 누르면 건너뜀
    startTutorial() {
        const L = this.L;
        this.tutHand = this.add.text(0, 0, '👇', { fontSize: '44px' }).setOrigin(0.5, 1).setDepth(43);
        this.tutText = this.add.text(L.W / 2, 0, '', { fontSize: '20px', color: '#2b1f4a', fontStyle: 'bold', backgroundColor: '#ffe680', padding: { x: 12, y: 6 }, align: 'center', wordWrap: { width: Math.min(560, L.panel.w - 30) } })
            .setOrigin(0.5, 1).setDepth(43).setInteractive().on('pointerup', () => this.endTutorial());
        this.tutAt = null;
    }

    endTutorial() {
        Save.data.tutorialDone = true;
        Save.write();
        if (this.tutHand) { this.tutHand.destroy(); this.tutText.destroy(); }
        this.tutHand = null;
    }

    tickTutorial() {
        const g = this.g;
        if (!this.tutHand) return;
        const canMerge = g.towers.find(t => g.mergeMates(t).length >= MERGE_COUNT - 1);
        if (g.tutStep === 0 && g.towers.length) g.tutStep = 1;
        if (g.tutStep === 1 && canMerge) { g.tutStep = 2; g.selectTower(canMerge); }
        if (g.tutStep === 2 && g.towers.some(t => t.type.grade >= 1) && !canMerge) g.tutStep = 3;
        if (g.tutStep === 2 && !canMerge) g.tutStep = 1; // 팔거나 옮겨서 합성 짝이 없어짐
        if (g.tutStep === 3 && (g.upLv.some(v => v) || (this.tutAt && this.game.loop.time - this.tutAt > 8000))) return this.endTutorial();
        if (g.tutStep === 2 && !g.selectedTower && canMerge) g.selectTower(canMerge);
        const steps = [
            [this.summonBtn[0], '🎲 소환을 눌러 마법소녀를 뽑아요!'],
            [this.summonBtn[0], `같은 등급 ${MERGE_COUNT}명이 모이면 합성할 수 있어요.\n소환을 더 눌러 보세요!`],
            [this.mergeBtn[0], '✨ 합성! 분홍 테두리 2명과 합쳐서 윗등급이 돼요'],
            [this.upBtn[0], '⬆ 강화로 같은 등급 마법소녀가 모두 세져요']
        ];
        const [btn, msg] = steps[g.tutStep];
        if (g.tutStep === 3 && !this.tutAt) this.tutAt = this.game.loop.time;
        const vis = btn.visible && !this.modal && !g.paused && !g.finished;
        this.tutHand.setVisible(vis).setPosition(btn.x, btn.y - btn.height / 2 + 6 + Math.sin(this.game.loop.time / 140) * 7); // 손가락 콕콕
        this.tutText.setVisible(vis).setText(msg + '\n(이 글씨를 누르면 건너뛰기)');
        this.tutText.setPosition(Phaser.Math.Clamp(btn.x, this.tutText.width / 2 + 6, this.L.W - this.tutText.width / 2 - 6), btn.y - btn.height / 2 - 44);
    }

    // 화면 가운데 작은 창 (확인 창·강화 창). 바깥을 누르면 닫힘
    openModal(w, h, cx = this.L.W / 2, cy = this.L.H / 2) {
        this.closeModal();
        const L = this.L, m = this.modal = this.add.container(0, 0).setDepth(45);
        m.add(this.add.rectangle(L.W / 2, L.H / 2, L.W, L.H, 0x000000, 0.35).setInteractive().on('pointerup', () => this.closeModal()));
        m.add(this.add.image(cx, cy, panelTexture(this, w, h, 0x2f2452)).setInteractive());
        return m;
    }

    closeModal() {
        if (this.modal) this.modal.destroy();
        this.modal = null;
    }

    // 확인 창은 조작 칸 위에 띄움 (맵의 분홍 테두리가 보이게)
    confirm(msg, onYes) {
        const P = this.L.panel, w = Math.min(560, P.w - 20), cx = P.x + P.w / 2, cy = P.y + 290, m = this.openModal(w, 250, cx, cy);
        m.add(this.add.text(cx, cy - 50, msg, { fontSize: '24px', color: '#fff', align: 'center', lineSpacing: 8, wordWrap: { width: w - 40 } }).setOrigin(0.5));
        m.add(makeButton(this, cx - w / 4, cy + 65, w / 2 - 30, 64, '예', 0xc2456b, () => { this.closeModal(); onYes(); }, 46, true));
        m.add(makeButton(this, cx + w / 4, cy + 65, w / 2 - 30, 64, '아니오', 0x4a3b78, () => this.closeModal(), 46));
    }

    openUpgrade() {
        const g = this.g, L = this.L;
        if (g.finished || g.paused) return;
        const w = Math.min(560, L.W - 40), rowH = 86, h = 84 + UP_NAMES.length * rowH, m = this.openModal(w, h);
        const top = L.H / 2 - h / 2, left = L.W / 2 - w / 2;
        m.add(this.add.text(left + 24, top + 30, '⬆ 강화', { fontSize: '26px', color: '#ffe680', fontStyle: 'bold' }).setOrigin(0, 0.5));
        m.add(this.add.text(left + 24, top + 62, '이번 판만 · 레벨마다 공격 +10%', { fontSize: '16px', color: '#b9a8e8' }).setOrigin(0, 0.5));
        m.add(makeButton(this, left + w - 34, top + 34, 48, 48, '✕', 0x4a3b78, () => this.closeModal(), 46));
        this.upBtns = []; // 창이 열려 있는 동안 골드가 바뀌면 버튼 밝기를 바로 바꾸려고 기억
        UP_NAMES.forEach((name, grp) => {
            const y = top + 122 + grp * rowH, lv = g.upLv[grp], cost = upCost(grp, lv);
            m.add(this.add.text(left + 24, y - 14, name, { fontSize: '24px', color: GRADES[grp].color, fontStyle: 'bold' }).setOrigin(0, 0.5));
            m.add(this.add.text(left + 24, y + 16, `Lv.${lv} · 공격 +${Math.round(lv * UP_STEP * 100)}%`, { fontSize: '18px', color: '#ddd' }).setOrigin(0, 0.5));
            const b = makeButton(this, left + w - 110, y, 180, 60, `💰 ${cost}`, 0x2f8f6a, () => { g.upgrade(grp); this.openUpgrade(); }, 46, true);
            b.cost = cost;
            this.upBtns.push(b);
            m.add(b);
        });
        this.refreshUpgradeBtns();
    }

    refreshUpgradeBtns() {
        (this.upBtns || []).forEach(b => { if (b[0].active) b.forEach(o => o.setAlpha(this.g.gameState.gold >= b.cost ? 1 : 0.45)); });
    }

    showGuide() {
        this.guideText.setText(`🎲 소환으로 뽑고, 같은 등급 ${MERGE_COUNT}명을 합성해서 윗등급으로!`);
    }

    flash(msg) {
        this.guideText.setText(msg);
        this.time.delayedCall(1300, () => { if (!this.g.dragging) this.showGuide(); });
    }

    updateUI() {
        const s = this.g.gameState;
        this.goldText.setText(`💰 ${s.gold}`);
        this.refreshUpgradeBtns();
        this.healthText.setText(`❤️ ${s.health}`);
        this.waveText.setText(this.g.endless ? `🌊 ${s.wave} ♾` : `🌊 ${s.wave}/${WAVE_COUNT}`);
        this.scoreText.setText(`⭐ ${s.score}`);
        this.refreshInfo();
    }

    refreshButtons() {
        const g = this.g;
        this.pauseBtn.tx.setText(g.paused ? '▶' : 'II');
        this.speedBtn.tx.setText(!Save.data.speedUnlocked ? '🔒 2x' : g.speed === 1 ? '▶ 1x' : '⏩ 2x').setAlpha(Save.data.speedUnlocked ? 1 : 0.5);
        fitText(this.speedBtn.tx, this.speedBtn.bg.width - 10);
        this.speedBtn.bg.setTexture(btnTexture(this, this.speedBtn.bg.width, 46, g.speed === 1 ? 0x4a3b78 : 0xc2456b));
        this.soundBtn.refresh();
    }

    showPause(on) {
        if (on) this.showVolume(false);
        this.pauseLayer.setVisible(on);
        this.refreshButtons();
    }

    showResult() {
        this.showVolume(false);
        this.closeModal();
        this.makeOverlay(...this.g.result).setVisible(true);
    }

    showVolume(on) {
        this.volPopup.setVisible(on);
        this.volHit.input.enabled = on;
        this.volHideAt = this.game.loop.time + 3000;
    }

    update() {
        this.tickTutorial();
        if (this.volPopup.visible && (this.g.finished || this.game.loop.time > this.volHideAt)) this.showVolume(false);
    }
}

let sizeNow = screenSize(isPortrait());
const config = {
    type: Phaser.AUTO,
    width: sizeNow.w,
    height: sizeNow.h,
    parent: 'game-container',
    backgroundColor: '#2b2140',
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
    scene: [MenuScene, GameScene, Hud]
};

const game = new Phaser.Game(config);

// 폰을 돌리거나 창 모양이 바뀌면 게임 크기를 바꾸고 화면을 다시 배치
// (주소창이 숨었다 나타나는 정도의 작은 변화는 무시)
window.addEventListener('resize', () => {
    const s = screenSize(isPortrait());
    if (Math.abs(s.w - sizeNow.w) < 40 && Math.abs(s.h - sizeNow.h) < 40) return;
    sizeNow = s;
    game.scale.setGameSize(s.w, s.h);
    game.events.emit('relayout');
});
