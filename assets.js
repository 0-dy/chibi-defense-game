function chibiGirlSvg(c) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 96" width="160" height="192">
  <ellipse cx="40" cy="92" rx="20" ry="4" fill="#000" opacity=".25"/>
  <path d="M10 34 Q8 66 18 74 L24 50 Z M70 34 Q72 66 62 74 L56 50 Z" fill="${c.hairDark}"/>
  <rect x="66" y="22" width="3" height="58" rx="1.5" fill="#8a5a2b" transform="rotate(12 67 50)"/>
  <g transform="translate(72 18)">
    <circle r="10" fill="${c.gem}" opacity=".35"/>
    <path d="M0-7 L2-2 L7-2 L3 1 L5 6 L0 3 L-5 6 L-3 1 L-7-2 L-2-2 Z" fill="${c.gem}" stroke="#fff" stroke-width="1"/>
  </g>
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

const TOWER_TYPES = [
    { key: 'apprentice', name: '견습 마법소녀', cost: 100, range: 160, fireRate: 650, damage: 1, shot: 'shot_star',
      desc: '기본', art: { hair: '#5c3d75', hairDark: '#4b3260', eye: '#8f5fd6', top: '#fff', collar: '#23306b', skirt: '#23306b', ribbon: '#e8344e', gem: '#ffd93b',
        extra: '<path d="M47 16 L55 10 L55 22 Z M63 16 L55 10 L55 22 Z" fill="#ff6fa3"/>' } },
    { key: 'ice', name: '빙결 마법소녀', cost: 175, range: 175, fireRate: 800, damage: 1, slow: 0.45, shot: 'shot_ice',
      desc: '감속', art: { hair: '#bfe6ff', hairDark: '#8cc8ee', eye: '#2f8fd6', top: '#eaf6ff', collar: '#3a7bd5', skirt: '#3a7bd5', ribbon: '#7fd3ff', gem: '#9be7ff',
        extra: '<path d="M30 12 L34 4 L38 12 L42 4 L46 12 L50 4 L54 12" fill="#e0f7ff" stroke="#7fc6e8" stroke-width="1"/>' } },
    { key: 'fire', name: '화염 마법소녀', cost: 250, range: 150, fireRate: 1000, damage: 3, splash: 75, shot: 'shot_fire',
      desc: '광역', art: { hair: '#ff5a3c', hairDark: '#c93a22', eye: '#ffb02e', top: '#fff3e6', collar: '#b3261e', skirt: '#b3261e', ribbon: '#ffcc00', gem: '#ff7b00',
        extra: '<path d="M54 10 Q64 8 66 18 Q60 14 56 18 Z" fill="#c93a22"/><circle cx="60" cy="14" r="3" fill="#ffcc00"/>' } },
    { key: 'archmage', name: '대마법사', cost: 400, range: 230, fireRate: 380, damage: 3, shot: 'shot_arcane',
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
    for (const [k, e] of Object.entries(ENEMY_TYPES)) art['enemy_' + k] = zombieSvg(e.art);

    for (const [key, svg] of Object.entries(art)) {
        if (scene.textures.exists(key)) continue;
        scene.load.image(key, 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg))));
    }
}

function drawBackground(scene) {
    const g = scene.add.graphics().setDepth(0);
    g.fillStyle(0x86c96a, 1).fillRect(0, 0, 1200, 600);
    const rnd = new Phaser.Math.RandomDataGenerator(['school']);
    for (let i = 0; i < 260; i++) {
        g.fillStyle(rnd.pick([0x7bbd5f, 0x93d477, 0x74b458]), 1);
        g.fillCircle(rnd.between(0, 1200), rnd.between(60, 600), rnd.between(3, 9));
    }
    for (let i = 0; i < 40; i++) {
        const x = rnd.between(0, 1200), y = rnd.between(70, 520);
        g.fillStyle(rnd.pick([0xffffff, 0xffe066, 0xff9ecb]), 1);
        g.fillCircle(x, y, 3);
        g.fillStyle(0xffcf33, 1).fillCircle(x, y, 1.2);
    }
}

function drawPath(scene, path) {
    const g = scene.add.graphics().setDepth(1);
    g.lineStyle(72, 0x9c7b52, 1);
    path.draw(g);
    g.lineStyle(60, 0xd9b98a, 1);
    path.draw(g);
    const p = new Phaser.Math.Vector2();
    const rnd = new Phaser.Math.RandomDataGenerator(['path']);
    for (let t = 0; t < 1; t += 0.008) {
        path.getPoint(t, p);
        g.fillStyle(0xc4a272, 1);
        g.fillCircle(p.x + rnd.between(-22, 22), p.y + rnd.between(-22, 22), rnd.between(2, 4));
    }
}
