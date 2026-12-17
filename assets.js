function chibiGirlSvg(c) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 96" width="160" height="192">
  <ellipse cx="40" cy="92" rx="20" ry="4" fill="#000" opacity=".25"/>
  <path d="M10 34 Q8 66 18 74 L24 50 Z M70 34 Q72 66 62 74 L56 50 Z" fill="${c.hairDark}"/>
  <path d="M26 62 L54 62 L60 80 L20 80 Z" fill="${c.skirt}"/>
  <rect x="27" y="50" width="26" height="15" rx="4" fill="${c.top}"/>
  <path d="M27 50 L40 60 L53 50 L53 55 L40 64 L27 55 Z" fill="${c.collar}"/>
  <path d="M28 52 L40 61 L52 52" fill="none" stroke="#fff" stroke-width="1"/>
  <path d="M36 60 L40 63 L44 60 L42 68 L40 65 L38 68 Z" fill="${c.ribbon}"/>
  <rect x="22" y="52" width="6" height="12" rx="3" fill="${c.top}"/>
  <rect x="52" y="52" width="6" height="12" rx="3" fill="${c.top}"/>
  <circle cx="25" cy="65" r="3" fill="#ffe0cc"/>
  <circle cx="56" cy="64" r="3" fill="#ffe0cc"/>
  <rect x="31" y="79" width="6" height="8" fill="#ffe0cc"/>
  <rect x="43" y="79" width="6" height="8" fill="#ffe0cc"/>
  <rect x="30" y="84" width="8" height="5" rx="2" fill="#4a2a1a"/>
  <rect x="42" y="84" width="8" height="5" rx="2" fill="#4a2a1a"/>
  <circle cx="40" cy="32" r="22" fill="${c.hairDark}"/>
  <circle cx="40" cy="34" r="18" fill="#ffe7d6"/>
  <path d="M20 32 Q22 12 40 11 Q58 12 60 32 Q54 22 46 24 Q42 18 38 24 Q30 20 20 32 Z" fill="${c.hair}"/>
  <path d="M22 30 Q20 44 24 50 L26 34 Z M58 30 Q60 44 56 50 L54 34 Z" fill="${c.hair}"/>
  ${c.extra || ''}
  <ellipse cx="32" cy="36" rx="4" ry="5.5" fill="#2a1a3a"/>
  <ellipse cx="48" cy="36" rx="4" ry="5.5" fill="#2a1a3a"/>
  <ellipse cx="32" cy="37.5" rx="3" ry="3.5" fill="${c.eye}"/>
  <ellipse cx="48" cy="37.5" rx="3" ry="3.5" fill="${c.eye}"/>
  <circle cx="33.3" cy="34" r="1.6" fill="#fff"/>
  <circle cx="49.3" cy="34" r="1.6" fill="#fff"/>
  <circle cx="31" cy="39" r=".8" fill="#fff"/>
  <circle cx="47" cy="39" r=".8" fill="#fff"/>
  <ellipse cx="27" cy="42" rx="3.5" ry="2" fill="#ff9bb5" opacity=".7"/>
  <ellipse cx="53" cy="42" rx="3.5" ry="2" fill="#ff9bb5" opacity=".7"/>
  <path d="M37 44 Q40 47 43 44" fill="none" stroke="#c2456b" stroke-width="1.4" stroke-linecap="round"/>
</svg>`;
}

function zombieSvg(c) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 88" width="144" height="176">
  <ellipse cx="36" cy="84" rx="18" ry="4" fill="#000" opacity=".25"/>
  <rect x="26" y="72" width="7" height="10" fill="${c.skin}"/>
  <rect x="39" y="72" width="7" height="10" fill="${c.skin}"/>
  <rect x="25" y="79" width="9" height="5" rx="2" fill="#333"/>
  <rect x="38" y="79" width="9" height="5" rx="2" fill="#333"/>
  <path d="M22 50 L50 50 L52 74 L20 74 Z" fill="${c.clothes}"/>
  <path d="M33 50 L39 50 L36 62 Z" fill="${c.shirt}"/>
  <path d="M35 52 L37 52 L38 62 L36 64 L34 62 Z" fill="${c.tie}"/>
  <path d="M20 74 L24 70 L27 74 L31 70 L35 74 L40 70 L44 74 L48 70 L52 74 Z" fill="${c.clothes}"/>
  <rect x="6" y="52" width="18" height="7" rx="3.5" fill="${c.clothes}"/>
  <rect x="48" y="54" width="18" height="7" rx="3.5" fill="${c.clothes}"/>
  <circle cx="6" cy="55.5" r="4.5" fill="${c.skin}"/>
  <circle cx="66" cy="57.5" r="4.5" fill="${c.skin}"/>
  <circle cx="36" cy="30" r="21" fill="${c.skin}"/>
  <path d="M15 28 Q14 8 36 7 Q58 8 57 28 L52 20 L48 26 L43 17 L38 24 L33 16 L28 24 L24 18 L20 26 Z" fill="${c.hair}"/>
  <rect x="44" y="14" width="14" height="5" rx="2" fill="#f2f2f2" transform="rotate(30 51 16)"/>
  <circle cx="28" cy="32" r="6" fill="#fff"/>
  <circle cx="28" cy="32" r="2.5" fill="${c.eye}"/>
  <path d="M41 28 L49 36 M49 28 L41 36" stroke="#2f2f2f" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M27 44 Q31 40 36 44 Q41 40 46 44" fill="#6b2f3a" stroke="#4d1f28" stroke-width="1.5"/>
  <path d="M31 43 L32 46 L33 43 M39 43 L40 46 L41 43" fill="#fff"/>
  ${c.extra || ''}
</svg>`;
}

function shotSvg(fill, glow) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="64" height="64">
  <circle cx="16" cy="16" r="14" fill="${glow}" opacity=".35"/>
  <circle cx="16" cy="16" r="9" fill="${glow}" opacity=".5"/>
  <path d="M16 4 L19 12.5 L28 12.5 L21 18 L23.5 27 L16 21.5 L8.5 27 L11 18 L4 12.5 L13 12.5 Z" fill="${fill}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
</svg>`;
}


// 무기는 몸과 따로 그려서 휘두를 수 있게 함 (손잡이 = 아래쪽 80% 지점)
const WEAPON_SVG = {
    weapon_apprentice: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 80" width="60" height="160">
  <rect x="13" y="24" width="4" height="54" rx="2" fill="#a0683a"/>
  <rect x="12" y="60" width="6" height="10" rx="2" fill="#ff6fa3"/>
  <circle cx="15" cy="14" r="13" fill="#ffe66b" opacity=".35"/>
  <path d="M15 2 L18.5 10 L27 10.5 L20.5 16 L22.5 24.5 L15 20 L7.5 24.5 L9.5 16 L3 10.5 L11.5 10 Z" fill="#ffd93b" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M15 20 Q4 22 6 30 M15 20 Q26 22 24 30" fill="none" stroke="#ff6fa3" stroke-width="2"/>
</svg>`,
    weapon_ice: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 80" width="60" height="160">
  <rect x="13" y="22" width="4" height="56" rx="2" fill="#cfe3f0"/>
  <rect x="12" y="58" width="6" height="12" rx="2" fill="#3a7bd5"/>
  <circle cx="15" cy="14" r="13" fill="#9be7ff" opacity=".35"/>
  <path d="M15 0 L20 12 L15 26 L10 12 Z" fill="#c9f3ff" stroke="#fff" stroke-width="1.2"/>
  <path d="M8 8 L12 16 L8 22 L5 15 Z M22 8 L25 15 L22 22 L18 16 Z" fill="#8fdcff" stroke="#fff" stroke-width="1"/>
</svg>`,
    weapon_fire: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 80" width="60" height="160">
  <rect x="12.5" y="24" width="5" height="54" rx="2.5" fill="#5a2418"/>
  <rect x="11.5" y="58" width="7" height="12" rx="2" fill="#ffcc00"/>
  <path d="M8 26 L22 26 L20 20 L10 20 Z" fill="#3b1a12"/>
  <circle cx="15" cy="13" r="14" fill="#ff7b00" opacity=".35"/>
  <path d="M15 0 Q24 9 21 16 Q20 22 15 22 Q10 22 9 16 Q6 9 15 0 Z" fill="#ff5a1f"/>
  <path d="M15 7 Q20 12 18 17 Q17 20 15 20 Q13 20 12 17 Q10 12 15 7 Z" fill="#ffd04d"/>
</svg>`,
    weapon_archmage: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 80" width="60" height="160">
  <rect x="13" y="20" width="4" height="58" rx="2" fill="#f5d76e"/>
  <rect x="12" y="56" width="6" height="14" rx="2" fill="#3a2a66"/>
  <path d="M5 22 Q15 30 25 22 Q22 30 15 32 Q8 30 5 22 Z" fill="#f5d76e"/>
  <circle cx="15" cy="13" r="14" fill="#c86bff" opacity=".35"/>
  <circle cx="15" cy="13" r="8" fill="#9b3bff" stroke="#f3d1ff" stroke-width="2"/>
  <circle cx="12" cy="10" r="2.5" fill="#fff" opacity=".8"/>
  <path d="M2 6 Q6 0 11 2 Q6 3 5 8 Z M28 6 Q24 0 19 2 Q24 3 25 8 Z" fill="#f5d76e"/>
</svg>`
};

const TOWER_TYPES = [
    { key: 'apprentice', color: 0xffe066, name: '견습 마법소녀', cost: 100, range: 160, fireRate: 650, damage: 1, shot: 'shot_star',
      desc: '기본', art: { hair: '#5c3d75', hairDark: '#4b3260', eye: '#8f5fd6', top: '#fff', collar: '#23306b', skirt: '#23306b', ribbon: '#e8344e', gem: '#ffd93b',
        extra: '<path d="M47 16 L55 10 L55 22 Z M63 16 L55 10 L55 22 Z" fill="#ff6fa3"/>' } },
    { key: 'ice', color: 0x7fd8ff, name: '빙결 마법소녀', cost: 175, range: 175, fireRate: 800, damage: 0.67, slow: 0.45, multi: 2, shot: 'shot_ice',
      desc: '2마리 감속', art: { hair: '#bfe6ff', hairDark: '#8cc8ee', eye: '#2f8fd6', top: '#eaf6ff', collar: '#3a7bd5', skirt: '#3a7bd5', ribbon: '#7fd3ff', gem: '#9be7ff',
        extra: '<path d="M30 12 L34 4 L38 12 L42 4 L46 12 L50 4 L54 12" fill="#e0f7ff" stroke="#7fc6e8" stroke-width="1"/>' } },
    { key: 'fire', color: 0xff7a1a, name: '화염 마법소녀', cost: 250, range: 150, fireRate: 1000, damage: 3, splash: 75, shot: 'shot_fire',
      desc: '광역', art: { hair: '#ff5a3c', hairDark: '#c93a22', eye: '#ffb02e', top: '#fff3e6', collar: '#b3261e', skirt: '#b3261e', ribbon: '#ffcc00', gem: '#ff7b00',
        extra: '<path d="M54 10 Q64 8 66 18 Q60 14 56 18 Z" fill="#c93a22"/><circle cx="60" cy="14" r="3" fill="#ffcc00"/>' } },
    { key: 'archmage', color: 0xc86bff, name: '대마법사', cost: 400, range: 230, fireRate: 380, damage: 3, shot: 'shot_arcane',
      desc: '최강', art: { hair: '#f5d76e', hairDark: '#d9b443', eye: '#2bc48a', top: '#2b1f4a', collar: '#f5d76e', skirt: '#2b1f4a', ribbon: '#f5d76e', gem: '#c86bff',
        extra: '<path d="M22 16 L40 -6 L58 16 Z" fill="#3a2a66" stroke="#f5d76e" stroke-width="1.5"/><ellipse cx="40" cy="16" rx="22" ry="4" fill="#3a2a66"/><circle cx="40" cy="4" r="2.5" fill="#f5d76e"/>' } }
];

const ENEMY_TYPES = {
    walker: { name: '좀비 학생', hp: 2, speed: 85, reward: 10, scale: 0.38,
        art: { skin: '#a8d5a2', clothes: '#3e4a5c', shirt: '#e9e9e9', tie: '#7a2a2a', hair: '#5a4636', eye: '#c33' } },
    runner: { name: '육상부 좀비', hp: 1, speed: 155, reward: 10, scale: 0.34,
        art: { skin: '#b8dca0', clothes: '#d94848', shirt: '#fff', tie: '#fff', hair: '#2e2e2e', eye: '#c33',
            extra: '<rect x="16" y="16" width="40" height="4" rx="2" fill="#fff"/>' } },
    tank: { name: '유도부 좀비', hp: 7, speed: 55, reward: 25, scale: 0.5,
        art: { skin: '#8fbf8a', clothes: '#f4f4f4', shirt: '#f4f4f4', tie: '#222', hair: '#1f1f1f', eye: '#c33',
            extra: '<rect x="20" y="62" width="32" height="4" fill="#222"/>' } },
    boss: { name: '좀비 교감선생님', hp: 40, speed: 40, reward: 100, scale: 0.75,
        art: { skin: '#9cc79a', clothes: '#4a3b2a', shirt: '#fff', tie: '#1f4fa8', hair: '#777', eye: '#ff2222',
            extra: '<circle cx="28" cy="32" r="8" fill="none" stroke="#222" stroke-width="2"/><circle cx="45" cy="32" r="8" fill="none" stroke="#222" stroke-width="2"/><line x1="36" y1="32" x2="37" y2="32" stroke="#222" stroke-width="2"/>' } }
};

const SCHOOL_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200" width="320" height="400">
  <rect x="10" y="60" width="140" height="135" fill="#f3e6cf" stroke="#b89a6e" stroke-width="3"/>
  <path d="M0 64 L80 18 L160 64 Z" fill="#c0504d" stroke="#8a3330" stroke-width="3"/>
  <rect x="62" y="30" width="36" height="30" fill="#f3e6cf" stroke="#b89a6e" stroke-width="2"/>
  <circle cx="80" cy="45" r="11" fill="#fff" stroke="#555" stroke-width="2"/>
  <path d="M80 45 L80 38 M80 45 L85 47" stroke="#333" stroke-width="2" stroke-linecap="round"/>
  <g fill="#8ec5ff" stroke="#6b8bb0" stroke-width="2">
    <rect x="22" y="76" width="26" height="22"/><rect x="67" y="76" width="26" height="22"/><rect x="112" y="76" width="26" height="22"/>
    <rect x="22" y="112" width="26" height="22"/><rect x="112" y="112" width="26" height="22"/>
  </g>
  <rect x="60" y="140" width="40" height="55" fill="#8a5a3b" stroke="#5c3a24" stroke-width="2"/>
  <line x1="80" y1="140" x2="80" y2="195" stroke="#5c3a24" stroke-width="2"/>
  <rect x="58" y="108" width="44" height="18" rx="3" fill="#2c3d85"/>
  <text x="80" y="122" font-size="12" font-weight="bold" text-anchor="middle" fill="#fff" font-family="sans-serif">학원</text>
</svg>`;

function preloadAssets(scene) {
    const art = {
        school: SCHOOL_SVG,
        shot_star: shotSvg('#fff6a8', '#ffb3ec'),
        shot_ice: shotSvg('#d8f6ff', '#4fc3ff'),
        shot_fire: shotSvg('#ffd04d', '#ff4a1c'),
        shot_arcane: shotSvg('#f3d1ff', '#9b3bff')
    };
    for (const t of TOWER_TYPES) art['tower_' + t.key] = chibiGirlSvg(t.art);
    Object.assign(art, WEAPON_SVG);
    for (const [k, e] of Object.entries(ENEMY_TYPES)) art['enemy_' + k] = zombieSvg(e.art);

    for (const [key, svg] of Object.entries(art)) {
        if (scene.textures.exists(key)) continue;
        scene.load.image(key, 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg))));
    }
}

function canvasTexture(scene, key, w, h, draw) {
    if (scene.textures.exists(key)) return;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    scene.textures.addCanvas(key, c);
}

// 사거리 룰렛 판(금테·보석색 칸·광택)과 화살표. 확률마다 칸 크기가 달라서 텍스처 이름에 확률을 붙임
function makeRouletteTextures(scene, chance) {
    const key = 'roulette_' + Math.round(chance * 100);
    canvasTexture(scene, key, 280, 280, (ctx) => {
        const c = 140, R = 112, split = chance * Math.PI * 2;
        // 바닥 그림자
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.beginPath(); ctx.arc(c + 4, c + 8, R + 16, 0, Math.PI * 2); ctx.fill();
        // 금테
        const rim = ctx.createLinearGradient(0, 0, 280, 280);
        rim.addColorStop(0, '#fff4b8'); rim.addColorStop(0.35, '#e0b23c'); rim.addColorStop(0.65, '#a8741a'); rim.addColorStop(1, '#ffe27a');
        ctx.fillStyle = rim;
        ctx.beginPath(); ctx.arc(c, c, R + 16, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#6b4a10'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(c, c, R + 1, 0, Math.PI * 2); ctx.stroke();
        // 칸 두 개: 🙈 루비색, 👁 에메랄드색 (가운데가 밝은 보석 느낌)
        const sector = (a0, a1, inner, outer) => {
            const g = ctx.createRadialGradient(c, c, 10, c, c, R);
            g.addColorStop(0, inner); g.addColorStop(1, outer);
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.moveTo(c, c); ctx.arc(c, c, R, a0, a1); ctx.closePath(); ctx.fill();
        };
        sector(0, split, '#ff7aa8', '#7a1238');
        sector(split, Math.PI * 2, '#7ff0b8', '#0f5c3a');
        // 칸 사이 금색 경계선
        ctx.strokeStyle = '#f5d76e'; ctx.lineWidth = 4;
        for (const a of [0, split]) {
            ctx.beginPath(); ctx.moveTo(c, c); ctx.lineTo(c + Math.cos(a) * R, c + Math.sin(a) * R); ctx.stroke();
        }
        // 칸 글씨
        // 글씨는 칸 방향으로 돌려 둬서, 화살표(위) 아래에 멈추면 똑바로 읽힘
        ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(40,10,30,0.75)'; ctx.fillStyle = '#fff';
        const label = (a, l1, l2) => {
            ctx.save();
            ctx.translate(c + Math.cos(a) * R * 0.58, c + Math.sin(a) * R * 0.58);
            ctx.rotate(a + Math.PI / 2);
            [[l1, -13], [l2, 13]].forEach(([t, y]) => { ctx.strokeText(t, 0, y); ctx.fillText(t, 0, y); });
            ctx.restore();
        };
        label(split / 2, '사거리', '숨김!');
        label((split + Math.PI * 2) / 2, '사거리', '표시');
        // 위쪽 광택
        const shine = ctx.createLinearGradient(0, c - R, 0, c + 10);
        shine.addColorStop(0, 'rgba(255,255,255,0.35)'); shine.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = shine;
        ctx.beginPath(); ctx.ellipse(c, c - R * 0.35, R * 0.85, R * 0.6, 0, 0, Math.PI * 2); ctx.fill();
        // 가운데 금 단추와 별
        const hub = ctx.createRadialGradient(c - 6, c - 6, 2, c, c, 26);
        hub.addColorStop(0, '#fffbe0'); hub.addColorStop(0.5, '#f0c548'); hub.addColorStop(1, '#8a5f12');
        ctx.fillStyle = hub;
        ctx.beginPath(); ctx.arc(c, c, 24, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#6b4a10'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const r = i % 2 ? 5 : 12, a = -Math.PI / 2 + i * Math.PI / 5;
            ctx.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r);
        }
        ctx.closePath(); ctx.fill();
    });
    canvasTexture(scene, 'roulette_pointer', 44, 56, (ctx) => {
        const g = ctx.createLinearGradient(0, 0, 44, 0);
        g.addColorStop(0, '#a8741a'); g.addColorStop(0.5, '#fff4b8'); g.addColorStop(1, '#a8741a');
        ctx.fillStyle = g; ctx.strokeStyle = '#5a3d0c'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(4, 4); ctx.lineTo(40, 4); ctx.lineTo(22, 52); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ff4f86';
        ctx.beginPath(); ctx.arc(22, 16, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.beginPath(); ctx.arc(20, 14, 2, 0, Math.PI * 2); ctx.fill();
    });
    return key;
}

function makeFxTextures(scene) {
    canvasTexture(scene, 'spark', 32, 32, (ctx) => {
        const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.35, 'rgba(255,255,255,0.8)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 32, 32);
    });
    canvasTexture(scene, 'petal', 16, 12, (ctx) => {
        ctx.fillStyle = '#ffc1dc';
        ctx.beginPath(); ctx.ellipse(8, 6, 7, 4, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ff9ec7';
        ctx.beginPath(); ctx.ellipse(10, 6, 3, 2, 0.4, 0, Math.PI * 2); ctx.fill();
    });
    canvasTexture(scene, 'ring', 128, 128, (ctx) => {
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(64, 64, 58, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(64, 64, 46, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i <= 5; i++) {
            const a = -Math.PI / 2 + i * (Math.PI * 4 / 5);
            const x = 64 + Math.cos(a) * 46, y = 64 + Math.sin(a) * 46;
            i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = i * Math.PI / 6;
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52, 2.5, 0, Math.PI * 2); ctx.fill();
        }
    });
}

// 배경을 한 장의 이미지로 미리 그려 둠 (매 프레임 다시 그리지 않아서 가벼움)
// paths: 길 여러 개(각각 [x,y] 꺾이는 점 목록), key: 맵마다 다른 텍스처 이름
function bakeBackground(scene, paths, key) {
    // 점 (x,y)가 어떤 길에서 r 안쪽인지 (장식이 길을 덮지 않게)
    const nearRoad = (x, y, r) => paths.some(points => points.slice(1).some(([x2, y2], i) => {
        const [x1, y1] = points[i];
        const len2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
        const t = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / len2));
        return Math.hypot(x - (x1 + t * (x2 - x1)), y - (y1 + t * (y2 - y1))) < r;
    }));
    canvasTexture(scene, key, 1200, 600, (ctx) => {
        let seed = 7;
        const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        const between = (a, b) => a + rnd() * (b - a);

        const grass = ctx.createLinearGradient(0, 60, 0, 600);
        grass.addColorStop(0, '#9edb7c');
        grass.addColorStop(1, '#6fb556');
        ctx.fillStyle = grass; ctx.fillRect(0, 0, 1200, 600);

        for (let i = 0; i < 12; i++) {
            ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)';
            ctx.fillRect(i * 100, 0, 100, 600);
        }
        for (let i = 0; i < 700; i++) {
            const x = between(0, 1200), y = between(60, 600);
            ctx.strokeStyle = rnd() < 0.5 ? 'rgba(70,140,60,0.5)' : 'rgba(180,235,140,0.5)';
            ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + between(-2, 2), y - between(4, 8)); ctx.stroke();
        }

        // 울타리
        ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, 94, 1040, 4);
        for (let x = 10; x < 1040; x += 28) {
            ctx.fillStyle = '#fdfaf2'; ctx.fillRect(x, 68, 8, 26);
            ctx.beginPath(); ctx.moveTo(x, 68); ctx.lineTo(x + 4, 62); ctx.lineTo(x + 8, 68); ctx.fill();
        }
        ctx.fillStyle = '#efe6d2'; ctx.fillRect(0, 74, 1040, 5); ctx.fillRect(0, 86, 1040, 5);

        // 길
        // 길이 여러 개여도 겹치는 곳이 자연스럽게 이어지도록 층마다 모든 길을 한 번에 그림
        const stroke = (w, color) => {
            ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'butt';
            ctx.beginPath();
            paths.forEach(points => points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
            ctx.stroke();
        };
        ctx.save(); ctx.translate(0, 5); stroke(76, 'rgba(0,0,0,0.15)'); ctx.restore();
        stroke(76, '#9a7448');
        stroke(64, '#e3c796');
        stroke(40, '#ead3a8');
        for (const points of paths) for (let i = 1; i < points.length; i++) {
            const [x1, y1] = points[i - 1], [x2, y2] = points[i];
            const len = Math.hypot(x2 - x1, y2 - y1);
            for (let d = 0; d < len; d += 9) {
                const t = d / len;
                ctx.fillStyle = rnd() < 0.5 ? '#cfae7c' : '#f3e2c2';
                ctx.beginPath();
                ctx.arc(x1 + (x2 - x1) * t + between(-24, 24), y1 + (y2 - y1) * t + between(-24, 24), between(1.5, 3.5), 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const tree = (x, y, s) => {
            ctx.fillStyle = 'rgba(0,0,0,0.18)';
            ctx.beginPath(); ctx.ellipse(x, y + 4, 34 * s, 10 * s, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#7a5032'; ctx.fillRect(x - 5 * s, y - 34 * s, 10 * s, 36 * s);
            const blobs = [[0, -60, 26], [-22, -48, 20], [22, -48, 20], [-12, -72, 18], [14, -72, 18], [0, -40, 18]];
            for (const [dx, dy, r] of blobs) {
                ctx.fillStyle = '#f59ac0';
                ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
            }
            for (const [dx, dy, r] of blobs) {
                ctx.fillStyle = '#ffc6de';
                ctx.beginPath(); ctx.arc(x + (dx - 4) * s, y + (dy - 5) * s, r * 0.6 * s, 0, Math.PI * 2); ctx.fill();
            }
            for (let i = 0; i < 10; i++) {
                ctx.fillStyle = '#fff0f6';
                ctx.beginPath(); ctx.arc(x + between(-34, 34) * s, y + between(-86, -36) * s, 2 * s, 0, Math.PI * 2); ctx.fill();
            }
        };
        const bench = (x, y) => {
            ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(x - 30, y + 10, 64, 6);
            ctx.fillStyle = '#5b3d26'; ctx.fillRect(x - 26, y, 4, 14); ctx.fillRect(x + 22, y, 4, 14);
            ctx.fillStyle = '#b0773f'; ctx.fillRect(x - 32, y - 4, 64, 7); ctx.fillRect(x - 32, y - 16, 64, 6);
        };
        const flowerBed = (x, y, w) => {
            ctx.fillStyle = '#7a5434'; ctx.fillRect(x, y, w, 22);
            ctx.fillStyle = '#5e3f27'; ctx.fillRect(x, y + 18, w, 4);
            for (let i = 0; i < w / 9; i++) {
                ctx.fillStyle = ['#ff6b8b', '#ffd34d', '#ffffff', '#c98bff'][i % 4];
                ctx.beginPath(); ctx.arc(x + 5 + i * 9, y + 6 + between(-2, 2), 4, 0, Math.PI * 2); ctx.fill();
            }
        };
        // 장식 후보 중 길과 겹치지 않는 것만 그림 (맵마다 자동으로 골라짐)
        [[60, 300, 1.1], [40, 500, 1], [1160, 420, 1.15], [1080, 505, 0.9]]
            .forEach(([x, y, s]) => { if (!nearRoad(x, y - 40 * s, 80 * s)) tree(x, y, s); });
        [[230, 470], [960, 300]].forEach(([x, y]) => { if (!nearRoad(x, y, 75)) bench(x, y); });
        if (!nearRoad(1100, 261, 100)) flowerBed(1040, 250, 120);

        for (let i = 0; i < 70; i++) {
            const x = between(0, 1200), y = between(110, 600);
            ctx.fillStyle = ['#ffffff', '#ffe066', '#ff9ecb'][i % 3];
            for (let k = 0; k < 4; k++) {
                ctx.beginPath(); ctx.arc(x + Math.cos(k * 1.57) * 2.5, y + Math.sin(k * 1.57) * 2.5, 2, 0, Math.PI * 2); ctx.fill();
            }
            ctx.fillStyle = '#ffb300'; ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI * 2); ctx.fill();
        }

        const vig = ctx.createRadialGradient(600, 320, 300, 600, 320, 760);
        vig.addColorStop(0, 'rgba(0,0,0,0)');
        vig.addColorStop(1, 'rgba(20,30,10,0.28)');
        ctx.fillStyle = vig; ctx.fillRect(0, 0, 1200, 600);
    });
    return scene.add.image(0, 0, key).setOrigin(0).setDepth(0);
}
