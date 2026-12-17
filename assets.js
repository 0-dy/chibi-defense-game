// 치비 스타일 에셋 생성 함수

function createChibiCharacter(scene, x, y, type = 'girl') {
    const canvas = document.createElement('canvas');
    canvas.width = 40;
    canvas.height = 50;
    const ctx = canvas.getContext('2d');

    if (type === 'girl' || type === 'enemy') {
        // 머리 (큼)
        ctx.fillStyle = '#FFB6C1';
        ctx.beginPath();
        ctx.arc(20, 15, 12, 0, Math.PI * 2);
        ctx.fill();

        // 눈
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(16, 12, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(24, 12, 2, 0, Math.PI * 2);
        ctx.fill();

        // 볼
        ctx.fillStyle = '#FF69B4';
        ctx.beginPath();
        ctx.arc(13, 16, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(27, 16, 1.5, 0, Math.PI * 2);
        ctx.fill();

        // 입
        ctx.strokeStyle = '#FF1493';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(20, 18, 2, 0, Math.PI);
        ctx.stroke();

        // 몸 (작음 - 치비 스타일)
        ctx.fillStyle = '#FF6B9D';
        ctx.fillRect(14, 27, 12, 15);

        // 팔
        ctx.fillStyle = '#FFB6C1';
        ctx.fillRect(10, 28, 4, 10);
        ctx.fillRect(26, 28, 4, 10);

        // 다리
        ctx.fillStyle = '#FFB6C1';
        ctx.fillRect(15, 42, 3, 8);
        ctx.fillRect(22, 42, 3, 8);

        // 머리 액세서리 (리본)
        ctx.fillStyle = '#FF1493';
        ctx.fillRect(14, 5, 12, 2);
    } else if (type === 'tower') {
        // 타워 타입 미소녀 (마법사 스타일)
        ctx.fillStyle = '#9370DB';
        ctx.beginPath();
        ctx.arc(20, 15, 12, 0, Math.PI * 2);
        ctx.fill();

        // 눈 (다른 색)
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(16, 12, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(24, 12, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // 파란 눈동자
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(16, 13, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(24, 13, 1.5, 0, Math.PI * 2);
        ctx.fill();

        // 몸 (마법 로브)
        ctx.fillStyle = '#7B68EE';
        ctx.fillRect(12, 27, 16, 15);

        // 마법 지팡이
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(32, 28);
        ctx.lineTo(35, 15);
        ctx.stroke();

        // 별 (마법 효과)
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(36, 12, 2, 0, Math.PI * 2);
        ctx.fill();
    }

    const texture = canvas.toDataURL();
    return texture;
}

function createProjectileTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 15;
    canvas.height = 15;
    const ctx = canvas.getContext('2d');

    // 마법 탄환 (별 모양)
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
        const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
        const x = 7.5 + 6 * Math.cos(angle);
        const y = 7.5 + 6 * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();

    // 외곽선
    ctx.strokeStyle = '#FFA500';
    ctx.lineWidth = 1;
    ctx.stroke();

    return canvas.toDataURL();
}

function setupAssets(scene) {
    // 적 에셋 (치비 소녀)
    scene.textures.addBase64('enemy', createChibiCharacter(scene, 0, 0, 'girl'));

    // 타워 에셋 (마법사 치비)
    scene.textures.addBase64('tower', createChibiCharacter(scene, 0, 0, 'tower'));

    // 발사체 에셋
    scene.textures.addBase64('projectile', createProjectileTexture());
}
