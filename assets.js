// 부드러운 치비 일러스트: 얇은 진한 외곽선 + 그라데이션 음영 + 반짝이는 큰 눈.
// 좌표는 56x64 기준(텍스처는 3배 168x192). 머리 큰 2등신: 머리 5~39, 몸 37~56, 다리 52~60
const LINE = '#3a2340';
function chibiGirlSvg(c) {
    const eye = (x, side) => `
  <path d="M${x - 3.9} 25.4 Q${x} 21.6 ${x + 3.9} 25.4 L${x + 3.5} 31 Q${x} 33.8 ${x - 3.5} 31 Z" fill="#fff"/>
  <ellipse cx="${x}" cy="28.3" rx="3.15" ry="4.2" fill="url(#eyeG)"/>
  <ellipse cx="${x}" cy="27.4" rx="1.5" ry="2.1" fill="#24152f" opacity=".85"/>
  <ellipse cx="${x + 1.1}" cy="25.9" rx="1.35" ry="1.6" fill="#fff"/>
  <circle cx="${x - 1.3}" cy="30.5" r=".75" fill="#fff" opacity=".9"/>
  <path d="M${x - 4.4} 25.8 Q${x} 20.6 ${x + 4.4} 25.4" fill="none" stroke="#24152f" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M${x + side * 4.3} 25.5 l${side * 1.4} -1.3" stroke="#24152f" stroke-width="1" stroke-linecap="round"/>`;
    // 위쪽을 10칸 늘려서 긴 토끼 귀·뿔도 잘리지 않게 함 (텍스처 168x222)
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -10 56 74" width="168" height="222">
  <defs>
    <linearGradient id="hairG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.hairLight}"/><stop offset=".35" stop-color="${c.hair}"/><stop offset="1" stop-color="${c.hairDark}"/></linearGradient>
    <linearGradient id="hairB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.hair}"/><stop offset="1" stop-color="${c.hairDark}"/></linearGradient>
    <radialGradient id="skinG" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#fff1e8"/><stop offset="1" stop-color="#ffd8c4"/></radialGradient>
    <linearGradient id="eyeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1838"/><stop offset=".45" stop-color="${c.eye}"/><stop offset="1" stop-color="${c.eyeLight}"/></linearGradient>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
  </defs>
  <ellipse cx="28" cy="61.5" rx="13" ry="2.4" fill="#000" opacity=".22"/>
  <g stroke="${LINE}" stroke-width=".8" stroke-linejoin="round">${c.tail || ''}${c.back}${c.ears || ''}</g>
  <g stroke="${LINE}" stroke-width=".8" stroke-linejoin="round">
    <rect x="22" y="51" width="4.2" height="7" rx="1.6" fill="#ffe6d6"/>
    <rect x="29.8" y="51" width="4.2" height="7" rx="1.6" fill="#ffe6d6"/>
    <path d="M20.6 56.6 Q20.6 55.4 22 55.4 L26.4 55.4 Q27.4 55.4 27.4 57 L27.4 59.4 Q27.4 60.4 26.2 60.4 L21.8 60.4 Q20.6 60.4 20.6 59.2 Z" fill="${c.shoe}"/>
    <path d="M28.6 57 Q28.6 55.4 29.6 55.4 L34 55.4 Q35.4 55.4 35.4 56.6 L35.4 59.2 Q35.4 60.4 34.2 60.4 L29.8 60.4 Q28.6 60.4 28.6 59.4 Z" fill="${c.shoe}"/>
    <path d="M20.5 43 L35.5 43 L39.6 52.6 Q28 55 16.4 52.6 Z" fill="${c.skirt}"/>
  </g>
  <path d="M20.5 43 L35.5 43 L39.6 52.6 Q28 55 16.4 52.6 Z" fill="url(#shade)"/>
  <path d="M24.2 44 L22.6 53 M28 44 L28 54 M31.8 44 L33.4 53" stroke="#000" stroke-opacity=".18" stroke-width=".7"/>
  <path d="M17 52 Q28 54.3 39 52" fill="none" stroke="${c.trim}" stroke-width="1.3"/>
  <path d="M22.6 56.4 L25 56.4 M30.6 56.4 L33 56.4" stroke="#fff" stroke-opacity=".6" stroke-width=".8" stroke-linecap="round"/>
  <g stroke="${LINE}" stroke-width=".8" stroke-linejoin="round">
    <rect x="15.8" y="37.6" width="5" height="9.2" rx="2.5" fill="${c.top}"/>
    <rect x="35.2" y="37.6" width="5" height="9.2" rx="2.5" fill="${c.top}"/>
    <circle cx="18.3" cy="47.4" r="2" fill="#ffe6d6"/>
    <circle cx="37.7" cy="47.4" r="2" fill="#ffe6d6"/>
    <path d="M20 38.6 Q20 37 21.6 37 L34.4 37 Q36 37 36 38.6 L36 45.6 L20 45.6 Z" fill="${c.top}"/>
  </g>
  <path d="M20 38.6 Q20 37 21.6 37 L34.4 37 Q36 37 36 38.6 L36 45.6 L20 45.6 Z" fill="url(#shade)"/>
  ${c.chest}
  <circle cx="28" cy="22" r="17" fill="url(#hairB)" stroke="${LINE}" stroke-width=".9"/>
  <ellipse cx="28" cy="25.5" rx="13" ry="12" fill="url(#skinG)" stroke="#c98a7a" stroke-width=".5"/>
  ${eye(22.3, -1)}${eye(33.7, 1)}
  <ellipse cx="18.4" cy="32.4" rx="2.4" ry="1.3" fill="#ff8fab" opacity=".6"/>
  <ellipse cx="37.6" cy="32.4" rx="2.4" ry="1.3" fill="#ff8fab" opacity=".6"/>
  <path d="M26.5 33 Q28 35.2 29.5 33 Z" fill="#c2455e" stroke="#8a2a40" stroke-width=".5" stroke-linejoin="round"/>
  <g stroke="${LINE}" stroke-width=".9" stroke-linejoin="round">
    <path d="M11.5 26 Q11 7 28 6 Q45 7 44.5 26 Q42 19.5 36 21 Q33 15.5 28.5 20.6 Q24 15.5 20 21 Q14 19.5 11.5 26 Z" fill="url(#hairG)"/>
    <path d="M11.5 21 Q9.5 34 13.5 41 L16.5 26 Z M44.5 21 Q46.5 34 42.5 41 L39.5 26 Z" fill="url(#hairG)"/>
  </g>
  <path d="M21.5 13 Q20.4 16.5 20.6 20 M28.4 11 Q28.6 15 28.5 19.6 M34.6 13 Q35.6 16.5 35.4 20" fill="none" stroke="${c.hairDark}" stroke-width=".6" opacity=".7"/>
  <path d="M16 12.2 Q28 5.4 40 12.2" fill="none" stroke="${c.hairLight}" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>
  <path d="M13.6 25 Q13.2 31 14.4 35.5" fill="none" stroke="${c.hairLight}" stroke-width=".9" opacity=".8"/>
  <g stroke="${LINE}" stroke-width=".7" stroke-linejoin="round">${c.extra || ''}</g>
</svg>`;
}

// 좀비도 같은 그림체(48x56 기준, 텍스처 144x168): 큰 머리, 한쪽 눈 X, 꿰맨 입
function zombieSvg(c) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 56" width="144" height="168">
  <defs>
    <radialGradient id="zSkin" cx=".45" cy=".4" r=".65"><stop offset="0" stop-color="#ffffff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></radialGradient>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
  </defs>
  <ellipse cx="24" cy="53.5" rx="11" ry="2.2" fill="#000" opacity=".22"/>
  <g stroke="${LINE}" stroke-width=".8" stroke-linejoin="round">
    <rect x="18" y="44" width="4.2" height="7" rx="1.5" fill="${c.skin}"/>
    <rect x="25.8" y="44" width="4.2" height="7" rx="1.5" fill="${c.skin}"/>
    <rect x="16.6" y="49" width="6.4" height="3.6" rx="1.5" fill="#3b3640"/>
    <rect x="25" y="49" width="6.4" height="3.6" rx="1.5" fill="#3b3640"/>
    <path d="M15 33 L33 33 L34 46 L31.5 43.6 L29 46 L26.5 43.6 L24 46 L21.5 43.6 L19 46 L16.5 43.6 L14 46 Z" fill="${c.clothes}"/>
    <rect x="3.6" y="33.8" width="12.6" height="5" rx="2.5" fill="${c.clothes}"/>
    <rect x="31.8" y="35.8" width="12.6" height="5" rx="2.5" fill="${c.clothes}"/>
    <circle cx="4.4" cy="36.3" r="2.7" fill="${c.skin}"/>
    <circle cx="43.6" cy="38.3" r="2.7" fill="${c.skin}"/>
  </g>
  <path d="M15 33 L33 33 L34 46 L14 46 Z" fill="url(#shade)"/>
  <path d="M21 33 L27 33 L24 39 Z" fill="${c.shirt}" stroke="${LINE}" stroke-width=".6" stroke-linejoin="round"/>
  <path d="M23.3 34 L24.7 34 L25.2 39.5 L24 41 L22.8 39.5 Z" fill="${c.tie}" stroke="${LINE}" stroke-width=".5" stroke-linejoin="round"/>
  <circle cx="24" cy="19" r="15" fill="${c.skin}" stroke="${LINE}" stroke-width=".9"/>
  <circle cx="24" cy="19" r="15" fill="url(#zSkin)"/>
  <path d="M28 24 L31 26 M29.5 23 L29.5 27" stroke="#4f6e4b" stroke-width=".7" stroke-linecap="round"/>
  <ellipse cx="13.6" cy="25.5" rx="2.3" ry="1.2" fill="#e06a8a" opacity=".35"/>
  <path d="M9 18 Q9 3 24 3 Q39 3 39 18 L35.5 12 L32 16 L28.5 10 L25 15 L21.5 10 L18 15 L14 11 Z" fill="${c.hair}" stroke="${LINE}" stroke-width=".9" stroke-linejoin="round"/>
  <path d="M14 7 Q24 1.6 34 7" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.4" stroke-linecap="round"/>
  <rect x="29" y="6.5" width="10" height="3" rx="1" fill="#f6f2ee" stroke="${LINE}" stroke-width=".6" transform="rotate(25 34 8)"/>
  <circle cx="18" cy="20.5" r="4.6" fill="#fff" stroke="${LINE}" stroke-width=".7"/>
  <circle cx="18.6" cy="21.1" r="2.3" fill="${c.eye}"/>
  <circle cx="19.5" cy="20" r=".9" fill="#fff"/>
  <path d="M27 17.5 L32.5 23 M32.5 17.5 L27 23" stroke="#2f2a33" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M16 29 Q19.5 26.5 23 29 Q26.5 26.5 30 29 Q23 32 16 29 Z" fill="#6b2f3a" stroke="${LINE}" stroke-width=".8" stroke-linejoin="round"/>
  <path d="M19 28.6 L19.7 30.2 L20.4 28.6 M26 28.6 L26.7 30.2 L27.4 28.6" fill="#fff"/>
  <g stroke="${LINE}" stroke-width=".6" stroke-linejoin="round">${c.extra || ''}</g>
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
</svg>`,
    weapon_lightning: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 80" width="60" height="160">
  <rect x="13" y="22" width="4" height="56" rx="2" fill="#4a4a5e"/>
  <rect x="12" y="58" width="6" height="12" rx="2" fill="#ffd93b"/>
  <circle cx="15" cy="13" r="13" fill="#fff36b" opacity=".35"/>
  <path d="M18 0 L7 15 L14 15 L10 27 L23 10 L16 10 Z" fill="#ffe14d" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`,
    weapon_poison: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 80" width="60" height="160">
  <rect x="13" y="24" width="4" height="54" rx="2" fill="#5a3a6e"/>
  <rect x="12" y="58" width="6" height="12" rx="2" fill="#8fd16a"/>
  <circle cx="15" cy="14" r="13" fill="#9be15d" opacity=".3"/>
  <path d="M12 2 L18 2 L18 8 Q25 12 24 18 Q23 25 15 25 Q7 25 6 18 Q5 12 12 8 Z" fill="#b48be6" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/>
  <path d="M7 17 Q15 14 23 17 Q23 24 15 24 Q7 24 7 17 Z" fill="#7ee04f"/>
  <circle cx="12" cy="19" r="1.3" fill="#d9ffbf"/><circle cx="17" cy="21" r="1" fill="#d9ffbf"/>
</svg>`,
    weapon_wind: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 80" width="60" height="160">
  <rect x="13" y="24" width="4" height="54" rx="2" fill="#7a5a3a"/>
  <rect x="12" y="58" width="6" height="12" rx="2" fill="#3cb38a"/>
  <circle cx="15" cy="13" r="13" fill="#9ff5da" opacity=".35"/>
  <path d="M15 26 Q2 18 8 4 Q15 12 15 26 Z" fill="#5fd9a8" stroke="#fff" stroke-width="1.2"/>
  <path d="M15 26 Q28 18 22 4 Q15 12 15 26 Z" fill="#8ff0c8" stroke="#fff" stroke-width="1.2"/>
  <path d="M15 26 L15 8" stroke="#2f9e74" stroke-width="1"/>
</svg>`,
    weapon_star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 80" width="60" height="160">
  <rect x="13" y="24" width="4" height="54" rx="2" fill="#ffd0ea"/>
  <rect x="12" y="58" width="6" height="12" rx="2" fill="#ff7ab8"/>
  <circle cx="15" cy="14" r="14" fill="#ffb3ec" opacity=".4"/>
  <path d="M15 1 L18.7 9.6 L28 10.2 L21 16.2 L23.3 25.3 L15 20.4 L6.7 25.3 L9 16.2 L2 10.2 L11.3 9.6 Z" fill="#ff9ad6" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>
  <circle cx="15" cy="14" r="3" fill="#fff6a8"/>
</svg>`,
    weapon_time: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 80" width="60" height="160">
  <rect x="13" y="24" width="4" height="54" rx="2" fill="#f5d76e"/>
  <rect x="12" y="58" width="6" height="12" rx="2" fill="#25306b"/>
  <circle cx="15" cy="13" r="14" fill="#6fb7ff" opacity=".35"/>
  <circle cx="15" cy="13" r="10" fill="#eaf4ff" stroke="#f5d76e" stroke-width="2.4"/>
  <path d="M15 13 L15 6.5 M15 13 L19.5 15" stroke="#25306b" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="15" cy="13" r="1.3" fill="#25306b"/>
  <path d="M15 2 L15 4 M15 22 L15 24 M4 13 L6 13 M24 13 L26 13" stroke="#25306b" stroke-width="1.2"/>
</svg>`,
    weapon_angel: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 80" width="60" height="160">
  <rect x="13" y="22" width="4" height="56" rx="2" fill="#fff6dc"/>
  <rect x="12" y="58" width="6" height="12" rx="2" fill="#f5c542"/>
  <circle cx="15" cy="13" r="14" fill="#fff1a8" opacity=".5"/>
  <path d="M15 22 Q3 20 1 8 Q8 10 15 16 Z M15 22 Q27 20 29 8 Q22 10 15 16 Z" fill="#fff" stroke="#e8c76a" stroke-width="1"/>
  <ellipse cx="15" cy="6" rx="7" ry="2.4" fill="none" stroke="#f5c542" stroke-width="2"/>
  <circle cx="15" cy="15" r="3.2" fill="#ffe680" stroke="#fff" stroke-width="1"/>
</svg>`
};

// ---------- 동물 귀 마법소녀 24명 ----------
// 귀·꼬리는 왼쪽 것을 그리고 오른쪽은 거울로 뒤집음. 좌표는 chibiGirlSvg와 같은 56x64(위로 -10까지)
const mirror = (s) => `${s}<g transform="translate(56 0) scale(-1 1)">${s}</g>`;
const EARS = {
    cat: (c, i) => mirror(`<path d="M11.5 15 L12 -1 L22 7.5 Z" fill="${c}"/><path d="M13.6 11.5 L14 3.2 L19.4 7.8 Z" fill="${i}" stroke="none"/>`),
    fox: (c, i) => mirror(`<path d="M10 17 L9 -6 L23.5 7 Z" fill="${c}"/><path d="M12.5 13 L12 -0.5 L20 7.5 Z" fill="${i}" stroke="none"/>`),
    bat: (c, i) => mirror(`<path d="M13 13 L4 -7 L23 6 Z" fill="${c}"/><path d="M14 10 L8 -2 L19.5 6.5 Z" fill="${i}" stroke="none"/>`),
    rabbit: (c, i) => mirror(`<ellipse cx="17" cy="-2" rx="4.3" ry="12" transform="rotate(-14 17 -2)" fill="${c}"/><ellipse cx="17" cy="-1" rx="2.2" ry="8.5" transform="rotate(-14 17 -1)" fill="${i}" stroke="none"/>`),
    alpaca: (c, i) => mirror(`<ellipse cx="12" cy="3" rx="3.2" ry="7.5" transform="rotate(-30 12 3)" fill="${c}"/><ellipse cx="12.3" cy="3.4" rx="1.5" ry="5" transform="rotate(-30 12.3 3.4)" fill="${i}" stroke="none"/>`),
    dog: (c, i) => mirror(`<path d="M15 8 Q4 7 4.5 21 Q5 28 10.5 26 Q12 18 17 11 Z" fill="${c}"/><path d="M13 11 Q7 12 7.3 20 Q8 23.5 10 22.5 Q11 17 14 12.5 Z" fill="${i}" stroke="none"/>`),
    round: (c, i) => mirror(`<circle cx="13" cy="8" r="5.6" fill="${c}"/><circle cx="13.4" cy="8.4" r="3" fill="${i}" stroke="none"/>`),
    sheep: (c, i) => mirror(`<path d="M15 9 Q5 4 5 13 Q5 19.5 11.5 18 Q8.5 13.5 12.5 13 Q13.5 15 15.5 13 Z" fill="${c}"/><ellipse cx="9" cy="20" rx="4" ry="2.2" transform="rotate(20 9 20)" fill="${i}"/>`),
    deer: (c, i) => mirror(`<path d="M17 8 L13 -5 M14.6 -0.5 L9.5 -2.5 M15.6 3.5 L19.5 -3" fill="none" stroke="${LINE}" stroke-width="3.2" stroke-linecap="round"/><path d="M17 8 L13 -5 M14.6 -0.5 L9.5 -2.5 M15.6 3.5 L19.5 -3" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="9.5" cy="12" rx="4.5" ry="2.4" transform="rotate(-25 9.5 12)" fill="${i}"/>`),
    owl: (c) => mirror(`<path d="M14 11 L9 -3 L16.5 3.5 L20 7 Z" fill="${c}"/>`),
    squirrel: (c, i) => mirror(`<path d="M12 14 L12.5 0 L14.5 -4 L16 0.5 L21.5 8 Z" fill="${c}"/><path d="M14 10.5 L14.4 3 L18.5 8 Z" fill="${i}" stroke="none"/>`),
    dragon: (c, i) => mirror(`<path d="M18 7.5 Q14 -2 7 -5 Q12 1 14 9.5 Z" fill="${c}"/><path d="M12.5 13 L6 9 L13 9.5 Z" fill="${i}"/>`),
    tiger: (c, i) => mirror(`<circle cx="13" cy="8" r="5.4" fill="${c}"/><circle cx="13.4" cy="8.4" r="2.8" fill="${i}" stroke="none"/><path d="M10 5 L12.5 6.5" stroke="#3a2340" stroke-width=".9"/>`),
    none: () => ''
};
// 꼬리: 몸 뒤 오른쪽
const TAILS = {
    cat: (c) => `<path d="M37 50 Q50 53 49 41 Q48.5 34 52 31 L53.6 32.6 Q50.6 35.2 51.1 41 Q52.2 55.5 37 52.6 Z" fill="${c}"/>`,
    fox: (c, t) => `<path d="M36 51 Q53 55 54 38 Q54 29 48 27 Q50.5 38 44 42 Q40 46 36 46 Z" fill="${c}"/><path d="M54 38 Q54 29 48 27 Q51.8 33 50 38.5 Z" fill="${t}"/>`,
    nine: (c, t) => [-28, 0, 28].map(a => `<g transform="rotate(${a} 38 50)"><path d="M36 51 Q52 54 53 39 Q53 31 48 29 Q50 38 44 42 Q40 46 36 46 Z" fill="${c}"/><path d="M53 39 Q53 31 48 29 Q51.2 34 49.6 39 Z" fill="${t}"/></g>`).join(''),
    puff: (c) => `<circle cx="38.5" cy="50.5" r="3.6" fill="${c}"/>`,
    dog: (c) => `<path d="M37 49 Q47 49 46.5 41 Q46 36.5 42 38 L43 40 Q44.6 40 44.6 42 Q44.6 47 37 46.5 Z" fill="${c}"/>`,
    round: (c) => `<circle cx="38.5" cy="51" r="2.9" fill="${c}"/>`,
    squirrel: (c) => `<path d="M36 52 Q55 55 53 36 Q51 25 42 29 Q49 33 47 42 Q45 48 36 48 Z" fill="${c}"/>`,
    stripe: (c, t) => `<path d="M37 50 Q50 53 49 41 Q48.5 34 52 31 L53.6 32.6 Q50.6 35.2 51.1 41 Q52.2 55.5 37 52.6 Z" fill="${c}"/><path d="M42 51 L43 53.5 M47 49 L49.5 50 M50 43 L52.6 43" stroke="${t}" stroke-width="1.4"/>`,
    raccoon: (c, t) => `<path d="M36 51 Q52 55 52 42 Q52 37 49 35 Q49.5 43 44 45.5 Q40 47 36 47 Z" fill="${c}"/><path d="M42 47.2 L43.5 52.5 M46.6 45 L49 50.5 M49.5 40.5 L52 43" stroke="${t}" stroke-width="1.6"/>`,
    dragon: (c) => `<path d="M36 52 Q50 57 55 45 L51 46.6 Q46 51 38 48 Z" fill="${c}"/><path d="M44 50.4 L45 47.6 L47 49.8 M49.6 48.6 L51.6 46 L52.4 48.6" fill="none" stroke="#f5d76e" stroke-width="1"/>`,
    feather: (c) => `<path d="M36 50 L46 48 L44 51 L47 52 L37 53 Z" fill="${c}"/>`,
    none: () => ''
};
const HAIR_BACK = {
    long: (d) => `<path d="M11 20 Q8 44 12 55 L44 55 Q48 44 45 20 Z" fill="${d}"/>`,
    twin: (d) => `<path d="M10 15 Q1 30 6 47 Q9 52 12 47 Q9 34 14 22 Z M46 15 Q55 30 50 47 Q47 52 44 47 Q47 34 42 22 Z" fill="${d}"/>`,
    pony: (d) => `<path d="M36 7 Q53 4 51 22 Q50 36 42 44 Q46 30 43 18 Q41 11 36 7 Z" fill="${d}"/>`,
    short: () => ''
};
const chestDefault = (col, rib) => `<path d="M20 37 L28 41 L36 37 L36 39 L28 43 L20 39 Z" fill="${col}"/><path d="M25.8 41.5 L28 43.5 L30.2 41.5 L29.4 46 L28 44.8 L26.6 46 Z" fill="${rib}"/>`;

// 속성(el) → 무기 그림, 공격 탄, 공격 소리
const ELEMENTS = {
    basic: ['apprentice', 'shot_star', 'apprentice'], ice: ['ice', 'shot_ice', 'ice'], fire: ['fire', 'shot_fire', 'fire'],
    bolt: ['lightning', 'shot_bolt', 'lightning'], poison: ['poison', 'shot_poison', 'poison'], wind: ['wind', 'shot_wind', 'wind'],
    star: ['star', 'shot_star', 'apprentice'], arcane: ['archmage', 'shot_arcane', 'archmage'], time: ['time', 'shot_time', 'time'],
    holy: ['angel', 'shot_holy', 'angel']
};
// 등급: 0 일반, 1 희귀, 2 영웅, 3 전설, 4 신화
const GRADES = [
    { name: '일반', color: '#e6e6e6', hex: 0xcfd6e0 },
    { name: '희귀', color: '#6fc3ff', hex: 0x4fb0ff },
    { name: '영웅', color: '#c890ff', hex: 0xb06bff },
    { name: '전설', color: '#ffb347', hex: 0xff9a1f },
    { name: '신화', color: '#ff6b9a', hex: 0xff3d7f }
];

// 능력: slow(감속)+multi(동시 공격 수), splash(범위), chain(번개 연쇄), poison(초당 독 = 데미지×값, 4초),
// knock(밀기), buff+support(공격 안 하고 주변 공격 간격 ×값), stun(기절 ms), crit(치명타 확률, 2.5배), gold(처치 시 추가 골드)
function girl(key, name, grade, el, stats, look) {
    const [weapon, shot, sfx] = ELEMENTS[el];
    const [earShape, earCol, earIn] = look.ears;
    const [tailShape, tailCol, tailTip] = look.tail;
    const art = { ...look,
        back: HAIR_BACK[look.hb || 'short'](look.hairDark) + (look.back || ''),
        chest: look.chest || chestDefault(look.skirt, look.rib || look.eye),
        ears: EARS[earShape](earCol, earIn),
        tail: TAILS[tailShape](tailCol, tailTip) };
    return { key, name, grade, el, weapon, shot, sfx, color: look.glow, ...stats, art };
}

const TOWER_TYPES = [
    // ----- 일반 -----
    girl('cat', '고양이 견습생', 0, 'basic', { range: 155, fireRate: 700, damage: 1, desc: '기본 마법' },
        { glow: 0xffe066, hair: '#b38be6', hairDark: '#8a63c4', hairLight: '#e2ccff', eye: '#7a4fd6', eyeLight: '#c9a8ff', top: '#ffffff', skirt: '#2f3c8a', trim: '#ffffff', shoe: '#5a3324', rib: '#ff4f7a',
          hb: 'twin', ears: ['cat', '#8a63c4', '#ffc2d8'], tail: ['cat', '#8a63c4'] }),
    girl('rabbit', '토끼 마법소녀', 0, 'basic', { range: 140, fireRate: 420, damage: 0.6, desc: '빠른 연속 공격' },
        { glow: 0xffb3dc, hair: '#ffc2dc', hairDark: '#e88ab4', hairLight: '#fff0f6', eye: '#ff5fa8', eyeLight: '#ffc2e2', top: '#ffffff', skirt: '#ff7ab8', trim: '#ffffff', shoe: '#ff7ab8',
          hb: 'short', ears: ['rabbit', '#ffffff', '#ffb3cc'], tail: ['puff', '#ffffff'] }),
    girl('puppy', '강아지 마법소녀', 0, 'ice', { range: 150, fireRate: 800, damage: 0.6, slow: 0.5, desc: '얼음 감속' },
        { glow: 0x7fd8ff, hair: '#e8c39a', hairDark: '#b88a5a', hairLight: '#fff0dc', eye: '#3a8fd6', eyeLight: '#9fd8ff', top: '#eaf6ff', skirt: '#7cc4f0', trim: '#ffffff', shoe: '#4a6c9a',
          hb: 'long', ears: ['dog', '#b88a5a', '#8a6038'], tail: ['dog', '#e8c39a'] }),
    girl('hamster', '햄스터 마법소녀', 0, 'basic', { range: 150, fireRate: 750, damage: 0.8, gold: 2, desc: '처치하면 골드 +2' },
        { glow: 0xffc070, hair: '#ffb870', hairDark: '#e08a3a', hairLight: '#fff0d8', eye: '#8a4a1a', eyeLight: '#e0a060', top: '#ffffff', skirt: '#e0703a', trim: '#ffe08a', shoe: '#8a4a1a',
          hb: 'short', ears: ['round', '#ffb870', '#ffd6e0'], tail: ['round', '#ffb870'] }),
    girl('chick', '병아리 마법소녀', 0, 'fire', { range: 140, fireRate: 1000, damage: 0.9, splash: 42, desc: '작은 폭발' },
        { glow: 0xffd000, hair: '#ffe45c', hairDark: '#e0b000', hairLight: '#fffbd0', eye: '#e08a00', eyeLight: '#ffe08a', top: '#ffffff', skirt: '#ffb000', trim: '#ffffff', shoe: '#ff8a00',
          hb: 'short', ears: ['none'], tail: ['feather', '#ffe45c'],
          extra: '<path d="M26 7 Q24 -2 28 -4 Q27.5 1 30.5 -3 Q30.5 2 31.5 7 Z" fill="#ffe45c"/>' }),
    girl('squirrel', '다람쥐 마법소녀', 0, 'arcane', { range: 210, fireRate: 1000, damage: 1.3, desc: '먼 거리 저격' },
        { glow: 0xc8784a, hair: '#c8784a', hairDark: '#8a4a2a', hairLight: '#f0c8a0', eye: '#2f8a4a', eyeLight: '#9fe0a8', top: '#fff6e0', skirt: '#5a7a3a', trim: '#ffffff', shoe: '#5a3a24',
          hb: 'pony', ears: ['squirrel', '#8a4a2a', '#f0c8a0'], tail: ['squirrel', '#c8784a'] }),
    // ----- 희귀 -----
    girl('fox', '여우 불꽃술사', 1, 'fire', { range: 155, fireRate: 950, damage: 2.6, splash: 65, desc: '불꽃 폭발' },
        { glow: 0xff7a1a, hair: '#ff7a3c', hairDark: '#c2401e', hairLight: '#ffd0a8', eye: '#ff9a1f', eyeLight: '#ffe08a', top: '#ff8a3d', skirt: '#3a2630', trim: '#ffd04d', shoe: '#ffffff', rib: '#ffd04d',
          hb: 'long', ears: ['fox', '#ff7a3c', '#ffffff'], tail: ['fox', '#ff7a3c', '#ffffff'] }),
    girl('snowfox', '북극여우 마법소녀', 1, 'ice', { range: 170, fireRate: 800, damage: 1.6, slow: 0.5, multi: 2, desc: '2마리 감속' },
        { glow: 0x7fd8ff, hair: '#f0f6ff', hairDark: '#b8c8e0', hairLight: '#ffffff', eye: '#2f8fd6', eyeLight: '#8fd8ff', top: '#f4fbff', skirt: '#7cc4f0', trim: '#ffffff', shoe: '#4a6c9a',
          hb: 'long', ears: ['fox', '#f0f6ff', '#cfe6ff'], tail: ['fox', '#f0f6ff', '#cfe6ff'],
          extra: '<path d="M39 8 L39 16 M35.5 10 L42.5 14 M42.5 10 L35.5 14" stroke="#5ec8ff" stroke-width="1.3" stroke-linecap="round"/>' }),
    girl('sheep', '양 번개술사', 1, 'bolt', { range: 165, fireRate: 900, damage: 2.4, chain: 2, desc: '2마리 연쇄 번개' },
        { glow: 0xffe14d, hair: '#fff8e8', hairDark: '#e0d0b0', hairLight: '#ffffff', eye: '#e08a00', eyeLight: '#ffe08a', top: '#ffffff', skirt: '#3a3f6b', trim: '#ffe14d', shoe: '#3a3f6b', rib: '#ffe14d',
          hb: 'short', ears: ['sheep', '#e8c890', '#fff8e8'], tail: ['puff', '#fff8e8'],
          extra: '<path d="M40 6 L36.5 12 L39 12 L37 17.5 L42.5 10.5 L40 10.5 L42 6 Z" fill="#ffe14d"/>' }),
    girl('raccoon', '너구리 독술사', 1, 'poison', { range: 160, fireRate: 850, damage: 1.4, poison: 1.6, desc: '독 지속 피해' },
        { glow: 0x9be15d, hair: '#9a9aa8', hairDark: '#5a5a68', hairLight: '#d8d8e0', eye: '#8b3bd6', eyeLight: '#d6a8ff', top: '#4b2a5e', skirt: '#2e1f3a', trim: '#9be15d', shoe: '#2e1f3a', rib: '#9be15d',
          hb: 'short', ears: ['round', '#5a5a68', '#d8d8e0'], tail: ['raccoon', '#9a9aa8', '#4a4a58'] }),
    girl('deer', '사슴 바람술사', 1, 'wind', { range: 155, fireRate: 1000, damage: 2, knock: 45, desc: '뒤로 밀쳐내기' },
        { glow: 0x7ff0c8, hair: '#d8a878', hairDark: '#a8784a', hairLight: '#fff0dc', eye: '#1f9e78', eyeLight: '#8ff0c8', top: '#ffffff', skirt: '#3cb38a', trim: '#ffffff', shoe: '#2f7d63',
          hb: 'pony', ears: ['deer', '#f5e6c8', '#d8a878'], tail: ['puff', '#ffffff'] }),
    girl('bear', '곰 마법소녀', 1, 'basic', { range: 150, fireRate: 650, damage: 2.4, crit: 0.25, desc: '치명타 25%' },
        { glow: 0xff8fab, hair: '#a8683a', hairDark: '#6a3a1a', hairLight: '#e0b088', eye: '#c22f4a', eyeLight: '#ff9ab0', top: '#ffffff', skirt: '#c22f4a', trim: '#ffffff', shoe: '#6a3a1a',
          hb: 'twin', ears: ['round', '#6a3a1a', '#e0b088'], tail: ['round', '#a8683a'] }),
    // ----- 영웅 -----
    girl('wolf', '늑대 마법검사', 2, 'basic', { range: 145, fireRate: 450, damage: 5, crit: 0.3, desc: '빠른 공격 · 치명타 30%' },
        { glow: 0xc8d0e8, hair: '#8a96b0', hairDark: '#4a5470', hairLight: '#d8e0f0', eye: '#ffcc00', eyeLight: '#fff0a0', top: '#2b2f45', skirt: '#1b1f30', trim: '#c8d0e8', shoe: '#1b1f30',
          hb: 'long', ears: ['fox', '#4a5470', '#d8e0f0'], tail: ['fox', '#8a96b0', '#d8e0f0'] }),
    girl('panda', '판다 마법소녀', 2, 'time', { range: 165, fireRate: 850, damage: 5, stun: 500, desc: '맞으면 잠깐 기절' },
        { glow: 0x9fb4ff, hair: '#f4f4f4', hairDark: '#c8c8c8', hairLight: '#ffffff', eye: '#3a6fd6', eyeLight: '#a8d0ff', top: '#ffffff', skirt: '#25306b', trim: '#f5d76e', shoe: '#222222', rib: '#f5d76e',
          hb: 'twin', ears: ['round', '#222222', '#555555'], tail: ['round', '#ffffff'] }),
    girl('owl', '부엉이 대마법사', 2, 'arcane', { range: 240, fireRate: 500, damage: 6, desc: '먼 거리 · 빠른 공격' },
        { glow: 0xc86bff, hair: '#a88a6a', hairDark: '#6a5038', hairLight: '#e8d8c0', eye: '#ffb000', eyeLight: '#ffe680', top: '#3a2a66', skirt: '#2b1f4a', trim: '#f5d76e', shoe: '#2b1f4a', rib: '#c86bff',
          hb: 'long', back: '<path d="M14 36 L42 36 L46 56 L10 56 Z" fill="#5b2a8a"/>', ears: ['owl', '#6a5038'], tail: ['feather', '#a88a6a'] }),
    girl('tiger', '호랑이 폭염술사', 2, 'fire', { range: 160, fireRate: 1000, damage: 7, splash: 80, desc: '큰 폭발' },
        { glow: 0xff7a1a, hair: '#ffa040', hairDark: '#d06010', hairLight: '#ffe0b0', eye: '#2bc48a', eyeLight: '#9dffd6', top: '#ffffff', skirt: '#222222', trim: '#ffa040', shoe: '#222222',
          hb: 'long', ears: ['tiger', '#ffa040', '#ffffff'], tail: ['stripe', '#ffa040', '#3a2340'],
          extra: '<path d="M24 8 L25 12 M28 7 L28 11.5 M32 8 L31 12" stroke="#3a2340" stroke-width="1.1" stroke-linecap="round"/>' }),
    girl('bat', '박쥐 독술사', 2, 'poison', { range: 170, fireRate: 900, damage: 3.5, poison: 2, multi: 2, desc: '2마리에게 독' },
        { glow: 0xb06bff, hair: '#5a3a7a', hairDark: '#2e1a46', hairLight: '#a88ad0', eye: '#e0304a', eyeLight: '#ff9aa8', top: '#2e1a46', skirt: '#1a0f2a', trim: '#e0304a', shoe: '#1a0f2a', rib: '#e0304a',
          hb: 'short', ears: ['bat', '#2e1a46', '#a88ad0'], tail: ['none'],
          back: '<path d="M18 40 Q4 30 2 18 Q7 22 9 20 Q9 25 13 25 Q12 30 18 34 Z M38 40 Q52 30 54 18 Q49 22 47 20 Q47 25 43 25 Q44 30 38 34 Z" fill="#2e1a46"/>' }),
    girl('alpaca', '알파카 별빛술사', 2, 'star', { range: 165, fireRate: 1000, damage: 2.5, buff: 0.75, support: true, desc: '주변 공격 속도 +33% · 약한 공격' },
        { glow: 0xffb3ec, hair: '#fff2e0', hairDark: '#e0c8a8', hairLight: '#ffffff', eye: '#ff5fa8', eyeLight: '#ffc2e2', top: '#fff0f8', skirt: '#ff7ab8', trim: '#ffffff', shoe: '#ff7ab8', rib: '#ffe066',
          hb: 'long', ears: ['alpaca', '#fff2e0', '#ffd0e0'], tail: ['puff', '#fff2e0'],
          extra: '<path d="M40 4 L41.2 6.8 L44 7 L41.9 8.9 L42.5 11.6 L40 10.2 L37.5 11.6 L38.1 8.9 L36 7 L38.8 6.8 Z" fill="#ffe066"/>' }),
    // ----- 전설 -----
    girl('ninetail', '구미호', 3, 'fire', { range: 180, fireRate: 900, damage: 14, splash: 70, multi: 3, desc: '3마리에게 불꽃 폭발' },
        { glow: 0xff5a3c, hair: '#fff6e8', hairDark: '#e8c890', hairLight: '#ffffff', eye: '#e0302a', eyeLight: '#ffb0a0', top: '#ffffff', skirt: '#c22030', trim: '#f5d76e', shoe: '#c22030', rib: '#c22030',
          hb: 'long', ears: ['fox', '#fff6e8', '#ffb0b0'], tail: ['nine', '#fff6e8', '#ffb070'] }),
    girl('blackcat', '흑묘 시간술사', 3, 'time', { range: 200, fireRate: 700, damage: 14, stun: 500, multi: 2, desc: '2마리 기절' },
        { glow: 0x6fb7ff, hair: '#3a3448', hairDark: '#1e1a28', hairLight: '#8a80a8', eye: '#ffd000', eyeLight: '#fff3a0', top: '#25306b', skirt: '#1b2148', trim: '#f5d76e', shoe: '#1b2148', rib: '#f5d76e',
          hb: 'long', back: '<path d="M14 36 L42 36 L45 54 L11 54 Z" fill="#1b2148"/>', ears: ['cat', '#1e1a28', '#8a80a8'], tail: ['cat', '#2a2438'],
          extra: '<circle cx="40" cy="9" r="4.2" fill="#eaf4ff"/><path d="M40 9 L40 6.4 M40 9 L42 10" stroke="#25306b" stroke-width=".7" stroke-linecap="round"/><circle cx="40" cy="9" r="4.2" fill="none" stroke="#f5d76e" stroke-width="1"/>' }),
    girl('dragon', '용의 마법소녀', 3, 'bolt', { range: 190, fireRate: 800, damage: 15, chain: 4, desc: '4마리 연쇄 번개' },
        { glow: 0x4ac0a0, hair: '#4ac0a0', hairDark: '#1f7a68', hairLight: '#b8ffe8', eye: '#ff5a2a', eyeLight: '#ffc08a', top: '#ffffff', skirt: '#1f7a68', trim: '#f5d76e', shoe: '#1f7a68', rib: '#f5d76e',
          hb: 'long', ears: ['dragon', '#f5d76e', '#4ac0a0'], tail: ['dragon', '#4ac0a0'] }),
    girl('unicorn', '유니콘 별빛술사', 3, 'star', { range: 200, fireRate: 900, damage: 7, buff: 0.6, support: true, desc: '주변 공격 속도 +67% · 약한 공격' },
        { glow: 0xe8b8ff, hair: '#ffd6f4', hairDark: '#c8a8f0', hairLight: '#ffffff', eye: '#b06bff', eyeLight: '#e8c8ff', top: '#ffffff', skirt: '#c8a8f0', trim: '#ffffff', shoe: '#c8a8f0', rib: '#7fd8ff',
          hb: 'long', ears: ['cat', '#ffffff', '#ffd6f4'], tail: ['fox', '#ffd6f4', '#a8e0ff'],
          extra: '<path d="M26.4 5 L28 -9 L29.6 5 Z" fill="#fff6c8"/><path d="M26.8 1 L29.2 0 M27.2 -3 L28.9 -4" stroke="#f5c542" stroke-width=".7"/>' }),
    // ----- 신화 -----
    girl('qilin', '기린 신수', 4, 'bolt', { range: 220, fireRate: 600, damage: 32, chain: 4, stun: 400, desc: '4마리 연쇄 번개 + 기절' },
        { glow: 0xffd000, hair: '#ffe07a', hairDark: '#d9a93a', hairLight: '#fff6c8', eye: '#e0302a', eyeLight: '#ffb0a0', top: '#c22030', skirt: '#7a1020', trim: '#f5d76e', shoe: '#7a1020', rib: '#f5d76e',
          hb: 'long', ears: ['dragon', '#f5d76e', '#ffe07a'], tail: ['dragon', '#ffe07a'],
          extra: '<path d="M26.6 5 L28 -8 L29.4 5 Z" fill="#f5d76e"/><path d="M28 -8 Q25 -12 28 -15 Q27.5 -12 30 -11 Q29 -9 28 -8 Z" fill="#ff7a1a" stroke="none"/>' }),
    girl('moonrabbit', '달토끼 여신', 4, 'holy', { range: 260, fireRate: 450, damage: 50, splash: 70, crit: 0.3, desc: '성스러운 폭발 · 치명타 30%' },
        { glow: 0xfff1a8, hair: '#f4f0ff', hairDark: '#c0b8e8', hairLight: '#ffffff', eye: '#5a6fd6', eyeLight: '#c0d0ff', top: '#ffffff', skirt: '#2b2f6b', trim: '#f5d76e', shoe: '#2b2f6b', rib: '#f5d76e',
          hb: 'long', ears: ['rabbit', '#ffffff', '#e0d8ff'], tail: ['puff', '#ffffff'],
          extra: '<path d="M38 2 A6 6 0 1 0 44 10 A4.6 4.6 0 1 1 38 2 Z" fill="#ffe680"/>' })
];
// 소환하면 나오는 등급 확률(%): 일반 85, 희귀 13, 영웅 2. 그 위는 합성으로만
const SUMMON_ODDS = [85, 13, 2, 0, 0];

const ENEMY_TYPES = {
    walker: { name: '좀비 학생', desc: '가장 흔한 좀비', hp: 2, speed: 85, reward: 10, scale: 0.51,
        art: { skin: '#a8d5a2', clothes: '#3e4a5c', shirt: '#e9e9e9', tie: '#7a2a2a', hair: '#5a4636', eye: '#c33' } },
    runner: { name: '육상부 좀비', desc: '아주 빨라요', hp: 1, speed: 155, reward: 10, scale: 0.46,
        art: { skin: '#b8dca0', clothes: '#d94848', shirt: '#fff', tie: '#fff', hair: '#2e2e2e', eye: '#c33',
            extra: '<rect x="9.5" y="9" width="29" height="3" rx="1.5" fill="#fff"/>' } },
    tank: { name: '유도부 좀비', desc: '튼튼하고 느려요', hp: 7, speed: 55, reward: 25, scale: 0.68,
        art: { skin: '#8fbf8a', clothes: '#f4f4f4', shirt: '#f4f4f4', tie: '#222', hair: '#1f1f1f', eye: '#c33',
            extra: '<rect x="14.5" y="42" width="19" height="2.5" fill="#222"/>' } },
    // 방송부: 주변 좀비를 빠르게(haste) / 양호교사: 주변 좀비 체력 회복(heal) / 수영부: 감속 안 됨(noSlow)
    swimmer: { name: '수영부 좀비', desc: '얼음 감속이 안 통해요', hp: 2, speed: 115, reward: 12, scale: 0.49, noSlow: true,
        art: { skin: '#a8d5c8', clothes: '#1f3f7a', shirt: '#1f3f7a', tie: '#1f3f7a', hair: '#2f6fd6', eye: '#c33',
            extra: '<path d="M8.6 18 Q8.6 3 24 3 Q39.4 3 39.4 18 Q24 11 8.6 18 Z" fill="#2f6fd6"/><path d="M10 13.5 Q24 9.5 38 13.5" fill="none" stroke="#222" stroke-width="1.2"/><circle cx="18" cy="12.4" r="2.6" fill="#9be7ff"/><circle cx="30" cy="12.4" r="2.6" fill="#9be7ff"/>' } },
    broadcaster: { name: '방송부 좀비', desc: '주변 좀비를 빠르게 해요', hp: 2, speed: 85, reward: 12, scale: 0.51, haste: true,
        art: { skin: '#b5d6a0', clothes: '#5a3e7a', shirt: '#fff', tie: '#e84a5f', hair: '#3d2b22', eye: '#c33',
            extra: '<path d="M9.5 19 Q9.5 3.5 24 3.5 Q38.5 3.5 38.5 19" fill="none" stroke="#333" stroke-width="2"/><rect x="6.5" y="15.5" width="5" height="8" rx="2" fill="#e84a5f"/><rect x="36.5" y="15.5" width="5" height="8" rx="2" fill="#e84a5f"/><path d="M9 23 Q11 30 15.5 30.5" fill="none" stroke="#333" stroke-width="1.1"/><circle cx="16" cy="30.5" r="1.5" fill="#333"/>' } },
    nurse: { name: '양호교사 좀비', desc: '2초마다 주변 좀비 체력 회복', hp: 4, speed: 70, reward: 15, scale: 0.54, heal: true,
        art: { skin: '#a3cfa0', clothes: '#f4f4f4', shirt: '#cfe8ff', tie: '#cfe8ff', hair: '#6b4a3a', eye: '#c33',
            extra: '<path d="M15 6.5 L33 6.5 L31 0.6 L17 0.6 Z" fill="#fff"/><path d="M23 1.4 h2 v1.4 h1.4 v2 h-1.4 v1.4 h-2 v-1.4 h-1.4 v-2 h1.4 Z" fill="#e33"/><path d="M20 38 h2 v2 h2 v2 h-2 v2 h-2 v-2 h-2 v-2 h2 Z" fill="#e33"/>' } },
    boss: { name: '좀비 교감선생님', desc: '보스 · 튼튼해요 (학교 닿으면 체력 -5)', hp: 40, speed: 40, reward: 100, scale: 0.86, boss: true,
        art: { skin: '#9cc79a', clothes: '#4a3b2a', shirt: '#fff', tie: '#1f4fa8', hair: '#777', eye: '#ff2222',
            extra: '<circle cx="18" cy="20.5" r="5.4" fill="none" stroke="#222" stroke-width="1.3"/><circle cx="29.8" cy="20.3" r="5.4" fill="none" stroke="#222" stroke-width="1.3"/><path d="M23.4 20.4 L24.4 20.4" stroke="#222" stroke-width="1.3"/>' } },
    pe: { name: '좀비 체육선생님', desc: '보스 · 빠르게 달려와요 (체력 -5)', hp: 30, speed: 70, reward: 100, scale: 0.83, boss: true,
        art: { skin: '#a6cf96', clothes: '#d23a3a', shirt: '#fff', tie: '#d23a3a', hair: '#222', eye: '#ff2222',
            extra: '<path d="M9.6 14 Q24 10 38.4 14 L38.4 16.6 Q24 12.6 9.6 16.6 Z" fill="#fff"/><path d="M5 35.2 L15 35.2 M33 37.2 L43 37.2" stroke="#fff" stroke-width="1"/><path d="M20 33 L24 37.5 L28 33" fill="none" stroke="#ffd93b" stroke-width="1"/><rect x="22.2" y="37.3" width="4.4" height="2.6" rx="1.2" fill="#ddd"/>' } },
    principal: { name: '좀비 교장선생님', desc: '최종 보스 · 아주 튼튼해요 (체력 -8)', hp: 90, speed: 30, reward: 200, scale: 0.94, boss: true,
        art: { skin: '#95bf93', clothes: '#22222e', shirt: '#fff', tie: '#a8323e', hair: '#95bf93', eye: '#ff2222',
            extra: '<path d="M9.4 18 Q8.8 12 11.4 9.6 L13 17 Z M38.6 18 Q39.2 12 36.6 9.6 L35 17 Z" fill="#ddd"/><path d="M17 27 Q20.5 24.6 24 26.8 Q27.5 24.6 31 27 Q27.5 28.6 24 27.8 Q20.5 28.6 17 27 Z" fill="#e8e8e8"/><path d="M31 34 h3 v3 h-3 Z" fill="#f5d76e"/>' } }
};
// 보스 웨이브마다 나오는 보스 (웨이브 10·20·30·40·50)
const BOSS_WAVES = { 10: ['boss'], 20: ['pe'], 30: ['principal'], 40: ['boss', 'pe'], 50: ['boss', 'pe', 'principal'] };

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

// AI(ComfyUI)로 다시 그린 마법소녀 키 목록. 여기에 넣으면 코드 그림 대신 art/girls/키.png를 씀
const AI_GIRLS = TOWER_TYPES.map(t => t.key); // 24명 모두
// Wan 2.2 영상에서 뽑은 공격 동작: art/anim/키_attack.webp (240x222 프레임 8장, 가로 한 줄). 그림은 화면 왼쪽을 가리킴
const AI_ANIMS = AI_GIRLS;
const AI_ZOMBIES = ['walker', 'runner', 'tank', 'swimmer', 'broadcaster', 'nurse', 'boss', 'pe', 'principal']; // art/zombies/키.png (144x168)
const AI_PROPS = ['dirt', 'tree', 'bench', 'bush', 'school', 'menubg']; // art/props/이름.png: grass·dirt(바닥 무늬), tree·bench·bush(소품), school(학교), menubg(메뉴 배경)
function preloadAssets(scene) {
    const art = {
        school: SCHOOL_SVG,
        shot_star: shotSvg('#fff6a8', '#ffb3ec'),
        shot_ice: shotSvg('#d8f6ff', '#4fc3ff'),
        shot_fire: shotSvg('#ffd04d', '#ff4a1c'),
        shot_arcane: shotSvg('#f3d1ff', '#9b3bff'),
        shot_bolt: shotSvg('#fffbd0', '#ffd000'),
        shot_poison: shotSvg('#d9ffbf', '#6ccf3a'),
        shot_wind: shotSvg('#ecfff8', '#3cd6a0'),
        shot_time: shotSvg('#eaf4ff', '#3a6fd6'),
        shot_holy: shotSvg('#ffffff', '#f5c542')
    };
    for (const t of TOWER_TYPES) if (!AI_GIRLS.includes(t.key)) art['tower_' + t.key] = chibiGirlSvg(t.art);
    // ComfyUI로 그린 그림(art/girls/키.png, 168x222)이 있는 마법소녀는 그 파일을 씀
    for (const k of AI_GIRLS) if (!scene.textures.exists('tower_' + k)) scene.load.image('tower_' + k, 'art/girls/' + k + '.png');
    for (const k of AI_ANIMS) if (!scene.textures.exists('atk_' + k)) scene.load.spritesheet('atk_' + k, 'art/anim/' + k + '_attack.webp', { frameWidth: 240, frameHeight: 222 });
    for (const k of AI_ZOMBIES) if (!scene.textures.exists('enemy_' + k)) scene.load.image('enemy_' + k, 'art/zombies/' + k + '.png');
    for (const k of AI_PROPS) { const key = k === 'school' ? 'school' : 'prop_' + k; if (!scene.textures.exists(key)) scene.load.image(key, 'art/props/' + k + '.png'); }
    Object.assign(art, WEAPON_SVG);
    for (const [k, e] of Object.entries(ENEMY_TYPES)) if (!AI_ZOMBIES.includes(k)) art['enemy_' + k] = zombieSvg(e.art);
    if (AI_PROPS.includes('school')) delete art.school;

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
// m: 픽셀 좌표 맵 { paths: 길 여러 개, slots: 마법소녀 칸, grass: 빈 풀밭 칸 }, key: 맵마다 다른 텍스처 이름
// 넓은 가로 화면에서 맵 양옆이 비지 않게 좌우로 BG_MARGIN씩 더 그림 (맵 좌표는 그대로, 텍스처의 'map' 프레임 = 맵 부분)
const BG_MARGIN = 360;
function bakeBackground(scene, m, key) {
    const S = 720, M = BG_MARGIN;
    // 화면 밖에서 들어오는 길은 넓힌 끝까지 이어서 그림
    const paths = m.paths.map(p => p.map(([x, y], i) => (i === 0 && x < 0 ? [-M - 40, y] : [x, y])));
    // 점 (x,y)가 어떤 길에서 r 안쪽인지 (장식이 길을 덮지 않게)
    const nearRoad = (x, y, r) => paths.some(points => points.slice(1).some(([x2, y2], i) => {
        const [x1, y1] = points[i];
        const len2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
        const t = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / len2));
        return Math.hypot(x - (x1 + t * (x2 - x1)), y - (y1 + t * (y2 - y1))) < r;
    }));
    // AI(ComfyUI)로 그린 바닥·소품 그림이 있으면 그걸 씀 (없으면 아래 코드 그림)
    const img = (k) => (scene.textures.exists(k) ? scene.textures.get(k).getSourceImage() : null);
    const grassImg = img('prop_grass'), dirtImg = img('prop_dirt'), treeImg = img('prop_tree'), benchImg = img('prop_bench'), bushImg = img('prop_bush');
    // 이음매가 안 보이게 그림을 좌우·상하로 뒤집어 붙인 반복 무늬
    const mirrorTile = (im, size) => {
        const c = document.createElement('canvas'); c.width = c.height = size * 2;
        const x = c.getContext('2d');
        for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
            x.save(); x.translate(i * size * 2, j * size * 2); x.scale(i ? -1 : 1, j ? -1 : 1); x.drawImage(im, 0, 0, size, size); x.restore();
        }
        return c;
    };
    canvasTexture(scene, key, S + 2 * M, S, (ctx) => {
        ctx.translate(M, 0);
        // 소품 그림: 밑동 가운데가 (x, y), 가로 폭 w
        const sprite = (im, x, y, w) => { const h = w * im.height / im.width; ctx.drawImage(im, x - w / 2, y - h, w, h); };
        let seed = 7;
        const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        const between = (a, b) => a + rnd() * (b - a);

        const grass = ctx.createLinearGradient(0, 0, 0, S);
        grass.addColorStop(0, '#9edb7c');
        grass.addColorStop(1, '#6fb556');
        ctx.fillStyle = grass; ctx.fillRect(-M, 0, S + 2 * M, S);
        if (grassImg) { ctx.globalAlpha = 0.3; ctx.fillStyle = ctx.createPattern(mirrorTile(grassImg, 240), 'repeat'); ctx.fillRect(-M, 0, S + 2 * M, S); ctx.globalAlpha = 1; } // 원래 밝은 잔디색 위에 무늬만 살짝

        // 잔디 체크무늬 (한 칸 80)
        for (let i = -5; i < 14; i++) for (let j = 0; j < 9; j++) {
            ctx.fillStyle = (i + j) % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)';
            ctx.fillRect(i * 80, j * 80, 80, 80);
        }
        for (let i = 0; i < 900; i++) {
            const x = between(-M, S + M), y = between(0, S);
            ctx.strokeStyle = rnd() < 0.5 ? 'rgba(70,140,60,0.5)' : 'rgba(180,235,140,0.5)';
            ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + between(-2, 2), y - between(4, 8)); ctx.stroke();
        }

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
        stroke(64, dirtImg ? ctx.createPattern(mirrorTile(dirtImg, 160), 'repeat') : '#e3c796');
        if (!dirtImg) stroke(40, '#ead3a8');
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
            if (treeImg) return sprite(treeImg, x, y + 6, 115 * s);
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
            if (benchImg) return sprite(benchImg, x, y + 16, 66);
            ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(x - 30, y + 10, 64, 6);
            ctx.fillStyle = '#5b3d26'; ctx.fillRect(x - 26, y, 4, 14); ctx.fillRect(x + 22, y, 4, 14);
            ctx.fillStyle = '#b0773f'; ctx.fillRect(x - 32, y - 4, 64, 7); ctx.fillRect(x - 32, y - 16, 64, 6);
        };
        // 마법소녀 칸: 반투명 돌판
        const nearSlot = (x, y, r) => m.slots.some(([sx, sy]) => Math.abs(sx - x) < r && Math.abs(sy - y) < r);
        // 마법소녀 칸: 발밑에 둥근 마법진 받침 (키 큰 캐릭터가 위에 서 있는 모양)
        for (const [x, y] of m.slots) {
            const cy = y + 30;
            ctx.fillStyle = 'rgba(30,20,60,0.22)';
            ctx.beginPath(); ctx.ellipse(x, cy + 3, 36, 16, 0, 0, Math.PI * 2); ctx.fill();
            const g = ctx.createRadialGradient(x, cy, 4, x, cy, 36);
            g.addColorStop(0, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(200,190,255,0.25)');
            ctx.fillStyle = g; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(x, cy, 36, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = 'rgba(255,236,160,0.8)'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.ellipse(x, cy, 26, 11, 0, 0, Math.PI * 2); ctx.stroke();
            for (let k = 0; k < 8; k++) { // 마법진 점
                const a = k * Math.PI / 4;
                ctx.fillStyle = 'rgba(255,236,160,0.9)';
                ctx.beginPath(); ctx.arc(x + Math.cos(a) * 31, cy + Math.sin(a) * 13.5, 1.6, 0, Math.PI * 2); ctx.fill();
            }
        }

        // 빈 풀밭 칸 중 길에서 떨어진 곳에 벚꽃나무·벤치를 몇 개 (맵마다 자동으로 골라짐)
        const side = [];
        for (let c = -4; c < 13; c++) if (c < 0 || c > 8) for (let r = (c + 9) % 2; r < 9; r += 2) side.push([c * 80 + 40, r * 80 + 40]);
        const spots = m.grass.concat(side).filter(([x, y]) => !nearRoad(x, y, 70));
        spots.forEach(([x, y], i) => {
            if (i % 3 === 0) tree(x, y + 32, 0.62);
            else if (i % 5 === 1) bench(x, y + 10);
            else if (bushImg && i % 3 === 1) sprite(bushImg, x + 8, y + 30, 52);
        });

        for (let i = 0; i < 120; i++) {
            const x = between(-M, S + M), y = between(0, S);
            if (nearRoad(x, y, 44) || nearSlot(x, y, 38)) continue;
            ctx.fillStyle = ['#ffffff', '#ffe066', '#ff9ecb'][i % 3];
            for (let k = 0; k < 4; k++) {
                ctx.beginPath(); ctx.arc(x + Math.cos(k * 1.57) * 2.5, y + Math.sin(k * 1.57) * 2.5, 2, 0, Math.PI * 2); ctx.fill();
            }
            ctx.fillStyle = '#ffb300'; ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI * 2); ctx.fill();
        }

        const vig = ctx.createRadialGradient(S / 2, S / 2, S * 0.35, S / 2, S / 2, S * 0.75);
        vig.addColorStop(0, 'rgba(0,0,0,0)');
        vig.addColorStop(1, 'rgba(20,30,10,0.28)');
        ctx.fillStyle = vig; ctx.fillRect(-M, 0, S + 2 * M, S);
    });
    const tex = scene.textures.get(key);
    if (!tex.has('map')) tex.add('map', 0, M, 0, S, S);
    return scene.add.image(-M, 0, key, '__BASE').setOrigin(0).setDepth(0); // 'map' 프레임이 기본이 되므로 전체를 직접 지정
}
