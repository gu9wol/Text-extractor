/* ═══════════ ★ 사진 넣는 곳 — "" 안에 https 주소 ═══════════
   MOOD_BASE = 평소 · MOOD_MAX = 호감도 하트 5개일 때 (MAX 비우면 평소 그대로)
     둘 다 비우면 → 롤플레잉 중 AI가 ci로 고른 캐릭터 이미지가 장면마다 바뀌어 뜸 (그것도 없으면 기본 배경) */
const MOOD_BASE = "https://i.ifh.cc/6c67Z0.webp";
const MOOD_MAX = "https://i.ifh.cc/ohHlB1.webp";
/* ═══════════════════════════════════════════════════════ */

function RiderStatus({ c = '', cn = '', u = '', cc = '#d4505c', un = 0, uc = '', lo = '', dt = '', nl = '', np = '', pl = '', pp = '', sc = '', st = '', lt = '', pr = '', f1 = '', f2 = '', tn = 0, rl = '', an = '', ns = '', dd = '', db = '', gp = '', cp = '', rd = '', q = '', a = '', la = '', sg = '', ly = '', tr = '', th = '', ci = '', lv = 0 }: { c: string; cn: string; u: string; cc: string; un: number; uc: string; lo: string; dt: string; nl: string; np: string; pl: string; pp: string; sc: string; st: string; lt: string; pr: string; f1: string; f2: string; tn: number; rl: string; an: string; ns: string; dd: string; db: string; gp: string; cp: string; rd: string; q: string; a: string; la: string; sg: string; ly: string; tr: string; th: string; ci: string; lv: number }) {
    const { useState, useRef, useEffect } = React;
    const [tab, setTab] = useState("");
    const [speed, setSpeed] = useState(0);
    const [pressing, setPressing] = useState(false);
    const [lyr, setLyr] = useState(0);
    const [pg, setPg] = useState(0);
    const [tw, setTw] = useState(0);
    const [bgm, setBgm] = useState(false);
    const [mz, setMz] = useState(0);
    const timer = useRef(null);
    const skip = useRef(false);
    const sim = useRef({ v: 0, gas: false });

    useEffect(() => () => clearInterval(timer.current), []);
    /* MOOD 열면 가사 자막 재생 (0 → 1) */
    useEffect(() => {
        if (tab !== "mood") {
            setLyr(0);
            return;
        }
        let raf = 0;
        const t0 = Date.now();
        const step = () => {
            const p = Math.min(1, (Date.now() - t0) / 4600);
            setLyr(p);
            if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, [tab]);
    /* Pretendard 웹폰트 (불러오기 실패해도 시스템 글꼴로 표시) */
    useEffect(() => {
        try {
            if (typeof FontFace === "undefined" || !document.fonts) return;
            if ([...document.fonts].some((f) => f.family.replace(/["']/g, "") === "Pretendard")) return;
            const ff = new FontFace("Pretendard", "url(https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/woff2/PretendardVariable.woff2) format('woff2-variations')", { weight: "45 920" });
            ff.load().then((f) => document.fonts.add(f)).catch(() => { });
        } catch (e) { }
    }, []);

    const str = (v) => (v === undefined || v === null ? "" : String(v));
    const show = (v) => (str(v).trim() ? v : "—");
    const bare = (v) => str(v).trim().replace(/^#/, "");
    const num = (v) => (bare(v) ? `#${bare(v)}` : "#—");
    const toggle = (id) => setTab((prev) => (prev === id ? "" : id));

    /* ═══════════ ★ 은색 · 빨강 팔레트 (검정은 포인트만) (여기 값만 바꾸면 전체 톤이 바뀜) ═══════════ */
    const SV = {
        hi: "#ffffff",        /* 하이라이트 */
        light: "#eef0f3",     /* 밝은 은색 */
        mid: "#c9cdd3",       /* 중간 은색 */
        deep: "#9aa0a8",      /* 진한 은색 */
        dark: "#6b7179",      /* 그림자 은색 */
        ink: "#2b2f36",       /* 은색 위 글자 */
        sub: "#5b6170",       /* 은색 위 보조 글자 */
        edge: "#8d939c",      /* 테두리 */
        glow: "rgba(255,255,255,.9)",
        red: "#d4505c",       /* ★ 상징 빨강 (머리색에서 뽑은 코랄 크림슨) */
        redHi: "#ec7a82",     /* 빨강 하이라이트 */
        redDk: "#9a4048"      /* 빨강 그림자 */
    };
    const RED_GLASS = `linear-gradient(180deg,${"#f08a91"} 0%,${"#d4505c"} 55%,${"#9a4048"} 100%)`; /* 빨간 캔디 */
    const CHROME = `linear-gradient(180deg,${SV.hi} 0%,${SV.light} 22%,${SV.mid} 55%,${SV.deep} 100%)`; /* 크롬 버튼 */
    const BRUSHED = `repeating-linear-gradient(90deg,rgba(255,255,255,.18) 0 .06em,rgba(0,0,0,.025) .06em .14em),linear-gradient(180deg,#f2f4f6,#c3c8cf)`; /* 헤어라인 금속 */
    /* ★ 대표색 3개: 검정 · 빨강 · 은색 → 그라데이션으로 이어짐 */
    const BLK = "#0b0b0d";
    const TRI = `linear-gradient(90deg,#c9cdd3 0%,#eef0f3 22%,${SV.red} 70%,#6b3236 100%)`; /* 은색→빨강 띠 (끝만 살짝 어둡게) */
    const TXT_GRAD = `linear-gradient(100deg,#2b2f36 10%,${SV.red} 65%)`; /* 제목 글자: 먹색→빨강 */
    const BLACK_RED = `linear-gradient(90deg,#5b6170 0%,#9a4048 55%,${SV.red} 100%)`; /* 은회색→빨강 바 */
    const BLACK_GLASS = `linear-gradient(180deg,#3a3d44 0%,#16171a 50%,#050506 100%)`;
    const gradTxt = (g) => ({ backgroundImage: g, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", WebkitTextFillColor: "transparent" });
    const triLine = (side, w = ".1em") => ({ [side]: `${w} solid transparent`, borderImage: `${TRI} 1` });
    const CARD_BG = `${TRI} top / 100% .3em no-repeat, linear-gradient(160deg,#ffffff 0%,#eef0f3 55%,#d5d9de 100%)`; /* 카드: 위 띠 + 은빛 종이 */

    /* ═══ 범용 상태창 · 이름 c · 번호 cn · 카드·속마음 색 cc (비우면 은색) ═══ */
    const NAME = str(c).trim().toUpperCase() || "—";
    /* 색 보정: hex만 인정, 너무 밝으면 어둡게 */
    const fixColor = (v, fb) => {
        const m = str(v).trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
        if (!m) return fb;
        let h = m[1];
        if (h.length === 3) h = h.split("").map((x) => x + x).join("");
        let rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
        const L = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
        if (L > 0.6) rgb = rgb.map((x) => Math.round(x * (0.6 / L)));
        return "#" + rgb.map((x) => x.toString(16).padStart(2, "0")).join("");
    };
    const NO = bare(cn);
    /* 색 이름 → 색 (cc·uc 공통). 위에 있는 이름이 먼저 잡힘 */
    const NAMED = [[/은색|은빛|실버|silver|크롬|chrome|플래티넘|platinum/i, "#7a818c"], [/와인|버건디|wine|burgundy/i, "#7a1f2b"], [/코랄|coral/i, "#d0604f"], [/머스타드|겨자|mustard/i, "#b8862b"], [/올리브|카키|olive|khaki/i, "#5d6b2f"], [/청록|틸|teal/i, "#1f6f78"], [/민트|mint/i, "#2fa88e"], [/하늘|스카이|sky/i, "#3f8fc9"], [/라벤더|lavender/i, "#8a7cc4"], [/차콜|charcoal/i, "#33363d"], [/갈색|브라운|brown/i, "#7a5233"], [/주황|오렌지|orange/i, "#d9692b"], [/노랑|노란|옐로|yellow/i, "#c9a227"], [/남색|네이비|navy/i, "#1d2d50"], [/검정|검은|블랙|black/i, "#17181b"], [/빨강|빨간|레드|red/i, "#d4505c"], [/파랑|파란|블루|blue/i, "#2f5fa8"], [/초록|녹색|그린|green/i, "#1f4a35"], [/보라|퍼플|purple/i, "#5b3a8c"], [/분홍|핑크|pink/i, "#d64f7d"], [/회색|그레이|gr[ae]y/i, "#5b6270"]];
    const named = (v) => { const hit = NAMED.find(([re]) => re.test(str(v))); return hit ? hit[1] : ""; };
    const hexIn = (v) => (str(v).match(/#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-f])/i) || [""])[0];
    const pick = (v) => fixColor(v, "") || fixColor(hexIn(v), "") || fixColor(named(v), "");
    /* 유저 색: AI가 uc에 유저와 어울리는 색(hex·색 이름)을 정함 */
    const UC = pick(uc) || "#b83a52";
    /* INFO·PLAN·RACE 색: AI가 cc에 어울리는 색(hex·색 이름)을 정함. 비우면 상징색 빨강 */
    const NC = pick(cc);
    const PC = NC || "#d4505c"; /* 패독 패스 */
    const PLC = PC; /* 레이스 플랜 */
    const CC = PC; /* 속마음(MOOD)·레이스 강조색도 cc를 따라감 */
    const VN_FONT = "'M PLUS Rounded 1c','NanumSquareRound','Pretendard',sans-serif"; /* 미연시체: 일본어=둥근 M+ / 한국어=나눔스퀘어라운드 */
    /* 호감도: lv 0~5 (0.5 단위). 5보다 크면 100점 만점으로 보고 환산 */
    const LV = (() => { let v = parseFloat(str(lv)); if (isNaN(v)) v = 0; if (v > 5) v = v / 20; return Math.max(0, Math.min(5, Math.round(v * 2) / 2)); })();
    const CODE_IMG = LV >= 5 && str(MOOD_MAX).trim() ? MOOD_MAX : MOOD_BASE;
    const MOOD_IMG = str(CODE_IMG).trim() || str(ci).trim(); /* 직접 넣은 사진이 먼저, 없으면 ci */
    const IMG_OK = /^https:\/\//i.test(str(MOOD_IMG).trim());
    const HEART_D = "M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.2 5.2 3.1 1.6-1.9 3.1-3.1 5.2-3.1 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z";

    /* 속마음 페이지: 줄바꿈마다 한 장, 대사창 탭하면 다음 장 */
    /* 번역만 있는 줄 "(한국어)"은 앞 줄에 붙임 */
    const PAGES = (() => {
        const p = [];
        str(th).replace(/\\n/g, "\n").split(/\n+/).map((x) => x.trim()).filter(Boolean).forEach((x) => {
            if (p.length && /^[(（]/.test(x) && /[)）]$/.test(x) && /[가-힣]/.test(x)) p[p.length - 1] += " " + x; else p.push(x);
        });
        return p.length ? p : ["—"];
    })();
    /* "日本語(한국어)" → [원문, 번역] — 괄호 안에 한글이 있을 때만 번역으로 봄 */
    const splitTr = (t) => {
        const x = str(t).trim();
        if (!/[)）]$/.test(x)) return [x, ""];
        for (let i = x.length - 1, d = 0; i >= 0; i--) {
            const ch = x[i];
            if (ch === ")" || ch === "）") d++;
            else if ((ch === "(" || ch === "（") && --d === 0) { const a = x.slice(0, i).trim(), b = x.slice(i + 1, -1).trim(); return a && /[가-힣]/.test(b) ? [a, b] : [x, ""]; }
        }
        return [x, ""];
    };
    /* 번역이 있으면 원문을 「」로 감쌈 (이미 「」『』면 그대로) */
    const pageText = (t) => { const [o, k] = splitTr(t); return [k && /[\u3040-\u30ff\u4e00-\u9faf]/.test(o) && !/^[「『]/.test(o) ? `「${o}」` : o, k]; };
    const PG = Math.min(pg, PAGES.length - 1);
    const PGLEN = Array.from(pageText(PAGES[PG])[0]).length;
    useEffect(() => { if (tab !== "mood") { setPg(0); setTw(0); setBgm(false); } }, [tab]);
    /* BGM 창 열면 가사 자막 재생 (0 → 1) */
    useEffect(() => {
        if (!bgm || tab !== "mood") { setMz(0); return; }
        let raf = 0;
        const t0 = Date.now();
        const step = () => { const p = Math.min(1, (Date.now() - t0) / 4600); setMz(p); if (p < 1) raf = requestAnimationFrame(step); };
        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, [bgm, tab]);
    useEffect(() => {
        if (tab !== "mood") return;
        skip.current = false;
        let raf = 0;
        const t0 = Date.now() + (PG === 0 ? 700 : 120);
        const step = () => {
            const n = skip.current ? PGLEN : Math.max(0, Math.min(PGLEN, Math.floor(((Date.now() - t0) / 1000) * 30)));
            setTw(n);
            if (n < PGLEN) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, [tab, PG, PAGES[PG]]);
    const vnNext = () => {
        if (tw < PGLEN) { skip.current = true; setTw(PGLEN); return; }
        if (PAGES.length < 2) return;
        setTw(0);
        setPg((p) => (Math.min(p, PAGES.length - 1) + 1) % PAGES.length);
    };

    /* ───────── 길게 누를수록 가속 ───────── */
    const loop = () => {
        if (timer.current) return;
        timer.current = setInterval(() => {
            const s = sim.current;
            if (s.gas) {
                s.v = Math.min(352, s.v + Math.max(0.7, (360 - s.v) * 0.032));
                if (s.v > 348) s.v = 348 + Math.random() * 4;
            } else {
                s.v -= Math.max(1.4, s.v * 0.045);
                if (s.v <= 0) {
                    s.v = 0;
                    clearInterval(timer.current);
                    timer.current = null;
                }
            }
            setSpeed(s.v);
        }, 40);
    };
    const gasOn = (e) => {
        if (e && e.currentTarget && e.currentTarget.setPointerCapture && e.pointerId !== undefined) {
            try {
                e.currentTarget.setPointerCapture(e.pointerId);
            } catch (err) { }
        }
        sim.current.gas = true;
        setPressing(true);
        loop();
    };
    const gasOff = () => {
        sim.current.gas = false;
        setPressing(false);
    };

    const GEARS = [0, 55, 105, 155, 205, 255, 360];
    let rpm = 0.05;
    if (speed >= 1) {
        let g = 1;
        while (g < 6 && speed >= GEARS[g]) g += 1;
        rpm = Math.min(1, 0.22 + (0.78 * (speed - GEARS[g - 1])) / (GEARS[g] - GEARS[g - 1]));
    }

    const FONT = "'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif";
    const MONO = "ui-monospace,'SF Mono',Menlo,Consolas,monospace";
    const WRAP = { wordBreak: "keep-all", overflowWrap: "anywhere" };
    const NAVY = "#4b5260"; /* Q 글자색 (은색 테마) */
    const HEART = "#d9545e";
    const PINK = "#d9577a";
    const PINK_BG = "#fdf3f5";

    const tag = (text, color, extra = {}) => (
        <div style={{ fontSize: ".56em", fontWeight: 900, letterSpacing: ".18em", color, ...extra }}>{text}</div>
    );

    /* ───────── 버튼 (크롬 은색) ───────── */
    const LABELS = { info: "INFO", plan: "PLAN", love: "♥", race: "RACE", qa: "Q&A", mood: "MOOD" };
    const btn = (id) => {
        const active = tab === id;
        const dot = (side) => (
            <span
                style={{
                    position: "absolute",
                    top: ".34em",
                    [side]: ".42em",
                    width: ".36em",
                    height: ".36em",
                    borderRadius: "50%",
                    background: active ? "radial-gradient(circle at 35% 35%,#ffffff,#e6e9ed 50%,#9aa0a8)" : "radial-gradient(circle at 35% 35%,#b8bdc4,#7d838c)",
                    boxShadow: active ? "0 0 .4em rgba(255,255,255,.95),0 0 .8em rgba(255,255,255,.5)" : "inset 0 .04em .08em rgba(0,0,0,.35)"
                }}
            />
        );
        return (
            <button
                key={id}
                type="button"
                onClick={() => toggle(id)}
                style={{
                    width: "100%",
                    appearance: "none",
                    cursor: "pointer",
                    background: active ? RED_GLASS : CHROME,
                    border: active ? ".08em solid #e6e9ed" : `.08em solid ${SV.edge}`,
                    borderBottomColor: active ? "#9a4048" : "#6d737c",
                    borderRadius: ".78em",
                    padding: ".78em .22em",
                    textAlign: "center",
                    WebkitTapHighlightColor: "transparent",
                    boxShadow: active
                        ? "inset 0 .08em 0 rgba(255,255,255,.5),inset 0 -.25em .55em rgba(0,0,0,.35),0 .22em 0 #9a4048,0 0 1em rgba(212,80,92,.45)"
                        : "inset 0 .08em 0 rgba(255,255,255,.95),inset 0 -.25em .55em rgba(80,88,100,.3),0 .22em 0 #6d737c,0 .45em .8em rgba(0,0,0,.22)",
                    transform: active ? "translateY(.1em)" : "none",
                    transition: "all .18s ease",
                    position: "relative",
                    font: "inherit",
                    color: "inherit"
                }}
            >
                {dot("left")}
                {dot("right")}
                <div
                    style={{
                        fontSize: id === "love" ? ".95em" : ".88em",
                        fontWeight: 900,
                        color: active ? "#ffffff" : "#3a3f47",
                        letterSpacing: ".05em",
                        textShadow: active ? "0 .06em .1em rgba(0,0,0,.45), 0 0 .6em rgba(255,255,255,.45)" : "0 .06em 0 rgba(255,255,255,.85)"
                    }}
                >
                    {LABELS[id]}
                </div>
            </button>
        );
    };

    /* ═════════════ INFO ═════════════ */
    /* 티켓: 두 라이더 색을 옅게 섞은 배경 · 글자색은 자동으로 진하게 */
    const hx3 = (c) => { const h = str(c).replace("#", ""); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) || 0); };
    const mixC = (c, t, k) => { const a = hx3(c), b = hx3(t); return "#" + a.map((x, i) => Math.round(x + (b[i] - x) * k).toString(16).padStart(2, "0")).join(""); };
    const lumC = (c) => { const [r, g, b] = hx3(c).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const inkC = (c) => { let k = 0, x = c; while (lumC(x) > 0.1 && k < 0.85) { k += 0.06; x = mixC(c, "#000000", k); } return x; };
    /* INFO·PLAN 공통 모양: 은빛 카드 · Russo One 제목 · 흐린 하트 */
    const RUSSO = `'Russo One',${FONT}`;
    const RUSSO_CSS = "@import url('https://fonts.googleapis.com/css2?family=Russo+One&display=swap');";
    const CARD = { position: "relative", background: CARD_BG, color: "#1b1b22", borderRadius: ".9em", overflow: "hidden", boxShadow: "inset 0 .08em 0 #fff,0 0 0 .08em #c4c9d0,0 1em 2em rgba(0,0,0,.28)", fontFamily: FONT };
    const capLbl = (t) => <span style={{ display: "block", flexShrink: 0, fontSize: ".52em", fontWeight: 900, letterSpacing: ".2em", color: "#8a8a96", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t}</span>;
    const blurHeart = (col, pos, w, rot, key) => <svg key={key} viewBox="0 0 24 24" style={{ position: "absolute", ...pos, width: w, height: w, transform: `rotate(${rot}deg)`, opacity: 0.32, filter: "blur(.6em)", pointerEvents: "none" }}><path d={HEART_D} fill={col} /></svg>;
    const cardTitle = (t, right) => (
        <div style={{ position: "relative", margin: ".85em .95em 0", display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: ".6em", paddingBottom: ".45em", borderBottom: ".1em solid #1b1b22" }}>
            <span style={{ fontFamily: RUSSO, fontSize: "1.05em", letterSpacing: ".02em" }}>{t}</span>
            {right}
        </div>
    );
    const InfoCard = () => {
        const R = [[NAME, NO, PC, nl, np], [show(u), un, UC, pl, pp]];
        const STUB = "4.3em";
        const hole = (y) => `radial-gradient(circle at calc(100% - ${STUB}) ${y}, transparent .55em, #000 .57em)`;
        const HOLES = `${hole("0")},${hole("100%")}`;
        const lbl = (t, col, ex = {}) => <span style={{ fontSize: ".5em", fontWeight: 900, letterSpacing: ".2em", color: col, ...ex }}>{t}</span>;
        const GLASS = { position: "relative", background: "rgba(255,255,255,.66)", borderRadius: ".6em" };
        return (
            <div style={{ filter: "drop-shadow(0 .7em 1.1em rgba(0,0,0,.28))", fontFamily: FONT }}>
                <style>{"@import url('https://fonts.googleapis.com/css2?family=Russo+One&display=swap');"}</style>
                <div style={{ position: "relative", display: "flex", borderRadius: ".9em", overflow: "hidden", color: "#1b1b22", background: CARD_BG, WebkitMaskImage: HOLES, maskImage: HOLES, WebkitMaskSize: "100% 51%", maskSize: "100% 51%", WebkitMaskPosition: "top,bottom", maskPosition: "top,bottom", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" }}>


                    {/* 뒷배경: 흐린 하트 두 개 (캐릭터 색 · 유저 색) */}
                    {[[PC, "-.6em", ".9em", "10.5em", -14], [UC, "calc(100% - 15.2em)", "calc(100% - 10.2em)", "11em", 12]].map(([col, x, y, w, rot], j) => (
                        <svg key={j} viewBox="0 0 24 24" style={{ position: "absolute", left: x, top: y, width: w, height: w, transform: `rotate(${rot}deg)`, opacity: .32, filter: "blur(.6em)", pointerEvents: "none" }}><path d={HEART_D} fill={col} /></svg>
                    ))}
                    {/* 본문 */}
                    <div style={{ position: "relative", flex: 1, minWidth: 0, padding: ".85em .75em .75em .85em" }}>
                        <div style={{ fontFamily: `'Russo One',${FONT}`, fontSize: ".95em", fontWeight: 400, letterSpacing: ".02em" }}><span style={{ ...gradTxt(TXT_GRAD), paddingRight: ".1em" }}>PADDOCK PASS</span></div>
                        <div style={{ marginTop: ".55em", paddingTop: ".5em", ...triLine("borderTop"), display: "grid", gridTemplateColumns: "minmax(0,1.5fr) minmax(0,1fr)", columnGap: ".7em" }}>
                            {[["LOCATION", lo], ["DATE", dt]].map(([k, v]) => (
                                <div key={k} style={{ minWidth: 0 }}>
                                    {lbl(k, "#8a8a96")}
                                    <div style={{ fontSize: ".78em", fontWeight: 700, lineHeight: 1.4, marginTop: ".15em", ...WRAP }}>{show(v)}</div>
                                </div>
                            ))}
                        </div>
                        {R.map(([name, no, color, look, pose], i) => (
                            <div key={i} style={{ marginTop: ".55em", paddingTop: ".5em", borderTop: ".1em dashed rgba(27,27,34,.22)" }}>
                                <div style={{ display: "flex", alignItems: "baseline", gap: ".45em", marginBottom: ".2em", fontSize: ".86em", fontWeight: 900, color: inkC(color) }}>
                                    <span style={{ flexShrink: 0, letterSpacing: ".02em" }}>No.{bare(no) && bare(no) !== "0" ? bare(no) : "—"}</span>
                                    <span style={{ letterSpacing: ".03em", wordBreak: "break-all" }}>{name}</span>
                                </div>
                                {[["LOOK", look], ["POSE", pose]].map(([k, v]) => (
                                    <div key={k} style={{ display: "grid", gridTemplateColumns: "2.8em minmax(0,1fr)", fontSize: ".72em", lineHeight: 1.5 }}>
                                        <b style={{ fontSize: ".8em", fontWeight: 900, letterSpacing: ".1em", color: "#9a9aa6", paddingTop: ".15em" }}>{k}</b>
                                        <span style={{ color: "#3d3d47", ...WRAP }}>{show(v)}</span>
                                    </div>
                                ))}
                            </div>
                        ))}
                        <div style={{ marginTop: ".6em" }}>{lbl("MOTIVO ONE · AUTHORIZED", "#8a8a96", { letterSpacing: ".14em" })}</div>
                    </div>

                    {/* 절취선 너머: 번호 (은박 스텁) */}
                    <div style={{ position: "relative", width: STUB, flexShrink: 0, boxSizing: "border-box", borderLeft: ".12em dashed rgba(27,27,34,.2)", background: "linear-gradient(180deg,rgba(255,255,255,.55),rgba(190,196,204,.45))", display: "flex", flexDirection: "column", alignItems: "center", padding: ".95em 0 .8em" }}>
                        {lbl("NO.", "#4a4a56", { fontSize: ".62em", letterSpacing: ".16em", marginRight: "-.16em" })}
                        {R.map(([, no, color], i) => (
                            <div key={i} style={{ marginTop: i ? ".45em" : ".35em", textAlign: "center", maxWidth: "100%" }}>
                                <div style={{ fontSize: bare(no).length > 2 ? "1.1em" : "1.5em", fontWeight: 900, fontStyle: "italic", lineHeight: 1, letterSpacing: "-.04em", color: inkC(color), wordBreak: "break-all" }}>{bare(no) && bare(no) !== "0" ? bare(no) : "—"}</div>
                                <div style={{ width: "1.4em", height: ".16em", borderRadius: "99em", background: color, margin: ".28em auto 0" }} />
                            </div>
                        ))}
                        <div style={{ flex: 1, minHeight: ".8em" }} />
                        <div
                            style={{
                                width: "1.3em",
                                height: "4.2em",
                                opacity: 0.8,
                                background:
                                    "repeating-linear-gradient(180deg,#1b1b22 0 .1em,transparent .1em .2em,#1b1b22 .2em .4em,transparent .4em .5em,#1b1b22 .5em .56em,transparent .56em .76em,#1b1b22 .76em .82em,transparent .82em .95em)"
                            }}
                        />
                    </div>
                </div>
            </div>
        );
    };

    /* ═════════════ PLAN ═════════════ */
    const PlanCard = () => {
        const INK = "#1b1b22";
        const TIME = /^[\[(]?((?:오전|오후|AM|PM|am|pm)?\s*\d{1,2}(?::\d{2}|시(?:\s*\d{1,2}분)?)(?:\s*[-–~]\s*\d{1,2}(?::\d{2}|시(?:\s*\d{1,2}분)?))?)[\])]?\s*[-–~:]?\s*(.*)$/;
        const parse = (value, kind) => {
            const raw = str(value).replace(/\\n/g, "\n").trim();
            let items = raw.split(/\n|\s+\/\s+|\s*\|\s*/).map((x) => x.trim()).filter(Boolean);
            if (items.length < 2) items = raw.split(/\s+(?=(?:\d{1,2}[.)](?!\d)|[①-⑨]|\d{1,2}:\d{2}))/).map((x) => x.trim()).filter(Boolean);
            items = items.map((x) => x.replace(/^(?:[-•·*▪︎]|\d{1,2}[.)](?!\d)|[①-⑨])\s*/, "").trim()).filter(Boolean);
            const merged = [];
            items.forEach((it) => {
                const prev = merged[merged.length - 1];
                const pm = prev ? prev.match(TIME) : null;
                if (pm && !pm[2].trim() && !TIME.test(it)) merged[merged.length - 1] = `${prev} ${it}`;
                else merged.push(it);
            });
            return kind === "sc" ? merged.slice(0, 2) : merged;
        };
        const lbl = (t, col) => <div style={{ fontSize: ".52em", fontWeight: 900, letterSpacing: ".2em", color: col, marginBottom: ".55em" }}>{t}</div>;
        const C1 = PLC, CI = inkC(PLC);
        const NUM = C1, LBL = mixC(CI, "#ffffff", 0.3), SEP = mixC(C1, "#ffffff", 0.65), ROWSEP = mixC(C1, "#ffffff", 0.88), TIMEC = CI;
        const P_BG = "rgba(255,255,255,.7)", P_TXT = CI, P_LBL = CI, P_HEART = C1;
        return (
            <div style={{ position: "relative", background: CARD_BG, color: INK, borderRadius: ".9em", overflow: "hidden", boxShadow: "inset 0 .08em 0 #fff,0 0 0 .08em #c4c9d0,0 1em 2em rgba(0,0,0,.28)", fontFamily: FONT }}>
                <style>{"@import url('https://fonts.googleapis.com/css2?family=Russo+One&display=swap');"}</style>
                {/* 뒷배경: 흐린 하트 (cc 색) */}
                <svg viewBox="0 0 24 24" style={{ position: "absolute", right: "-1.6em", bottom: "-2.2em", width: "11.5em", height: "11.5em", transform: "rotate(12deg)", opacity: 0.32, filter: "blur(.6em)", pointerEvents: "none" }}><path d={HEART_D} fill={PLC} /></svg>
                <div style={{ position: "relative", margin: ".85em .95em 0", fontFamily: `'Russo One',${FONT}`, fontSize: "1.05em", letterSpacing: ".02em", paddingBottom: ".45em", ...triLine("borderBottom") }}><span style={{ ...gradTxt(TXT_GRAD), paddingRight: ".1em" }}>RACE PLAN</span></div>
                <div style={{ position: "relative", padding: "0 .95em .8em" }}>
                    {(() => {
                        const head = (idx, label, isP) => (
                            <div style={{ display: "flex", alignItems: "baseline", gap: ".5em", marginBottom: ".5em" }}>
                                <span style={{ fontFamily: `'Russo One',${FONT}`, fontSize: ".95em", lineHeight: 1, color: isP ? P_HEART : NUM }}>{idx}</span>
                                <span style={{ fontSize: ".52em", fontWeight: 900, letterSpacing: ".2em", color: isP ? P_LBL : LBL }}>{label}</span>
                            </div>
                        );
                        const body = (value, kind) => {
                            const isP = kind === "pr";
                            const items = parse(value, kind);
                            const one = kind !== "sc" || (items.length < 2 && !(items[0] && TIME.test(items[0]) && items[0].match(TIME)[2].trim()));
                            const txt = { fontSize: ".86em", fontWeight: isP ? 700 : 600, lineHeight: 1.55, color: isP ? P_TXT : "#2a2a33", ...WRAP };
                            return (
                                <div style={isP ? { background: P_BG, borderRadius: ".5em", padding: ".45em .65em" } : {}}>
                                    {one ? (
                                        <div style={txt}>{show(value)}</div>
                                    ) : (
                                        items.map((it, j) => {
                                            const tm = it.match(TIME);
                                            return (
                                                <div key={j} style={{ display: "flex", alignItems: "baseline", gap: ".55em", padding: ".22em 0", borderTop: j ? `.08em solid ${ROWSEP}` : "none" }}>
                                                    {tm && <span style={{ flexShrink: 0, fontFamily: MONO, fontSize: ".74em", fontWeight: 800, color: TIMEC, whiteSpace: "nowrap" }}>{tm[1].replace(/\s+/g, " ")}</span>}
                                                    <span style={{ flex: 1, minWidth: 0, ...txt }}>{tm ? tm[2] || "—" : it}</span>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            );
                        };
                        const DASH = `.1em dashed ${SEP}`;
                        return (
                            <>
                                {/* 01 일정 */}
                                <div style={{ padding: ".7em 0 .6em" }}>
                                    {head("01", "SCHEDULE")}
                                    {body(sc, "sc")}
                                </div>
                                {/* 02 · 03 단기·장기 목표 (일렬) */}
                                {[["02", "SHORT TERM", st, "st"], ["03", "LONG TERM", lt, "lt"]].map(([idx, label, value, kind]) => (
                                    <div key={kind} style={{ padding: ".7em 0 .6em", borderTop: DASH }}>
                                        {head(idx, label)}
                                        {body(value, kind)}
                                    </div>
                                ))}
                                {/* ♥ 약속 */}
                                <div style={{ padding: ".7em 0 0", borderTop: DASH }}>
                                    {head("♥", "PROMISE", true)}
                                    {body(pr, "pr")}
                                </div>
                            </>
                        );
                    })()}
                </div>
            </div>
        );
    };

    /* ═════════════ ♥ ═════════════ */
    const LoveCard = () => {
        let lines = str(dd).replace(/\\n/g, "\n").replace(/<br\s*\/?>/gi, "\n").replace(/\t/g, "  ").split("\n").map((l) => l.replace(/\s+$/, ""));
        while (lines.length && !lines[0].trim()) lines.shift();
        while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
        lines = lines.slice(0, 12);
        /* 공통 들여쓰기 제거 → 낙서가 왼쪽 빈칸 없이 꽉 차게 */
        const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length), 99);
        if (indent > 0 && indent < 99) lines = lines.map((l) => l.slice(indent));
        const hasDoodle = lines.some((l) => l.trim());
        /* 글자 폭: 한글·전각·이모지는 넓게 */
        const cw = (ch) => { const k = ch.codePointAt(0); return k >= 0x1100 && (k <= 0x115f || (k >= 0x2e80 && k <= 0xa4cf) || (k >= 0xac00 && k <= 0xd7a3) || (k >= 0xf900 && k <= 0xfaff) || (k >= 0xfe30 && k <= 0xfe4f) || (k >= 0xff00 && k <= 0xff60) || (k >= 0xffe0 && k <= 0xffe6) || k >= 0x1f300) ? 10 : 6; };
        const lineW = (l) => Array.from(l).reduce((t, ch) => t + cw(ch), 0);
        /* 최소 크기 고정: 짧은 낙서가 과하게 커지지 않게 (가로 약 16칸·세로 6줄 기준) */
        const cW = Math.max(6, ...lines.map(lineW)), cH = lines.length * 12 + 3;
        const dW = Math.max(100, cW + 2), dH = Math.max(76, cH);
        const vb = `${(-(dW - cW) / 2).toFixed(1)} ${(-(dH - cH) / 2).toFixed(1)} ${dW} ${dH}`;
        const SEP = mixC(PC, "#ffffff", 0.65);
        const HC = lumC(PC) < 0.02 ? "#d4505c" : PC; /* 표정 사이 하트 (검정 팀이면 빨강) */
        const faceSt = { fontSize: "calc(1.6em + 1px)", fontWeight: 700, color: "#1b1b22", wordBreak: "break-all", lineHeight: 1.2 };
        return (
            <div style={CARD}>
                <style>{RUSSO_CSS}</style>
                {/* 뒷배경: 흐린 하트 (오른쪽 아래 하나) */}
                {blurHeart(UC, { right: "-1.8em", bottom: "-2.2em" }, "10.5em", 12, "b")}
                {/* 위: 19 · TURN (오른쪽) */}
                <div style={{ position: "relative", margin: ".85em .95em 0", display: "flex", justifyContent: "flex-end" }}>
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: ".65em", minWidth: 0 }}>
                        <span style={{ display: "flex", alignItems: "center", gap: ".35em", minWidth: 0 }}>
                            <span style={{ width: "1.35em", height: "1.35em", borderRadius: "50%", border: ".12em solid #d9545e", boxSizing: "border-box", color: "#d9545e", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                <span style={{ fontSize: ".62em", fontWeight: 900, letterSpacing: "-.04em" }}>19</span>
                            </span>
                            <span style={{ fontSize: ".66em", fontWeight: 800, color: "#b04652", lineHeight: 1.25, ...WRAP }}>{show(ns)}</span>
                        </span>
                        <span style={{ display: "inline-flex", alignItems: "baseline", gap: ".35em", flexShrink: 0 }}>
                            {capLbl("TURN")}
                            <span style={{ fontFamily: RUSSO, fontSize: ".95em", lineHeight: 1, color: inkC(PC) }}>{bare(tn) || "—"}</span>
                        </span>
                    </span>
                </div>
                <div style={{ position: "relative", padding: "0 .95em .85em" }}>
                    {/* 표정 */}
                    <div style={{ padding: ".85em 0 .8em", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: ".25em .6em" }}>
                        <span style={faceSt}>{show(f1)}</span>
                        <svg viewBox="0 0 24 24" style={{ width: "1.45em", height: "1.45em", flexShrink: 0 }}>
                            <g transform="translate(12 12)">
                                <g>
                                    <animateTransform attributeName="transform" type="scale" values="1;1.18;1;1.1;1" dur="1.1s" repeatCount="indefinite" />
                                    <path transform="translate(-12 -12)" d={HEART_D} fill={HC} />
                                </g>
                            </g>
                        </svg>
                        <span style={faceSt}>{show(f2)}</span>
                    </div>
                    {/* 낙서 + 관계 · 기념일 */}
                    <div style={{ paddingTop: ".85em", display: "grid", gridTemplateColumns: "minmax(0,.8fr) minmax(0,1fr)", gap: ".85em", alignItems: "center" }}>
                        <div style={{ position: "relative", width: "100%", aspectRatio: "1/1", background: "#ffffff", backgroundImage: "linear-gradient(rgba(27,27,34,.06) .06em, transparent .06em),linear-gradient(90deg,rgba(27,27,34,.06) .06em, transparent .06em)", backgroundSize: ".7em .7em", border: `.08em solid ${mixC(PC, "#ffffff", 0.75)}`, borderRadius: ".3em", transform: "rotate(-2deg)", boxShadow: "0 .3em .6em rgba(0,0,0,.12)", padding: ".25em", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
                            <span style={{ position: "absolute", top: "-.4em", left: "50%", transform: "translateX(-50%) rotate(3deg)", width: "2.6em", height: ".8em", background: "linear-gradient(180deg,#f4f6f8,#b9bec6)", opacity: 0.75 }} />
                            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 0 }}>
                                {hasDoodle ? (
                                    <svg viewBox={vb} preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "100%", display: "block", overflow: "visible" }}>
                                        {lines.map((line, i) => (
                                            <text key={i} x="0" y={11 + i * 12} xmlSpace="preserve" fill="#1b1b22" fontSize="10" fontFamily={MONO} fontWeight="600" style={{ whiteSpace: "pre" }}>
                                                {line || " "}
                                            </text>
                                        ))}
                                    </svg>
                                ) : (
                                    <span style={{ fontSize: ".9em", color: "#9a9aa6", fontWeight: 700 }}>—</span>
                                )}
                            </div>
                            {str(db).trim() && <div style={{ textAlign: "right", fontSize: ".48em", fontWeight: 800, fontStyle: "italic", color: inkC(PC), letterSpacing: ".04em" }}>by {db}</div>}
                        </div>
                        <div style={{ minWidth: 0 }}>
                            {[["RELATION", rl], ["ANNIV", an]].map(([k, v], i) => (
                                <div key={k} style={{ padding: i ? ".6em 0 0" : "0 0 .6em", borderTop: i ? `.1em dashed ${SEP}` : "none" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: ".32em" }}><svg viewBox="0 0 24 24" style={{ width: ".66em", height: ".66em", flexShrink: 0 }}><path d={HEART_D} fill={HC} /></svg>{capLbl(k)}</div>
                                    <div style={{ marginTop: ".25em", fontSize: ".88em", fontWeight: 800, lineHeight: 1.45, color: "#1b1b22", ...WRAP }}>{show(v)}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    /* ═════════════ RACE ═════════════ */
    const RaceCard = () => {
        const TRACK = "M10 34 C4 34 4 25 9 23 L22 16 C27 13 24 6 31 6 L48 6 C57 6 59 15 52 19 L42 25 C38 27 40 33 46 33 L52 33 C57 33 57 39 52 39 L14 39 C9 39 10 34 10 34 Z";
        const INK = "#0d0d0f";
        const RADIO = SV.dark; /* 팀 라디오 테두리 (진한 은색) */
        const lum = (() => { const h = CC.replace("#", ""); const r = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return 0.299 * r[0] + 0.587 * r[1] + 0.114 * r[2] })();
        const ACC = lum < 0.22 ? "#fff" : CC; /* 어두운 헤더 위 강조색 (블랙 팀이면 흰색) */
        const norm = (s) => str(s).replace(/\s+/g, "").toLowerCase();
        const uN = norm(u);
        const isUser = (name) => {
            const n = norm(name);
            return !!n && !!uN && (n === uN || n.includes(uN) || uN.includes(n));
        };
        const msgs = str(rd)
            .replace(/\\n/g, "\n")
            .split("\n")
            .map((l) => l.trim())
            .filter(Boolean)
            .map((l) => {
                const m = l.match(/^\[?([^\]:：]{1,24})\]?\s*[:：]\s*(.+)$/);
                return m ? { who: m[1].trim(), text: m[2] } : { who: "", text: l };
            });
        const parts = str(cp).split(/\s*[\/|·]\s*|\n/).map((x) => x.trim()).filter(Boolean).slice(0, 4).map((p, i) => {
            const m = p.match(/^([^:：]{1,12})[:：]\s*(.+)$/);
            const val = m ? m[2].trim() : p;
            const sub = val.match(/^(.*?)\s*\((.+)\)\s*$/);
            const label = m ? m[1].trim() : ["THIS GP", "TOTAL", "RANK", "GAP"][i];
            return { label, val: sub ? sub[1] : val, sub: sub ? sub[2] : "", rank: /순위|rank|pos|standing/i.test(label) };
        });
        const rankP = parts.find((p) => p.rank);
        const rankNum = rankP ? (str(rankP.val).match(/\d+/) || [""])[0] : "";
        const rest = parts.filter((p) => p !== rankP);
        const lbl = (t, c = "#52525b") => <div style={{ fontSize: ".52em", fontWeight: 900, letterSpacing: ".16em", color: c, textTransform: "uppercase", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t}</div>;
        return (
            <div style={{ background: CARD_BG, color: INK, borderRadius: "1em", overflow: "hidden", boxShadow: "inset 0 .08em 0 #fff,0 1em 2em rgba(0,0,0,.26)", fontFamily: FONT, border: ".08em solid #c4c9d0" }}>
                {/* ── GP + 순위 + 포인트 칸 ── */}
                <div style={{ padding: "1em 1em .9em" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: ".8em" }}>
                        <div style={{ flex: 1, minWidth: 0, fontSize: "1.2em", fontWeight: 900, fontStyle: "italic", lineHeight: 1.12, textTransform: "uppercase", color: INK, ...WRAP }}>{show(gp)}</div>
                        {rankP && <div style={{ flexShrink: 0, fontSize: "2.1em", fontWeight: 900, fontStyle: "italic", lineHeight: 1, letterSpacing: "-.03em", paddingRight: ".12em", ...gradTxt(`linear-gradient(180deg,${mixC(CC, "#ffffff", 0.3)} 0%,${CC} 50%,${mixC(CC, "#000000", 0.55)} 100%)`) }}>{rankNum ? `P${rankNum}` : rankP.val}</div>}
                    </div>
                    {parts.length >= 2 ? (
                        <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.max(1, rest.length)},minmax(0,1fr))`, marginTop: ".8em", ...triLine("borderTop") }}>
                            {rest.map((p, i) => (
                                <div key={i} style={{ padding: ".6em .3em .65em", textAlign: "center", borderLeft: i ? ".08em solid #d7dbe0" : "none", minWidth: 0 }}>
                                    {lbl(p.label)}
                                    <div style={{ marginTop: ".3em", fontSize: p === rankP ? "1.25em" : "1em", fontWeight: 900, fontStyle: "italic", color: p === rankP ? CC : INK, lineHeight: 1.2, ...WRAP }}>{p === rankP && rankNum ? `P${rankNum}` : p.val}</div>
                                    {p.sub && <div style={{ fontSize: ".66em", fontWeight: 800, color: "#71717a", marginTop: ".15em", ...WRAP }}>{p.sub}</div>}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ marginTop: ".8em", paddingTop: ".6em", ...triLine("borderTop"), fontSize: ".95em", fontWeight: 800, lineHeight: 1.55, color: INK, ...WRAP }}>{show(cp)}</div>
                    )}
                </div>

                <div style={{ padding: "0 .85em .9em", display: "flex", flexDirection: "column", gap: ".85em" }}>
                    {/* ── 팀 라디오 (은색 헤더) ── */}
                    <div style={{ borderRadius: ".7em", overflow: "hidden", border: `.12em solid ${RADIO}` }}>
                        <div style={{ display: "flex", alignItems: "center", gap: ".55em", padding: ".5em .8em", background: BLACK_RED, color: "#fff", boxShadow: "inset 0 .08em 0 rgba(255,255,255,.18),inset 0 -.14em 0 #c9cdd3" }}>
                            <span style={{ width: ".55em", height: ".55em", borderRadius: "50%", background: "#e65d67", boxShadow: "0 0 0 .18em rgba(236,110,118,.3),0 0 .5em rgba(236,110,118,.8)", flexShrink: 0 }} />
                            <span style={{ fontSize: ".86em", fontWeight: 900, fontStyle: "italic", letterSpacing: ".06em", whiteSpace: "nowrap", textShadow: "0 .06em .12em rgba(0,0,0,.35)" }}>TEAM RADIO</span>
                            <span style={{ marginLeft: "auto", fontSize: ".56em", fontWeight: 900, fontStyle: "italic", padding: ".14em .45em", background: "linear-gradient(180deg,#ffffff,#d5dae0)", color: INK, borderRadius: ".2em", whiteSpace: "nowrap" }}>{num(NO)}</span>
                        </div>
                        <div style={{ background: "#fff" }}>
                            <div style={{ padding: ".6em .9em .7em", minWidth: 0 }}>
                                {msgs.length === 0 && <div style={{ fontSize: ".9em", color: "#52525b", fontWeight: 800 }}>—</div>}
                                {msgs.map((m, i) =>
                                    m.who ? (
                                        <div key={i} style={{ display: "flex", gap: ".45em", alignItems: "baseline", padding: ".26em 0", borderTop: i ? ".08em solid #eceef1" : "none", fontSize: "calc(.97em + .5px)", lineHeight: 1.55, letterSpacing: "-.01em", ...WRAP }}>
                                            <b style={{ flexShrink: 0, fontWeight: 900, color: INK }}>[{m.who}]</b>
                                            <span style={{ color: "#18181b", fontWeight: 700 }}>{m.text}</span>
                                        </div>
                                    ) : (
                                        <div key={i} style={{ padding: ".26em 0", fontSize: ".84em", fontStyle: "italic", fontWeight: 700, color: "#52525b", ...WRAP }}>{m.text}</div>
                                    )
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    /* ═════════════ Q&A ═════════════ */
    const QaCard = () => (
        <div style={{ position: "relative", paddingTop: ".5em" }}>
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: "50%",
                    transform: "translateX(-50%) rotate(-2deg)",
                    width: "4.2em",
                    height: "1.2em",
                    background: "linear-gradient(180deg,rgba(245,247,249,.9),rgba(176,182,190,.85))",
                    boxShadow: "0 .1em .2em rgba(0,0,0,.12)",
                    zIndex: 2
                }}
            />
            <div
                style={{
                    backgroundColor: "#f7f8fa",
                    backgroundImage: `${TRI},linear-gradient(#e6e9ed .06em,transparent .06em)`,
                    backgroundSize: "100% .3em,100% 2.15em",
                    backgroundPosition: "0 0,0 1.4em",
                    backgroundRepeat: "no-repeat,repeat",
                    color: "#1f2937",
                    border: ".08em solid #cfd4da",
                    borderRadius: ".9em",
                    padding: "1.75em 1.2em 1.15em 2.75em",
                    boxShadow: "inset 0 .08em 0 #fff,0 .8em 1.6em rgba(0,0,0,.22)",
                    fontFamily: FONT,
                    position: "relative",
                    overflow: "hidden"
                }}
            >
                <div style={{ position: "absolute", left: ".7em", top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "space-evenly" }}>
                    {[0, 1, 2, 3].map((i) => (
                        <span key={i} style={{ width: ".55em", height: ".55em", borderRadius: "50%", background: "radial-gradient(circle at 35% 35%,#ffffff,#b5bbc3)", boxShadow: "inset 0 .08em .15em rgba(0,0,0,.25)" }} />
                    ))}
                </div>

                {[
                    ["Q.", q, SV.red, "#111827", 700],
                    ["A.", a, "#8a909a", "#374151", 600]
                ].map(([mark, value, markColor, textColor, w], i) => (
                    <div
                        key={mark}
                        style={{
                            display: "grid",
                            gridTemplateColumns: "2.2em 1fr",
                            gap: ".65em",
                            alignItems: "start",
                            paddingTop: i === 0 ? ".35em" : ".55em",
                            paddingBottom: ".55em",
                            marginBottom: ".75em",
                            borderBottom: "none"
                        }}
                    >
                        <div style={{ fontSize: "1.6em", fontWeight: 900, lineHeight: 1, fontStyle: "italic" }}><span style={{ paddingRight: ".12em", ...gradTxt(i === 0 ? `linear-gradient(135deg,#2b2f36 5%,${SV.red} 70%)` : "linear-gradient(180deg,#d5d9de,#5b6170)") }}>{mark}</span></div>
                        <div style={{ fontSize: "calc(.94em + 1px)", fontWeight: w, lineHeight: 1.65, color: textColor, ...WRAP }}>{show(value)}</div>
                    </div>
                ))}

                <div style={{ display: "flex", alignItems: "center", gap: ".5em", margin: ".2em 0 .7em" }}>
                    <span style={{ flex: 1, borderTop: ".08em solid #c9ced5" }} />
                    {tag("OFF THE RECORD", "#7b818b", { fontSize: ".52em", letterSpacing: ".14em" })}
                    <span style={{ flex: 1, borderTop: ".08em solid #c9ced5" }} />
                </div>

                <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: ".5em" }}>
                    <div
                        style={{
                            maxWidth: "86%",
                            background: "linear-gradient(180deg,#ffffff,#eceff2)",
                            color: "#111827",
                            border: ".08em solid #d3d8de",
                            borderRadius: "1em 1em 1em .18em",
                            padding: ".6em .78em",
                            fontSize: "calc(.88em + 1px)",
                            fontWeight: 600,
                            lineHeight: 1.55
                        }}
                    >
                        Do you love me?
                    </div>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <div
                        style={{
                            maxWidth: "86%",
                            background: RED_GLASS,
                            color: "#fff",
                            border: `.08em solid ${SV.redDk}`,
                            borderRadius: "1em 1em .18em 1em",
                            padding: ".6em .78em",
                            fontSize: "calc(.88em + 1px)",
                            fontWeight: 600,
                            lineHeight: 1.55,
                            textShadow: "0 .05em .1em rgba(0,0,0,.3)",
                            boxShadow: "inset 0 .08em 0 rgba(255,255,255,.4),0 .22em .5em rgba(0,0,0,.15)",
                            ...WRAP
                        }}
                    >
                        {show(la)}
                    </div>
                </div>
            </div>
        </div>
    );

    /* ═════════════ MOOD ═════════════ */
    const MoodCard = () => {
        const clamp = (x) => Math.max(0, Math.min(1, x));
        const ease = (x) => 1 - Math.pow(1 - x, 3);
        const rise1 = ease(clamp(mz / 0.13));
        const rise2 = ease(clamp((mz - 0.08) / 0.13));
        const fill = clamp((mz - 0.16) / 0.84) * 100;
        const cur = 102 + Math.round(clamp((mz - 0.16) / 0.84) * 16);
        const mmss = (n) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
        const pos = `${((cur / 238) * 100).toFixed(1)}%`;
        const MET = "#9aa0a8"; /* MOOD 그라데이션 시작점 (은색 → cc) */
        return (
            <div style={{ background: CARD_BG, color: "#17181b", borderRadius: "1em", overflow: "hidden", fontFamily: FONT, boxShadow: "0 0 0 .08em #c4c9d0,0 .8em 1.6em rgba(0,0,0,.22)", boxSizing: "border-box" }}>
                <style>{"@import url('https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;700;800&display=swap');@import url('https://cdn.jsdelivr.net/gh/innks/NanumSquareRound@master/nanumsquareround.min.css');"}</style>
                {/* ── BGM: 미연시 음악 감상창 (♪ 버튼으로 열기) ── */}
                {bgm && (
                    <div style={{ padding: ".7em .7em 0" }}>
                        <div style={{ position: "relative", paddingTop: ".85em", marginBottom: ".7em" }}>
                            <div style={{ position: "absolute", top: 0, left: ".75em", zIndex: 1, display: "flex", alignItems: "center", gap: ".4em", background: `linear-gradient(180deg,${MET},${CC})`, color: "#fff", padding: ".3em 1.7em .28em .8em", borderRadius: ".4em 0 0 .4em", clipPath: "polygon(0 0,100% 0,calc(100% - .95em) 100%,0 100%)" }}>
                                <svg viewBox="0 0 22 14" style={{ width: ".95em", height: ".6em" }}>
                                    {[0, 1, 2, 3].map((i) => (
                                        <rect key={i} x={i * 5.5} y="7" width="3" height="7" rx="1" fill="#fff">
                                            <animate attributeName="height" values="4;13;6;10;4" dur={`${0.8 + i * 0.17}s`} repeatCount="indefinite" />
                                            <animate attributeName="y" values="10;1;8;4;10" dur={`${0.8 + i * 0.17}s`} repeatCount="indefinite" />
                                        </rect>
                                    ))}
                                </svg>
                                <span style={{ fontSize: ".66em", fontWeight: 900, letterSpacing: ".2em", textShadow: "0 .06em .1em rgba(0,0,0,.3)" }}>BGM</span>
                            </div>
                            <div style={{ textAlign: "center", background: "linear-gradient(180deg,#ffffff,#f1f3f5)", border: `.08em solid ${CC}55`, borderRadius: ".85em", padding: ".95em .9em .5em", boxShadow: "0 .2em .5em rgba(0,0,0,.08)" }}>
                                <div style={{ fontSize: "calc(1.02em + 2px)", fontWeight: 800, color: "#17181b", lineHeight: 1.25, marginBottom: ".25em", ...WRAP }}>
                                    <span style={{ color: CC, marginRight: ".28em" }}>♪</span>
                                    {show(sg)}
                                </div>
                                <div style={{ opacity: rise1, transform: `translateY(${((1 - rise1) * 0.7).toFixed(3)}em)`, marginBottom: ".2em" }}>
                                    <span style={{ display: "inline-block", maxWidth: "100%", fontSize: "calc(.8em + 2px)", fontWeight: 700, lineHeight: 1.5, whiteSpace: "pre-wrap", color: "transparent", backgroundImage: `linear-gradient(90deg,${CC} ${fill.toFixed(1)}%,#c4c8ce ${Math.min(100, fill + 6).toFixed(1)}%)`, WebkitBackgroundClip: "text", backgroundClip: "text", ...WRAP }}>{show(ly)}</span>
                                </div>
                                <div style={{ opacity: rise2, transform: `translateY(${((1 - rise2) * 0.6).toFixed(3)}em)`, fontSize: "calc(.68em + 2px)", fontWeight: 600, lineHeight: 1.45, color: "#6b7280", whiteSpace: "pre-wrap", ...WRAP }}>{show(tr)}</div>

                                {/* 진행 바 (하트 손잡이) */}
                                <div style={{ height: ".22em", background: "#e2e5e9", borderRadius: "99em", position: "relative", margin: ".65em .3em .35em" }}>
                                    <div style={{ width: pos, height: "100%", background: `linear-gradient(90deg,${MET},${CC})`, borderRadius: "99em" }} />
                                    <svg viewBox="0 0 24 24" style={{ position: "absolute", left: pos, top: "50%", transform: "translate(-50%,-52%)", width: "1em", height: "1em", overflow: "visible" }}>
                                        <path d={HEART_D} fill="#fff" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
                                        <path d={HEART_D} fill={CC} />
                                    </svg>
                                </div>
                                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: ".52em", fontWeight: 700, color: "#9ca3af", padding: "0 .5em" }}>
                                    <span>{mmss(cur)}</span>
                                    <span>-{mmss(238 - cur)}</span>
                                </div>

                                {/* 버튼: 셔플 · 이전 · 재생 · 다음 · 반복 */}
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1.1em", marginTop: ".2em", color: CC }}>
                                    <svg viewBox="0 0 24 24" style={{ width: ".85em", height: ".85em", opacity: 0.6 }} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" /></svg>
                                    <svg viewBox="0 0 24 24" style={{ width: ".95em", height: ".95em" }} fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M19 20 9 12l10-8z" /><path d="M5 5v14" fill="none" strokeWidth="2.6" strokeLinecap="round" /></svg>
                                    <span style={{ width: "1.8em", height: "1.8em", borderRadius: "50%", background: `linear-gradient(180deg,${MET},${CC})`, border: ".12em solid #fff", boxShadow: `0 0 0 .08em ${CC}40,0 .15em .35em rgba(0,0,0,.2)`, display: "flex", alignItems: "center", justifyContent: "center", gap: ".2em" }}>
                                        <span style={{ width: ".2em", height: ".74em", background: "#fff", borderRadius: ".1em" }} />
                                        <span style={{ width: ".2em", height: ".74em", background: "#fff", borderRadius: ".1em" }} />
                                    </span>
                                    <svg viewBox="0 0 24 24" style={{ width: ".95em", height: ".95em" }} fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M5 4l10 8-10 8z" /><path d="M19 5v14" fill="none" strokeWidth="2.6" strokeLinecap="round" /></svg>
                                    <svg viewBox="0 0 24 24" style={{ width: ".85em", height: ".85em", opacity: 0.6 }} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3" /></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── 속마음: 미연시 화면 (화면 = 사진 크기 · 탭하면 다음 줄) ── */}
                {(() => {
                    const [orig, trans] = pageText(PAGES[PG]);
                    const chars = Array.from(orig);
                    const cut = Math.min(tw, chars.length), done = cut >= chars.length, last = PG >= PAGES.length - 1;
                    const zoom = 1.08 - 0.08 * ease(clamp(lyr / 0.9));
                    const boxIn = ease(clamp((lyr - 0.05) / 0.16));
                    const HEARTS = [[14, 0, 7.5, 1], [38, 2.6, 9, 0.8], [61, 1.2, 8, 1.2], [83, 4.1, 10, 0.9], [27, 5.4, 8.5, 0.7], [72, 6.8, 9.5, 1.1], [92, 3.3, 7, 0.8]];
                    return (
                        <div style={{ position: "relative", minHeight: "10em", background: "linear-gradient(160deg,#dfe3e8,#8d939c)", color: "#fff" }}>
                            {/* 배경 CG + 은빛 톤 + 하트 */}
                            <div style={{ position: "relative", overflow: "hidden" }}>
                                {IMG_OK ? (
                                    /* 화면 크기 = 사진 크기 (가로든 세로든 사진 비율 그대로, 안 잘림) */
                                    <img src={MOOD_IMG} alt="" draggable={false} style={{ display: "block", width: "100%", height: "auto", transform: `scale(${zoom.toFixed(4)})`, transformOrigin: "50% 30%" }} />
                                ) : (
                                    <div style={{ position: "relative", aspectRatio: "16 / 9", background: `radial-gradient(120% 95% at 72% 18%,#f4f6f8 0%,#c3c8cf 38%,#c0626a 78%,#7a3a40 100%)` }}>
                                        <div style={{ position: "absolute", right: ".1em", top: "-.12em", fontSize: "7.5em", fontWeight: 900, fontStyle: "italic", lineHeight: 1, color: "rgba(255,255,255,.4)" }}>{NO}</div>
                                    </div>
                                )}
                                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(255,255,255,.12) 0%,rgba(255,255,255,0) 32%)" }} />
                                <svg viewBox="0 0 100 56" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                                    {HEARTS.map(([x, d, dur, sc], i) => (
                                        <g key={i} opacity="0">
                                            <animateTransform attributeName="transform" type="translate" values={`${x} 60;${x + 3} 30;${x - 2} 4`} dur={`${dur}s`} begin={`${d}s`} repeatCount="indefinite" />
                                            <animate attributeName="opacity" values="0;.75;.75;0" dur={`${dur}s`} begin={`${d}s`} repeatCount="indefinite" />
                                            <path transform={`scale(${sc})`} d="M0 2 C-3 0 -2.6 -3 0 -1.4 C2.6 -3 3 0 0 2 Z" fill="#ffffff" />
                                        </g>
                                    ))}
                                </svg>
                            </div>

                            {/* 위: 호감도 하트 (왼쪽) + 음악 버튼 (오른쪽) */}
                            <div style={{ position: "absolute", top: 0, left: 0, right: 0, display: "flex", flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "flex-start", gap: ".5em", padding: ".65em .7em 0" }}>
                                {/* 음악 버튼: 누르면 위에 BGM 창 열기/닫기 */}
                                <button
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); setBgm((v) => !v); }}
                                    style={{ appearance: "none", cursor: "pointer", font: "inherit", padding: 0, flexShrink: 0, width: "2em", height: "2em", borderRadius: "50%", border: `.1em solid ${bgm ? "#fff" : CC}`, background: bgm ? `linear-gradient(180deg,${MET},${CC})` : CHROME, color: bgm ? "#fff" : CC, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 .08em 0 rgba(255,255,255,.9),0 .15em .45em rgba(0,0,0,.28)", WebkitTapHighlightColor: "transparent" }}
                                >
                                    <svg viewBox="0 0 24 24" style={{ width: "1.05em", height: "1.05em" }} fill="currentColor">
                                        <circle cx="7" cy="18" r="2.7" />
                                        <circle cx="17" cy="16" r="2.7" />
                                        <path d="M8.7 18V6.6l10-2.3V16" fill="none" stroke="currentColor" strokeWidth="2" />
                                        <path d="M8.7 6.6l10-2.3v2.8l-10 2.3z" />
                                    </svg>
                                </button>
                                {/* 호감도 하트 5칸 (lv 0~5, 0.5 단위) */}
                                <div style={{ flexShrink: 0, display: "flex", alignItems: "center", paddingTop: ".1em" }}>
                                    {[0, 1, 2, 3, 4].map((i) => {
                                        const f = clamp(LV - i), pop = ease(clamp((lyr - 0.08 - i * 0.07) / 0.12));
                                        return (
                                            <svg key={i} viewBox="0 0 24 24" style={{ width: "1.3em", height: "1.3em", overflow: "visible", marginLeft: i ? ".1em" : 0, transform: `scale(${(0.4 + 0.6 * pop).toFixed(3)})`, opacity: pop }}>
                                                {i === 0 && (
                                                    <defs>
                                                        <linearGradient id="hgF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6e9ed" /><stop offset=".55" stopColor={CC} /><stop offset="1" stopColor={mixC(CC, "#000000", 0.45)} /></linearGradient>
                                                        <clipPath id="hgHalf"><rect x="0" y="0" width="12" height="24" /></clipPath>
                                                    </defs>
                                                )}
                                                <path d={HEART_D} transform="translate(-1.1 1.5)" fill="#8d939c" opacity=".55" />
                                                <path d={HEART_D} fill="#fff" stroke="#fff" strokeWidth="3.4" strokeLinejoin="round" />
                                                <path d={HEART_D} fill="#fff" stroke={CC} strokeWidth=".9" />
                                                {f > 0 && <path d={HEART_D} fill="url(#hgF)" stroke={CC} strokeWidth=".9" clipPath={f < 1 ? "url(#hgHalf)" : undefined} />}
                                                {f >= 1 && <ellipse cx="8.2" cy="8.6" rx="2.3" ry="1.4" fill="#fff" opacity=".75" transform="rotate(-32 8.2 8.6)" />}
                                            </svg>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* 아래: 이름표 + 대사창 (탭: 넘기기) */}
                            <div style={{ position: "absolute", left: ".6em", right: ".6em", bottom: ".6em", opacity: boxIn, transform: `translateY(${((1 - boxIn) * 0.6).toFixed(3)}em)` }}>
                                <div style={{ position: "absolute", top: "-1em", left: ".8em", zIndex: 1, display: "flex", alignItems: "center", gap: ".28em", background: `linear-gradient(90deg,#6b7179 0%,${CC} 100%)`, border: ".12em solid #fff", borderRadius: "99em", padding: ".2em .8em .18em .62em", boxShadow: "0 .22em .55em rgba(0,0,0,.38)" }}>
                                    <span style={{ fontSize: ".56em", color: "#ffffff" }}>♥</span>
                                    <span style={{ fontFamily: VN_FONT, fontSize: ".82em", fontWeight: 800, letterSpacing: ".08em", color: "#fff", whiteSpace: "nowrap", textShadow: "0 .06em .12em rgba(0,0,0,.35)" }}>{NAME}</span>
                                </div>
                                <div
                                    onClick={vnNext}
                                    style={{ position: "relative", cursor: "pointer", userSelect: "none", WebkitUserSelect: "none", WebkitTapHighlightColor: "transparent", background: "linear-gradient(180deg,rgba(255,255,255,.55),rgba(226,230,235,.72))", border: `.1em solid ${CC}cc`, borderRadius: ".8em", padding: ".9em 1.6em .5em 1.2em", color: "#17181b", boxShadow: `inset 0 0 0 .16em rgba(255,255,255,.6),0 .3em .8em rgba(0,0,0,.22)`, backdropFilter: "blur(2.5px)", WebkitBackdropFilter: "blur(2.5px)" }}
                                >
                                    <span style={{ position: "absolute", top: ".3em", right: ".6em", fontSize: ".48em", color: CC, opacity: 0.5 }}>♥ ♡</span>
                                    <div style={{ minHeight: "2.6em", fontFamily: VN_FONT, fontSize: "calc(.98em + 1px)", fontWeight: 700, lineHeight: 1.42, whiteSpace: "pre-wrap", textShadow: "0 0 .3em rgba(255,255,255,.95),0 0 .12em #fff", ...WRAP }}>
                                        {chars.slice(0, cut).join("")}
                                        <span style={{ color: "transparent", textShadow: "none" }}>{chars.slice(cut).join("")}</span>
                                        {trans && <div style={{ fontSize: ".8em", fontWeight: 700, lineHeight: 1.38, color: "#4b5563", marginTop: ".15em", opacity: done ? 1 : 0, transition: "opacity .35s" }}>{trans}</div>}
                                    </div>
                                    {/* 다음 장 커서 ▼ */}
                                    <svg viewBox="0 0 12 10" style={{ position: "absolute", right: ".65em", bottom: ".45em", width: ".8em", height: ".65em", overflow: "visible", opacity: done ? 1 : 0, transition: "opacity .15s" }}>
                                        <g>
                                            <animateTransform attributeName="transform" type="translate" values="0 0;0 1.8;0 0" dur=".9s" repeatCount="indefinite" />
                                            <path d="M1 1 L11 1 L6 9 Z" fill="#fff" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
                                            <path d="M1 1 L11 1 L6 9 Z" fill={CC} />
                                            <path d="M3 2.2 L7.2 2.2 L5 5.6 Z" fill="#fff" opacity=".45" />
                                        </g>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    );
                })()}
            </div>
        );
    };

    const CARDS = { info: InfoCard, plan: PlanCard, love: LoveCard, race: RaceCard, qa: QaCard, mood: MoodCard };

    /* 다이얼 게이지 (은색 LED) */
    const SEG = 24;
    const segs = Array.from({ length: SEG }, (_, i) => {
        const step = 240 / SEG;
        const a0 = ((210 - step * i - 1.5) * Math.PI) / 180;
        const a1 = ((210 - step * (i + 1) + 1.5) * Math.PI) / 180;
        const P = (rad, ang) => `${(100 + rad * Math.cos(ang)).toFixed(1)},${(100 - rad * Math.sin(ang)).toFixed(1)}`;
        return { pts: `${P(80, a0)} ${P(80, a1)} ${P(69, a1)} ${P(69, a0)}`, zone: i >= SEG - 4 ? 2 : i >= SEG - 9 ? 1 : 0 };
    });
    const litSeg = Math.round(rpm * SEG);
    /* 은색 → 흰색 → 빨강으로 칸마다 부드럽게 이어지는 그라데이션 */
    /* 밝은 은색 계기판 위: 진한 은색 → 코랄로 칸마다 이어지는 그라데이션 */
    const segCol = (i) => { const t = i / (SEG - 1); return t < 0.45 ? mixC("#6b7179", "#8d939c", t / 0.45) : mixC("#8d939c", "#d4505c", Math.min(1, (t - 0.45) / 0.4)); };
    const segFill = (zone, lit, i) => (lit ? segCol(i) : zone === 2 ? "#ead3d5" : "#d9dce1");
    const BARS = ["#8d939c", "#7d838c", "#b0707a", "#d4505c", "#c2434f"];
    const litBars = speed >= 1 ? Math.round(rpm * 5) : 0;
    const flash = speed >= 1 && rpm > 0.93 && Math.floor(Date.now() / 90) % 2 === 1;
    const shake = pressing && speed > 200 ? `translate(${((Math.random() - 0.5) * 0.1).toFixed(3)}em, ${((Math.random() - 0.5) * 0.1).toFixed(3)}em)` : "none";
    const faceLen = Array.from(str(show(f1))).length;
    const faceSize = faceLen <= 6 ? "1.75em" : faceLen <= 9 ? "1.45em" : faceLen <= 12 ? "1.18em" : ".95em";

    /* ═════════════ MAIN UNIT ═════════════ */
    return (
        <div style={{ width: "min(32.6em,100%)", margin: ".8em auto", boxSizing: "border-box", fontSize: "clamp(13px,1.9vw,21px)", fontFamily: FONT }}>
            {tab && <div style={{ width: "min(31em,96%)", margin: "0 auto .75em", boxSizing: "border-box" }}>{CARDS[tab]()}</div>}

            {/* 바깥 섀시: 헤어라인 은색 금속 */}
            <div style={{ width: "100%", background: `linear-gradient(145deg,#f4f5f7 0%,#b9bec6 30%,#ffffff 48%,#8d939c 72%,#d5d9de 100%)`, border: `.08em solid ${SV.edge}`, borderRadius: "1.45em", padding: ".78em", color: SV.ink, boxSizing: "border-box", boxShadow: "inset 0 .1em 0 rgba(255,255,255,.95),inset 0 -.15em .3em rgba(0,0,0,.12),0 .9em 2em rgba(0,0,0,.25)" }}>
                <div style={{ background: `radial-gradient(130% 70% at 50% 118%,rgba(212,80,92,.32) 0%,rgba(212,80,92,0) 62%),linear-gradient(180deg,#eef0f3 0%,#d3d7dc 55%,#b8bdc5 100%)`, border: `.08em solid ${SV.deep}`, borderRadius: "1.25em", padding: ".78em", boxShadow: `inset 0 .15em .6em rgba(0,0,0,.16),inset 0 -.08em 0 rgba(255,255,255,.7),0 0 0 .14em rgba(255,255,255,.5),0 0 0 .2em ${SV.red}66`, boxSizing: "border-box" }}>
                    {/* 헤더 */}
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: ".5em",
                            marginBottom: ".65em",
                            background: `linear-gradient(90deg,#fbfcfd 0%,#e3e6ea 45%,#ebbcbf 75%,${SV.red} 100%)`,
                            border: `.08em solid ${SV.edge}`,
                            borderLeft: `.32em solid ${SV.red}`,
                            borderRadius: ".9em",
                            padding: ".55em .68em",
                            boxShadow: "inset 0 .08em 0 #ffffff,0 .3em .7em rgba(0,0,0,.14)"
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: ".45em", minWidth: 0 }}>
                            <span style={{ width: ".55em", height: ".55em", borderRadius: "50%", background: "radial-gradient(circle at 35% 35%,#ffd0d3,#e3585e 45%,#a8464f)", boxShadow: "0 0 .7em rgba(236,110,118,.85),0 0 0 .06em #8d939c", flexShrink: 0 }} />
                            <div style={{ minWidth: 0 }}>
                                <div style={{ fontSize: ".62em", fontWeight: 900, color: SV.red, letterSpacing: ".16em", whiteSpace: "nowrap" }}>TRACK CONSOLE</div>
                                <div style={{ fontSize: ".84em", fontWeight: 900, letterSpacing: ".08em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", ...gradTxt("linear-gradient(180deg,#2b2f36 0%,#5b6170 100%)") }}>RIDER STATUS UNIT</div>
                            </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: ".3em", flexShrink: 0 }}>
                            <span
                                style={{
                                    fontSize: ".56em",
                                    fontWeight: 900,
                                    color: BLK,
                                    background: CHROME,
                                    border: ".08em solid #e6e9ed",
                                    borderRadius: ".42em",
                                    padding: ".3em .5em",
                                    boxShadow: "inset 0 .08em 0 rgba(255,255,255,.5),0 .1em .3em rgba(0,0,0,.2)",
                                    letterSpacing: ".08em"
                                }}
                            >
                                MO1
                            </span>
                            <span style={{ fontSize: ".56em", fontWeight: 900, color: SV.ink, background: CHROME, border: ".08em solid #e6e9ed", borderRadius: ".42em", padding: ".3em .5em", letterSpacing: ".08em", boxShadow: "inset 0 .08em 0 #fff" }}><span style={{ color: SV.red }}>●</span> LIVE</span>
                        </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "4.6em minmax(10.8em,1fr) 4.6em", gap: ".5em", alignItems: "center" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: ".52em" }}>
                            {btn("info")}
                            {btn("plan")}
                            {btn("love")}
                        </div>

                        {/* 다이얼 — 길게 누르면 가속 (크롬 베젤 + 밝은 은색 계기판) */}
                        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minWidth: 0 }}>
                            <button
                                type="button"
                                onPointerDown={gasOn}
                                onPointerUp={gasOff}
                                onPointerCancel={gasOff}
                                onLostPointerCapture={gasOff}
                                onContextMenu={(e) => e.preventDefault()}
                                style={{
                                    appearance: "none",
                                    WebkitTapHighlightColor: "transparent",
                                    WebkitTouchCallout: "none",
                                    userSelect: "none",
                                    WebkitUserSelect: "none",
                                    touchAction: "none",
                                    cursor: "pointer",
                                    font: "inherit",
                                    padding: 0,
                                    width: "12.2em",
                                    height: "12.2em",
                                    borderRadius: "50%",
                                    background: `radial-gradient(circle at 50% 38%,#ffffff 0%,#f1f3f5 45%,#d9dde2 80%,#c3c8cf 100%) padding-box,${pressing ? "conic-gradient(from 200deg,#ec7a82,#6b3236,#e6e9ed,#ffffff,#d4505c,#9a4048,#ec7a82)" : "conic-gradient(from 200deg,#ffffff,#8d939c,#f4f5f7,#4a4f58,#e6e9ed,#9aa0a8,#ffffff)"} border-box`,
                                    border: ".46em solid transparent",
                                    boxShadow: pressing
                                        ? `inset 0 .25em .9em rgba(0,0,0,.22),inset 0 -.2em .5em rgba(255,255,255,.9),0 0 0 .1em ${SV.red},0 0 1.4em rgba(212,80,92,.5),0 .75em 1.3em rgba(0,0,0,.35)`
                                        : `inset 0 .25em .9em rgba(0,0,0,.22),inset 0 -.2em .5em rgba(255,255,255,.9),0 0 0 .08em ${SV.edge},0 .75em 1.3em rgba(0,0,0,.35)`,
                                    position: "relative",
                                    boxSizing: "border-box",
                                    transform: shake,
                                    transition: "border-color .2s ease, box-shadow .2s ease"
                                }}
                            >
                                <svg viewBox="0 0 200 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}>
                                    <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(212,80,92,.35)" strokeWidth=".9" strokeDasharray="2 3" />
                                    {segs.map((s, i) => (
                                        <polygon key={i} points={s.pts} fill={segFill(s.zone, i < litSeg, i)} style={{ filter: i < litSeg ? (i / (SEG - 1) > 0.62 ? "drop-shadow(0 0 2.5px rgba(236,110,118,.75))" : "none") : "none" }} />
                                    ))}
                                    <text x="100" y="52" textAnchor="middle" fill="#8d939c" fontSize="7.5" fontWeight="900" letterSpacing="2.4" fontFamily={FONT}>
                                        RPM x1000
                                    </text>
                                    {BARS.map((col, i) => {
                                        const h = [8, 11, 14, 11, 8][i];
                                        return <rect key={i} x={87 + i * 6} y={74 - h} width="3.6" height={h} rx="1.8" fill={i < litBars ? col : "#d9dce1"} opacity={flash ? 0.3 : 1} />;
                                    })}
                                    <text
                                        x="100"
                                        y="150"
                                        textAnchor="middle"
                                        fill={pressing || speed >= 1 ? SV.red : "#8d939c"}
                                        fontSize="8.5"
                                        fontWeight="900"
                                        letterSpacing="1.8"
                                        fontFamily={FONT}
                                        style={{ fontVariantNumeric: "tabular-nums" }}
                                    >
                                        {speed >= 1 ? `${Math.round(speed)} KM/H` : "HOLD TO REV"}
                                    </text>
                                </svg>
                                {/* 메인 카오모지 */}
                                <span
                                    style={{
                                        position: "absolute",
                                        left: "50%",
                                        top: "53%",
                                        transform: "translate(-50%,-50%)",
                                        width: "76%",
                                        textAlign: "center",
                                        fontFamily: "monospace",
                                        fontWeight: 700,
                                        fontSize: faceSize,
                                        letterSpacing: "-1px",
                                        lineHeight: 1.1,
                                        whiteSpace: "nowrap",
                                        color: pressing ? SV.red : "#3a3f47",
                                        textShadow: pressing ? "0 .06em 0 #fff, 0 0 .8em rgba(236,110,118,.55)" : "0 .06em 0 #fff",
                                        pointerEvents: "none",
                                        transition: "text-shadow .2s ease"
                                    }}
                                >
                                    {show(f1)}
                                </span>
                            </button>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: ".52em" }}>
                            {btn("race")}
                            {btn("qa")}
                            {btn("mood")}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
