// ---------- 소리: 음원 파일 없이 브라우저가 직접 만들어 내는 효과음·배경음악 ----------
const Sfx = (() => {
    const MUTE_KEY = 'gakuen_defense_sound_v1';
    let ctx = null, master = null, sfxBus = null, musicBus = null, noiseBuf = null;
    const VOL_KEY = 'gakuen_defense_volume_v1';
    let muted = false;
    let volume = 0.8; // 0~1, 기본 80% (= 처음 넣었던 소리 크기와 거의 같음)
    try {
        muted = localStorage.getItem(MUTE_KEY) === 'off';
        const v = parseFloat(localStorage.getItem(VOL_KEY));
        if (!isNaN(v)) volume = Math.min(1, Math.max(0, v));
    } catch (e) { /* 무시 */ }
    // 귀에 자연스럽게 들리도록 제곱으로 키움
    const level = () => (muted ? 0 : 0.9 * volume * volume);

    const lastPlayed = {};
    // 같은 소리가 너무 자주 겹치면 시끄러우니 최소 간격(ms)을 둠
    function throttle(name, ms) {
        const now = performance.now();
        if (lastPlayed[name] && now - lastPlayed[name] < ms) return false;
        lastPlayed[name] = now;
        return true;
    }

    // 브라우저는 사용자가 화면을 한 번 눌러야 소리를 낼 수 있게 해 줌
    function unlock() {
        if (!ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            ctx = new AC();
            master = ctx.createGain();
            master.gain.value = level();
            master.connect(ctx.destination);
            sfxBus = ctx.createGain();
            sfxBus.gain.value = 0.9;
            sfxBus.connect(master);
            musicBus = ctx.createGain();
            musicBus.gain.value = 0;
            musicBus.connect(master);
            noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
            const d = noiseBuf.getChannelData(0);
            for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
            loadTracks();
        }
        if (ctx.state === 'suspended' && !document.hidden) ctx.resume().catch(() => {});
        if (music.wanted && !music.timer && !music.src) {
            musicBus.gain.value = music.paused ? 0 : 0.5;
            refreshMusic();
        }
    }
    ['pointerdown', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, unlock, { passive: true }));
    document.addEventListener('visibilitychange', () => {
        if (!ctx) return;
        (document.hidden ? ctx.suspend() : ctx.resume()).catch(() => {});
    });

    const ready = () => ctx && ctx.state === 'running' && level() > 0;
    const freq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

    // 기본 음 하나: 파형, 높이(시작→끝), 길이, 크기
    function tone({ type = 'square', f, f2, dur = 0.12, vol = 0.2, at = 0, bus = sfxBus }) {
        const t = ctx.currentTime + at;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(f, t);
        if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(bus);
        o.start(t);
        o.stop(t + dur + 0.02);
    }

    // 쉬익·쾅 같은 잡음 소리
    function noise({ dur = 0.2, vol = 0.3, filter = 'lowpass', f = 1200, f2, at = 0 }) {
        const t = ctx.currentTime + at;
        const src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        const bq = ctx.createBiquadFilter();
        bq.type = filter;
        bq.frequency.setValueAtTime(f, t);
        if (f2) bq.frequency.exponentialRampToValueAtTime(f2, t + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(vol, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(bq).connect(g).connect(sfxBus);
        src.start(t, Math.random() * 0.5);
        src.stop(t + dur + 0.02);
    }

    const shots = {
        apprentice() { tone({ type: 'triangle', f: 880, f2: 1320, dur: 0.09, vol: 0.12 }); },
        ice() {
            tone({ type: 'sine', f: 1568, f2: 2093, dur: 0.14, vol: 0.09 });
            tone({ type: 'sine', f: 2349, dur: 0.1, vol: 0.05, at: 0.04 });
        },
        fire() { noise({ dur: 0.18, vol: 0.16, filter: 'bandpass', f: 600, f2: 1800 }); },
        archmage() {
            tone({ type: 'square', f: 1047, dur: 0.05, vol: 0.06 });
            tone({ type: 'square', f: 1319, dur: 0.05, vol: 0.06, at: 0.04 });
            tone({ type: 'square', f: 1568, dur: 0.08, vol: 0.06, at: 0.08 });
        },
        lightning() { noise({ dur: 0.12, vol: 0.12, filter: 'highpass', f: 2500, f2: 5000 }); tone({ type: 'sawtooth', f: 1200, f2: 300, dur: 0.1, vol: 0.05 }); },
        poison() { tone({ type: 'sine', f: 300, f2: 520, dur: 0.12, vol: 0.1 }); tone({ type: 'sine', f: 620, dur: 0.06, vol: 0.05, at: 0.08 }); },
        wind() { noise({ dur: 0.22, vol: 0.12, filter: 'bandpass', f: 900, f2: 300 }); },
        time() { tone({ type: 'triangle', f: 1760, dur: 0.05, vol: 0.08 }); tone({ type: 'triangle', f: 1320, dur: 0.05, vol: 0.08, at: 0.09 }); },
        angel() { tone({ type: 'sine', f: 1047, dur: 0.18, vol: 0.08 }); tone({ type: 'sine', f: 1568, dur: 0.18, vol: 0.06, at: 0.03 }); tone({ type: 'sine', f: 2093, dur: 0.2, vol: 0.05, at: 0.06 }); }
    };

    const api = {
        get muted() { return muted; },
        toggleMute() {
            muted = !muted;
            try { localStorage.setItem(MUTE_KEY, muted ? 'off' : 'on'); } catch (e) { /* 무시 */ }
            unlock();
            if (master) master.gain.setTargetAtTime(level(), ctx.currentTime, 0.02);
            return muted;
        },
        get volume() { return volume; },
        // 볼륨 막대에서 호출. 움직이면 음소거도 풀림
        setVolume(v) {
            volume = Math.min(1, Math.max(0, v));
            if (muted && volume > 0) {
                muted = false;
                try { localStorage.setItem(MUTE_KEY, 'on'); } catch (e) { /* 무시 */ }
            }
            try { localStorage.setItem(VOL_KEY, String(volume)); } catch (e) { /* 무시 */ }
            unlock();
            if (master) master.gain.setTargetAtTime(level(), ctx.currentTime, 0.02);
        },
        shoot(key) { if (ready() && throttle('shoot_' + key, 70)) shots[key] && shots[key](); },
        hit() { if (ready() && throttle('hit', 45)) tone({ type: 'square', f: 220, f2: 110, dur: 0.06, vol: 0.08 }); },
        boom() {
            if (!ready() || !throttle('boom', 90)) return;
            noise({ dur: 0.35, vol: 0.35, f: 900, f2: 120 });
            tone({ type: 'sine', f: 120, f2: 45, dur: 0.3, vol: 0.25 });
        },
        coin() {
            if (!ready() || !throttle('coin', 55)) return;
            tone({ type: 'square', f: 1319, dur: 0.06, vol: 0.07 });
            tone({ type: 'square', f: 1976, dur: 0.12, vol: 0.07, at: 0.06 });
        },
        place() {
            if (!ready()) return;
            [523, 659, 784].forEach((f, i) => tone({ type: 'triangle', f, dur: 0.12, vol: 0.14, at: i * 0.05 }));
        },
        error() { if (ready() && throttle('error', 200)) tone({ type: 'square', f: 196, f2: 165, dur: 0.18, vol: 0.08 }); },
        click() { if (ready()) tone({ type: 'triangle', f: 660, f2: 990, dur: 0.06, vol: 0.12 }); },
        pause() {
            if (!ready()) return;
            tone({ type: 'square', f: 784, dur: 0.09, vol: 0.12 });
            tone({ type: 'square', f: 523, dur: 0.16, vol: 0.12, at: 0.09 });
        },
        resume() {
            if (!ready()) return;
            tone({ type: 'square', f: 523, dur: 0.09, vol: 0.12 });
            tone({ type: 'square', f: 784, dur: 0.16, vol: 0.12, at: 0.09 });
        },
        leak() {
            if (!ready() || !throttle('leak', 150)) return;
            tone({ type: 'sawtooth', f: 160, f2: 70, dur: 0.35, vol: 0.18 });
            noise({ dur: 0.25, vol: 0.15, f: 500 });
        },
        bossAlarm() {
            if (!ready()) return;
            for (let i = 0; i < 3; i++) tone({ type: 'sawtooth', f: 330, f2: 220, dur: 0.28, vol: 0.12, at: i * 0.34 });
        },
        start() {
            if (!ready()) return;
            [392, 523, 659].forEach((f, i) => tone({ type: 'square', f, dur: 0.12, vol: 0.09, at: i * 0.09 }));
        },
        clear() {
            if (!ready()) return;
            [523, 659, 784, 1047, 784, 1047].forEach((f, i) =>
                tone({ type: 'square', f, dur: i === 5 ? 0.5 : 0.13, vol: 0.1, at: i * 0.12 }));
            [262, 330, 392].forEach(f => tone({ type: 'triangle', f, dur: 0.8, vol: 0.08, at: 0.6 }));
        },
        lose() {
            if (!ready()) return;
            [392, 370, 349, 262].forEach((f, i) => tone({ type: 'triangle', f, dur: i === 3 ? 0.7 : 0.25, vol: 0.14, at: i * 0.28 }));
        }
    };

    // ---------- 배경음악: 8마디 짧은 곡을 계속 반복 ----------
    const _ = null;
    const MELODY = [
        72, 76, 79, 76, 74, 72, 74, 76,   72, _, 69, 72, 76, _, 74, _,
        77, 76, 74, 72, 69, 72, 74, _,    74, _, 79, _, 77, 76, 74, 71,
        72, 76, 79, 84, 83, 79, 76, 79,   81, _, 79, 76, 72, _, 76, _,
        77, _, 81, 79, 77, 76, 74, 72,    74, 71, 67, 71, 72, _, _, _
    ];
    const ROOTS = [48, 45, 41, 43, 48, 45, 41, 43]; // C Am F G 반복
    const music = { wanted: false, paused: false, timer: null, step: 0, next: 0, tempo: 132 };

    function scheduleStep(i, t) {
        const at = t - ctx.currentTime;
        const n = MELODY[i % 64];
        const stepDur = 60 / music.tempo / 2;
        if (n !== null) tone({ type: 'square', f: freq(n), dur: stepDur * 0.9, vol: 0.09, at, bus: musicBus });
        if (i % 2 === 0) {
            const root = ROOTS[Math.floor((i % 64) / 8)];
            tone({ type: 'triangle', f: freq(i % 4 === 0 ? root : root + 7), dur: stepDur * 1.8, vol: 0.22, at, bus: musicBus });
        }
        if (i % 4 === 2) noise({ dur: 0.04, vol: 0.05, filter: 'highpass', f: 6000, at });
    }

    function startScheduler() {
        if (!ctx || music.timer) return;
        music.next = ctx.currentTime + 0.1;
        music.timer = setInterval(() => {
            if (!ctx || ctx.state !== 'running') return;
            if (music.paused || level() === 0) { music.next = ctx.currentTime + 0.1; return; }
            while (music.next < ctx.currentTime + 0.25) {
                scheduleStep(music.step++, music.next);
                music.next += 60 / music.tempo / 2;
            }
        }, 60);
    }

    // ComfyUI(ACE-Step)로 만든 곡 파일 music/main.mp3·boss.mp3. 받아지면 코드 음악 대신 반복 재생, 없으면 코드 음악
    const tracks = {};
    function loadTracks() {
        for (const name of ['main', 'boss']) {
            fetch('music/' + name + '.mp3').then(r => (r.ok ? r.arrayBuffer() : null))
                .then(b => b && ctx.decodeAudioData(b))
                .then(buf => { if (buf) { tracks[name] = buf; if (music.wanted) refreshMusic(); } })
                .catch(() => {});
        }
    }
    function stopTrack() {
        if (music.src) { try { music.src.stop(); } catch (e) {} music.src.disconnect(); music.src = null; music.srcName = null; }
    }
    function refreshMusic() {
        const name = music.tempo >= 150 ? 'boss' : 'main';
        if (!tracks[name]) { stopTrack(); startScheduler(); return; }
        if (music.timer) { clearInterval(music.timer); music.timer = null; }
        if (music.srcName === name) return;
        stopTrack();
        const src = ctx.createBufferSource();
        src.buffer = tracks[name]; src.loop = true;
        const g = ctx.createGain(); g.gain.value = 0.6; // 곡 파일은 코드 음악보다 커서 줄임
        src.connect(g).connect(musicBus);
        src.start();
        music.src = src; music.srcName = name;
    }

    api.playMusic = (tempo = 132) => {
        music.wanted = true;
        music.paused = false;
        if (music.tempo !== tempo) { music.tempo = tempo; music.step = 0; }
        if (ctx) {
            musicBus.gain.setTargetAtTime(0.5, ctx.currentTime, 0.1);
            refreshMusic();
        }
    };
    api.pauseMusic = (on) => {
        music.paused = on;
        if (ctx) musicBus.gain.setTargetAtTime(on ? 0 : 0.5, ctx.currentTime, 0.05);
    };
    api.stopMusic = () => {
        music.wanted = false;
        music.step = 0;
        if (music.timer) { clearInterval(music.timer); music.timer = null; }
        stopTrack();
        if (ctx) musicBus.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
    };

    return api;
})();
