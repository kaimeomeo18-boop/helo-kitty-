// =========================================================================
// CẤU HÌNH ỨNG DỤNG
// =========================================================================
const CONFIG = {
    geminiApiKey: "AQ.Ab8RN6Kf9lPH3PwX_ScSWNrXIX3Rw07KwJfsS6vz76zVnybw0w",
    geminiModel: "gemini-2.5-flash",
    storageKey: "kitty_gemini_api_key",
    fontsUrl: "https://fonts.googleapis.com/css2?family=Quicksand:wght@500;600;700&display=swap",
    leafletCssUrl: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
    leafletJsUrl: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
    pipedInstances: [
        "https://pipedapi.kavin.rocks",
        "https://pipedapi.tokhmi.xyz",
        "https://pipedapi.moomoo.me",
        "https://api.piped.projectsegfau.lt"
    ],
    defaultMapCenter: [10.7769, 106.7009],
    defaultMapZoom: 13
};

// =========================================================================
// HÀM TIỆN ÍCH TẠO DOM & NẠP TÀI NGUYÊN NGOÀI BẰNG JS
// =========================================================================
function createEl(tag, attrs = {}, children = []) {
    const el = document.createElement(tag);

    Object.entries(attrs).forEach(([key, value]) => {
        if (key === "className") {
            el.className = value;
        } else if (key === "text") {
            el.textContent = value;
        } else if (key === "html") {
            el.innerHTML = value;
        } else if (key.startsWith("on") && typeof value === "function") {
            el.addEventListener(key.slice(2).toLowerCase(), value);
        } else if (value !== null && value !== undefined) {
            el.setAttribute(key, value);
        }
    });

    children.forEach((child) => {
        if (typeof child === "string") {
            el.appendChild(document.createTextNode(child));
        } else if (child instanceof Node) {
            el.appendChild(child);
        }
    });

    return el;
}

function loadExternalStyles() {
    [CONFIG.fontsUrl, CONFIG.leafletCssUrl].forEach((href) => {
        const link = createEl("link", { rel: "stylesheet", href });
        document.head.appendChild(link);
    });
}

function loadScript(src) {
    return new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) {
            if (window.L) return resolve();
            existing.addEventListener("load", resolve);
            existing.addEventListener("error", reject);
            return;
        }
        const script = createEl("script", { src });
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
    });
}

function injectStyles() {
    const css = `
        :root {
            --pink-bg: #ffe6f0;
            --pink-card: #ffffff;
            --pink-primary: #ff66a3;
            --pink-dark: #e6005c;
            --pink-border: #ffb3d1;
            --text-color: #59263b;
        }
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: 'Quicksand', sans-serif;
        }
        body {
            background-color: var(--pink-bg);
            background-image: radial-gradient(var(--pink-border) 2px, transparent 2px);
            background-size: 28px 28px;
            color: var(--text-color);
            min-height: 100vh;
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
        }
        header {
            background: var(--pink-card);
            border: 4px solid var(--pink-primary);
            border-radius: 30px;
            padding: 15px 35px;
            margin-bottom: 25px;
            box-shadow: 0 8px 0 var(--pink-border);
            display: flex;
            align-items: center;
            gap: 15px;
            text-align: center;
        }
        header h1 {
            color: var(--pink-dark);
            font-size: 1.8rem;
            letter-spacing: 1px;
        }
        .kitty-bow {
            position: relative;
            width: 24px;
            height: 24px;
            background: #ff1a75;
            border-radius: 50%;
            display: inline-block;
            border: 2px solid #800033;
        }
        .kitty-bow::before, .kitty-bow::after {
            content: '';
            position: absolute;
            top: -6px;
            width: 22px;
            height: 30px;
            background: #ff3385;
            border: 2px solid #800033;
            border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
            z-index: -1;
        }
        .kitty-bow::before { left: -16px; transform: rotate(-15deg); }
        .kitty-bow::after { right: -16px; transform: rotate(15deg); }
        .container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
            gap: 25px;
            width: 100%;
            max-width: 1300px;
        }
        .card {
            background: var(--pink-card);
            border: 3px solid var(--pink-primary);
            border-radius: 25px;
            padding: 22px;
            box-shadow: 0 8px 15px rgba(255, 102, 163, 0.15);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .card-title {
            font-size: 1.3rem;
            color: var(--pink-dark);
            margin-bottom: 15px;
            padding-bottom: 8px;
            border-bottom: 2px dashed var(--pink-border);
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .clock-box {
            text-align: center;
            background: #fff5f9;
            padding: 20px;
            border-radius: 20px;
            border: 2px solid var(--pink-border);
        }
        .time-display {
            font-size: 2.8rem;
            font-weight: 700;
            color: var(--pink-dark);
            letter-spacing: 2px;
        }
        .date-display {
            font-size: 1.1rem;
            color: var(--pink-primary);
            font-weight: 600;
            margin-top: 5px;
        }
        .kitty-mascot {
            margin-top: 20px;
            text-align: center;
        }
        .kitty-mascot p {
            font-size: 0.9rem;
            color: var(--pink-dark);
            font-weight: 600;
        }
        .yt-controls, .ai-input-row {
            display: flex;
            gap: 8px;
            margin-bottom: 10px;
        }
        input[type="text"], input[type="password"] {
            flex: 1;
            padding: 10px 14px;
            border: 2px solid var(--pink-border);
            border-radius: 15px;
            outline: none;
            font-size: 0.92rem;
            color: var(--text-color);
        }
        input[type="text"]:focus, input[type="password"]:focus {
            border-color: var(--pink-primary);
        }
        button {
            background: var(--pink-primary);
            color: white;
            border: none;
            padding: 10px 14px;
            border-radius: 15px;
            font-weight: 700;
            cursor: pointer;
            transition: transform 0.15s, background 0.2s;
            white-space: nowrap;
        }
        button:hover {
            background: var(--pink-dark);
            transform: scale(1.03);
        }
        .btn-secondary {
            background: #ffb3d1;
            color: var(--text-color);
            padding: 8px 12px;
            font-size: 0.8rem;
        }
        .btn-secondary:hover {
            background: var(--pink-primary);
            color: white;
        }
        .yt-presets {
            display: flex;
            gap: 6px;
            flex-wrap: wrap;
            margin-bottom: 12px;
        }
        .yt-presets button {
            font-size: 0.8rem;
            padding: 6px 10px;
            background: #ffb3d1;
            color: var(--text-color);
        }
        .yt-presets button:hover {
            background: var(--pink-primary);
            color: white;
        }
        .video-wrapper {
            position: relative;
            padding-bottom: 56.25%;
            height: 0;
            overflow: hidden;
            border-radius: 18px;
            border: 3px solid var(--pink-border);
            background: #000;
        }
        .video-wrapper iframe {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border: 0;
        }
        .search-results {
            max-height: 180px;
            overflow-y: auto;
            margin-top: 12px;
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding-right: 4px;
        }
        .video-item {
            display: flex;
            gap: 10px;
            background: #fff5f9;
            border: 2px solid var(--pink-border);
            border-radius: 14px;
            padding: 6px;
            cursor: pointer;
            transition: all 0.2s;
            align-items: center;
        }
        .video-item:hover {
            background: #ffe0ed;
            border-color: var(--pink-primary);
        }
        .video-item img {
            width: 80px;
            height: 48px;
            object-fit: cover;
            border-radius: 8px;
            flex-shrink: 0;
        }
        .video-title {
            font-size: 0.84rem;
            font-weight: 700;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }
        .video-author {
            font-size: 0.74rem;
            color: var(--pink-primary);
        }
        .privacy-badge {
            background: #e6fffa;
            color: #007a5e;
            border: 1px solid #80e5cc;
            font-size: 0.78rem;
            padding: 4px 10px;
            border-radius: 12px;
            font-weight: 700;
        }
        #map {
            height: 220px;
            width: 100%;
            border-radius: 18px;
            border: 3px solid var(--pink-border);
            margin-bottom: 12px;
            z-index: 1;
        }
        .gps-info {
            font-size: 0.9rem;
            background: #fff5f9;
            padding: 10px;
            border-radius: 14px;
            border: 1px solid var(--pink-border);
            line-height: 1.5;
        }
        .gps-actions {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 10px;
        }
        .api-key-box {
            display: flex;
            gap: 6px;
            margin-bottom: 10px;
        }
        .chat-box {
            height: 270px;
            overflow-y: auto;
            background: #fff5f9;
            border: 2px solid var(--pink-border);
            border-radius: 18px;
            padding: 12px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-bottom: 10px;
        }
        .msg {
            max-width: 85%;
            padding: 9px 13px;
            border-radius: 16px;
            font-size: 0.88rem;
            line-height: 1.45;
            word-wrap: break-word;
            white-space: pre-wrap;
        }
        .msg-ai {
            align-self: flex-start;
            background: #ffffff;
            border: 2px solid var(--pink-border);
            color: var(--text-color);
        }
        .msg-user {
            align-self: flex-end;
            background: var(--pink-primary);
            color: #ffffff;
            font-weight: 600;
        }
        .ai-note {
            font-size: 0.75rem;
            color: #8c4a64;
        }
    `;
    document.head.appendChild(createEl("style", { text: css }));
}

// =========================================================================
// 1. ĐỒNG HỒ & MASCOT SVG TẠO BẰNG JS
// =========================================================================
function createKittySvg() {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "130");
    svg.setAttribute("height", "100");
    svg.setAttribute("viewBox", "0 0 200 150");

    const addShape = (tag, attrs) => {
        const node = document.createElementNS(svgNS, tag);
        Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
        svg.appendChild(node);
    };

    addShape("polygon", { points: "35,55 45,15 80,38", fill: "#fff", stroke: "#59263b", "stroke-width": "5", "stroke-linejoin": "round" });
    addShape("polygon", { points: "165,55 155,15 120,38", fill: "#fff", stroke: "#59263b", "stroke-width": "5", "stroke-linejoin": "round" });
    addShape("ellipse", { cx: "100", cy: "85", rx: "75", ry: "55", fill: "#fff", stroke: "#59263b", "stroke-width": "5" });
    addShape("ellipse", { cx: "68", cy: "85", rx: "6", ry: "9", fill: "#59263b" });
    addShape("ellipse", { cx: "132", cy: "85", rx: "6", ry: "9", fill: "#59263b" });
    addShape("ellipse", { cx: "100", cy: "98", rx: "8", ry: "5", fill: "#ffcc00", stroke: "#59263b", "stroke-width": "3" });

    const whiskers = [
        { x1: "15", y1: "75", x2: "42", y2: "80" },
        { x1: "12", y1: "92", x2: "40", y2: "92" },
        { x1: "18", y1: "108", x2: "44", y2: "103" },
        { x1: "185", y1: "75", x2: "158", y2: "80" },
        { x1: "188", y1: "92", x2: "160", y2: "92" },
        { x1: "182", y1: "108", x2: "156", y2: "103" }
    ];
    whiskers.forEach((w) => addShape("line", { ...w, stroke: "#59263b", "stroke-width": "4", "stroke-linecap": "round" }));

    addShape("circle", { cx: "145", cy: "38", r: "14", fill: "#ff1a75", stroke: "#59263b", "stroke-width": "4" });
    addShape("circle", { cx: "165", cy: "48", r: "13", fill: "#ff1a75", stroke: "#59263b", "stroke-width": "4" });
    addShape("circle", { cx: "155", cy: "43", r: "8", fill: "#ff66a3", stroke: "#59263b", "stroke-width": "4" });

    return svg;
}

function buildClockCard() {
    const timeEl = createEl("div", { className: "time-display", id: "clock", text: "00:00:00" });
    const dateEl = createEl("div", { className: "date-display", id: "date", text: "Đang tải ngày..." });

    const padZero = (n) => String(n).padStart(2, "0");
    const dateOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" };

    const updateTime = () => {
        const now = new Date();
        timeEl.textContent = `${padZero(now.getHours())}:${padZero(now.getMinutes())}:${padZero(now.getSeconds())}`;
        dateEl.textContent = now.toLocaleDateString("vi-VN", dateOptions);
    };

    updateTime();
    setInterval(updateTime, 1000);

    return createEl("div", { className: "card" }, [
        createEl("div", {}, [
            createEl("div", { className: "card-title" }, [createEl("span", { text: "🎀 Thời Gian Thực" })]),
            createEl("div", { className: "clock-box" }, [timeEl, dateEl])
        ]),
        createEl("div", { className: "kitty-mascot" }, [
            createKittySvg(),
            createEl("p", { text: "Chúc bạn một ngày thật ngọt ngào! 🌸" })
        ])
    ]);
}

// =========================================================================
// 2. YOUTUBE MINI TẠO & ĐIỀU KHIỂN BẰNG JS
// =========================================================================
function extractYouTubeId(url) {
    const regex = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
    const match = url.match(regex);
    return match && match[2].length === 11 ? match[2] : null;
}

function buildYouTubeCard() {
    const inputEl = createEl("input", {
        type: "text",
        id: "yt-input",
        placeholder: "Tìm tên bài hát hoặc dán link...",
        onKeypress: (e) => {
            if (e.key === "Enter") handleAction();
        }
    });

    const iframeEl = createEl("iframe", {
        id: "yt-player",
        src: "https://www.youtube.com/embed/jfKfPfyJRdk",
        title: "YouTube mini player",
        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
        allowfullscreen: "true"
    });

    const resultsEl = createEl("div", { className: "search-results", id: "search-results" }, [
        createEl("div", {
            style: "text-align: center; font-size: 0.85rem; color: #995c75; padding: 8px;",
            text: "Nhập từ khóa để tìm và chọn video nhé! ✨"
        })
    ]);

    const playVideo = (videoId) => {
        iframeEl.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    };

    const searchVideos = async (query) => {
        inputEl.value = query;
        resultsEl.innerHTML = `<div style="text-align:center; padding:12px; color:#e6005c;">🎀 Đang tìm "${query}"...</div>`;

        let items = [];
        for (const instance of CONFIG.pipedInstances) {
            try {
                const res = await fetch(`${instance}/search?q=${encodeURIComponent(query)}&filter=videos`);
                if (!res.ok) continue;
                const data = await res.json();
                if (data && Array.isArray(data.items) && data.items.length > 0) {
                    items = data.items;
                    break;
                }
            } catch (_) {}
        }

        const videos = items.filter((v) => v.url && v.url.includes("/watch?v=")).slice(0, 10);
        if (videos.length === 0) {
            resultsEl.innerHTML = `<div style="text-align:center; padding:10px; color:#cc0052;">⚠️ Không tìm thấy video. Bạn có thể dán trực tiếp link YouTube!</div>`;
            return;
        }

        resultsEl.innerHTML = "";
        videos.forEach((video) => {
            const videoId = video.url.split("v=")[1]?.split("&")[0];
            if (!videoId) return;

            const itemDiv = createEl("div", {
                className: "video-item",
                onClick: () => playVideo(videoId)
            }, [
                createEl("img", { src: video.thumbnail || "", alt: "Thumbnail" }),
                createEl("div", {}, [
                    createEl("div", { className: "video-title", text: video.title || "Video YouTube" }),
                    createEl("div", { className: "video-author", text: `🎤 ${video.uploaderName || "YouTube"}` })
                ])
            ]);
            resultsEl.appendChild(itemDiv);
        });
    };

    const handleAction = () => {
        const query = inputEl.value.trim();
        if (!query) return;
        const vidId = extractYouTubeId(query);
        if (vidId) playVideo(vidId);
        else searchVideos(query);
    };

    const presets = [
        { label: "🎀 Kitty", query: "Hello Kitty cute music" },
        { label: "🎵 Lofi", query: "Lofi hip hop chill" },
        { label: "🎧 Nhạc Trẻ", query: "Nhạc trẻ remix hay nhất" }
    ];

    return createEl("div", { className: "card" }, [
        createEl("div", {}, [
            createEl("div", { className: "card-title" }, [createEl("span", { text: "📺 YouTube Mini" })]),
            createEl("div", { className: "yt-controls" }, [
                inputEl,
                createEl("button", { text: "🔍 Tìm", onClick: handleAction })
            ]),
            createEl(
                "div",
                { className: "yt-presets" },
                presets.map((p) => createEl("button", { text: p.label, onClick: () => searchVideos(p.query) }))
            )
        ]),
        createEl("div", { className: "video-wrapper" }, [iframeEl]),
        resultsEl
    ]);
}

// =========================================================================
// 3. BẢN ĐỒ ĐỊNH VỊ CỤC BỘ BẰNG JS
// =========================================================================
function buildMapCard() {
    const mapEl = createEl("div", { id: "map" });
    const statusEl = createEl("div", {
        className: "gps-info",
        id: "gps-status",
        text: "Đang chờ quyền truy cập vị trí từ thiết bị..."
    });

    let map = null;
    let marker = null;
    let circle = null;
    let watchId = null;

    const startTracking = async () => {
        if (!("geolocation" in navigator)) {
            statusEl.textContent = "❌ Trình duyệt không hỗ trợ định vị GPS.";
            return;
        }

        await loadScript(CONFIG.leafletJsUrl);

        if (!map && window.L) {
            map = window.L.map("map").setView(CONFIG.defaultMapCenter, CONFIG.defaultMapZoom);
            window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution: "© OpenStreetMap"
            }).addTo(map);
        }

        statusEl.textContent = "📡 Đang dò tìm tín hiệu GPS...";
        if (watchId !== null) navigator.geolocation.clearWatch(watchId);

        watchId = navigator.geolocation.watchPosition(
            (pos) => {
                const { latitude: lat, longitude: lng, accuracy: rawAcc } = pos.coords;
                const accuracy = Math.round(rawAcc);
                statusEl.innerHTML = `
                    <strong>Vĩ độ:</strong> ${lat.toFixed(6)} | <strong>Kinh độ:</strong> ${lng.toFixed(6)}<br>
                    <strong>Độ chính xác:</strong> ~${accuracy} mét
                `;

                if (!map || !window.L) return;
                map.setView([lat, lng], 16);

                const kittyIcon = window.L.divIcon({
                    html: '<div style="font-size: 26px; filter: drop-shadow(0 2px 3px rgba(0,0,0,0.3));">🎀</div>',
                    className: "custom-kitty-marker",
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                });

                if (marker) {
                    marker.setLatLng([lat, lng]);
                    circle.setLatLng([lat, lng]).setRadius(accuracy);
                } else {
                    marker = window.L.marker([lat, lng], { icon: kittyIcon })
                        .addTo(map)
                        .bindPopup("<b>Bạn đang ở đây!</b>")
                        .openPopup();
                    circle = window.L.circle([lat, lng], {
                        color: "#ff66a3",
                        fillColor: "#ffb3d1",
                        fillOpacity: 0.3,
                        radius: accuracy
                    }).addTo(map);
                }
            },
            () => {
                statusEl.textContent = "⚠️ Không thể lấy vị trí hoặc bạn chưa cấp quyền vị trí trên trình duyệt.";
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );
    };

    startTracking();

    return createEl("div", { className: "card" }, [
        createEl("div", {}, [
            createEl("div", { className: "card-title" }, [
                createEl("span", { text: "📍 Vị Trí Của Tôi" }),
                createEl("span", { className: "privacy-badge", text: "🔒 Riêng tư 100%" })
            ]),
            mapEl
        ]),
        createEl("div", {}, [
            statusEl,
            createEl("div", { className: "gps-actions" }, [
                createEl("button", { text: "🔄 Cập nhật", onClick: startTracking }),
                createEl("span", { style: "font-size: 0.78rem; color: #888;", text: "Chỉ hiển thị cục bộ" })
            ])
        ])
    ]);
}

// =========================================================================
// 4. KITTY AI TẠO & ĐIỀU KHIỂN BẰNG JS
// =========================================================================
function buildAICard() {
    let history = [];

    const keyInput = createEl("input", {
        type: "password",
        id: "gemini-api-key",
        placeholder: "Dán Gemini API Key của bạn...",
        onChange: () => {
            if (keyInput.value.trim()) localStorage.setItem(CONFIG.storageKey, keyInput.value.trim());
        }
    });

    const keyBox = createEl("div", { className: "api-key-box" }, [
        keyInput,
        createEl("button", {
            className: "btn-secondary",
            text: "Xóa Key",
            onClick: () => {
                localStorage.removeItem(CONFIG.storageKey);
                keyInput.value = "";
            }
        })
    ]);

    const chatBox = createEl("div", { className: "chat-box", id: "chat-box" }, [
        createEl("div", {
            className: "msg msg-ai",
            text: "Xin chào! Mình là Kitty AI, bạn cần mình giúp gì hôm nay nào? 🎀"
        })
    ]);

    const promptInput = createEl("input", {
        type: "text",
        id: "ai-input",
        placeholder: "Hỏi AI điều gì đó...",
        onKeypress: (e) => {
            if (e.key === "Enter") sendMessage();
        }
    });

    const sendBtn = createEl("button", { id: "ai-send-btn", text: "Gửi", onClick: () => sendMessage() });
    const statusNote = createEl("div", { className: "ai-note", text: "Đang cấu hình API Key..." });

    if (CONFIG.geminiApiKey && CONFIG.geminiApiKey.trim() !== "") {
        keyInput.value = CONFIG.geminiApiKey.trim();
        keyBox.style.display = "none";
        statusNote.textContent = "✅ Đã gắn sẵn mã API Key trong mã nguồn.";
    } else {
        const saved = localStorage.getItem(CONFIG.storageKey);
        if (saved) keyInput.value = saved;
        statusNote.textContent = "Bạn có thể dán API Key vào code hoặc nhập trực tiếp ở trên.";
    }

    const appendMsg = (text, sender) => {
        const msg = createEl("div", { className: `msg ${sender === "user" ? "msg-user" : "msg-ai"}`, text });
        chatBox.appendChild(msg);
        chatBox.scrollTop = chatBox.scrollHeight;
        return msg;
    };

    const sendMessage = async () => {
        const apiKey =
            CONFIG.geminiApiKey && CONFIG.geminiApiKey.trim() !== ""
                ? CONFIG.geminiApiKey.trim()
                : keyInput.value.trim();
        const prompt = promptInput.value.trim();

        if (!apiKey) {
            alert("Vui lòng nhập Gemini API Key trước nhé!");
            return;
        }
        if (!prompt) return;

        if (keyInput.value.trim()) localStorage.setItem(CONFIG.storageKey, keyInput.value.trim());
        promptInput.value = "";
        appendMsg(prompt, "user");
        history.push({ role: "user", parts: [{ text: prompt }] });

        const loadingEl = appendMsg("🎀 Đang suy nghĩ...", "ai");
        sendBtn.disabled = true;

        try {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${CONFIG.geminiModel}:generateContent?key=${encodeURIComponent(apiKey)}`;
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    systemInstruction: {
                        parts: [{ text: "Bạn là trợ lý AI dễ thương trong giao diện Hello Kitty, trả lời ngắn gọn, thân thiện bằng tiếng Việt." }]
                    },
                    contents: history
                })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error?.message || "Lỗi gọi API");

            const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Mình chưa nhận được phản hồi.";
            loadingEl.textContent = reply;
            history.push({ role: "model", parts: [{ text: reply }] });
        } catch (err) {
            loadingEl.textContent = `⚠️ Lỗi: ${err.message}`;
            history.pop();
        } finally {
            sendBtn.disabled = false;
        }
    };

    return createEl("div", { className: "card" }, [
        createEl("div", {}, [
            createEl("div", { className: "card-title" }, [
                createEl("span", { text: "🤖 Kitty AI" }),
                createEl("button", {
                    className: "btn-secondary",
                    text: "Xóa chat",
                    onClick: () => {
                        history = [];
                        chatBox.innerHTML = '<div class="msg msg-ai">Đã làm mới cuộc trò chuyện! Bạn cần mình giúp gì nào? 🎀</div>';
                    }
                })
            ]),
            keyBox,
            chatBox
        ]),
        createEl("div", {}, [
            createEl("div", { className: "ai-input-row" }, [promptInput, sendBtn]),
            statusNote
        ])
    ]);
}

// =========================================================================
// KHỞI TẠO TOÀN BỘ TRANG WEB BẰNG JAVASCRIPT
// =========================================================================
(function initHelloKittyApp() {
    loadExternalStyles();
    injectStyles();

    const header = createEl("header", {}, [
        createEl("div", { className: "kitty-bow" }),
        createEl("h1", { text: "Hello Kitty Space" }),
        createEl("div", { className: "kitty-bow" })

    ]);

    const mainContainer = createEl("div", { className: "container" }, [
        buildClockCard(),
        buildYouTubeCard(),
        buildMapCard(),
        buildAICard()
    ]);

    document.body.append(header, mainContainer);
})();