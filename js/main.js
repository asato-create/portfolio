/**
 * Webポートフォリオ - メインスクリプト (TOP画像.png & htmlフォルダ完全準拠)
 */

// Formspree お問い合わせフォーム送信先URL
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mgakjjvv";

// 1. 全10作品データ（TOP画像.pngの順序・内容に完全一致）
const WORKS_DATA = [
    {
        id: "matsubagani",
        title: "ECサイト「松葉ガニ」バナー制作",
        client: "「日本海隠岐活魚倶楽部」様",
        category: "バナー制作",
        categoryTag: "ECバナー",
        tools: ["Photoshop", "Illustrator"],
        thumbnail: "assets/images/松葉がに.jpg",
        images: [
            "assets/images/松葉がに.jpg"
        ],
        points: [
            "島根県の企業様で、ブランド商品の松葉ガニを売りたいとのことでバナー制作しました。",
            "ブランド名に負けないよう豪華さを出すため、金色をあしらった市松模様で赤色の背景を選定し、商品画像の松葉ガニは一番大きく目立つように切り抜き配置しました。",
            "絶品のテキストも目立つよう縦に大きく配置し、縦テキストの隠岐松葉ガニと画像の松葉ガニのタグに目が行くようにし、左下の「詳細はコチラ」への導線を意識しました。"
        ]
    },
    {
        id: "osechi",
        title: "ECサイト「おせち」バナー制作",
        client: "「株式会社梅守本店」様",
        category: "バナー制作",
        categoryTag: "ECバナー",
        tools: ["Photoshop", "Illustrator"],
        thumbnail: "assets/images/おせち.jpg",
        images: [
            "assets/images/おせち.jpg",
        ],
        points: [
            "素材にこだわった高級寿しを販売している企業様で、ご年配夫婦の需要が多いことから、落ち着いた感じと高級感を出すため、黒を基調に金と銀をあしらった背景を選定しました。",
            "ご年配の方が年初の特別な日に注文されることが多いことから、読みやすさに配慮して縦書きにし、右から左への導線を意識しました。",
            "可視性を高めるため、おせちのテキストを金色で豪華に目立たせ、テキストと商品画像は可能な限り大きく配置し、細かい商品の説明は省きました。"
        ]
    },
    {
        id: "ocha",
        title: "ECサイト「 信州お茶3種セット 」商品ページ制作",
        client: "「合同会社ゆずすけ」様",
        category: "商品ページ制作",
        categoryTag: "EC商品ページ",
        tools: ["Photoshop", "Illustrator"],
        thumbnail: "assets/images/信州お茶3種セット白抜き.jpg",
        images: [
            "assets/images/信州お茶3種セット白抜き.jpg",
            "assets/images/信州お茶3種セット2.jpg",
            "assets/images/信州お茶3種セット3.jpg",
            "assets/images/信州お茶3種セット4.jpg",
            "assets/images/信州お茶3種セット5.jpg",
            "assets/images/信州お茶3種セット6.jpg",
            "assets/images/信州お茶3種セット7.jpg",
            "assets/images/信州お茶3種セット8.jpg",
            "assets/images/信州お茶3種セット9.jpg",
            "assets/images/信州お茶3種セット10.jpg"
        ],
        points: [
            "地域に根付き貢献をしたいと考えている企業様で、堅実さや真面目さパッケージの抑え目な色使いから、他の配色でぼけないようにするため、商品それぞれに合わせた色1色に抑えました。",
            "提供いただいた画像を使用し、上記のことと商品ページの統一感を出すため、それぞれ同じような配色と構成でまとめました。",
            "テキストは掲載元の商品ページから、商品の概要説明の部分を引用したのと、お茶がお湯と水出し両方で入れられる説明を入れ、どちらでもお飲みいただけることを認識してもらえるようにしました。"
        ]
    },
    {
        id: "kurosatsuma",
        title: "ECサイト「黒さつま鶏おつまみ詰合せ 」商品ページ制作",
        client: "「株式会社真栄ファーム」様",
        category: "商品ページ制作",
        categoryTag: "EC商品ページ",
        tools: ["Photoshop", "Illustrator"],
        thumbnail: "assets/images/黒さつま鶏おつまみセット1-1.jpg",
        images: [
            "assets/images/黒さつま鶏おつまみセット1-1.jpg",
            "assets/images/黒さつま鶏おつまみセット2-1.jpg",
            "assets/images/黒さつま鶏おつまみセット3.jpg",
            "assets/images/黒さつま鶏おつまみセット4.jpg",
            "assets/images/黒さつま鶏おつまみセット5.jpg"
        ],
        points: [
            "黒さつま鶏を生産から加工や販売まで行っている企業様で、鶏だけではなく加工品も売りたいとのことで商品ページを制作しました。",
            "掲載元の色使いが黒色と赤色を基調にしていることから、商品名は黒背景に赤色の差し色を入れ目立つようにし、商品説明のテキストは読みやすいように白文字で配色しました。",
            "代表者様が生産者様で商品の品質が良く、妥協がない生産部分を知ってほしいという意向を汲み、黒さつま鶏の美味しさやこだわりなどの説明も入れ、全体的にぶれない固いタイルのような感じにしました。"
        ]
    },
    {
        id: "takeout",
        title: "ホテル「館内テイクアウトメニュー」ポスター制作",
        client: "ホテルマハイナ 様",
        category: "ポスター制作",
        categoryTag: "館内販促",
        tools: ["Photoshop", "Illustrator"],
        thumbnail: "assets/images/館内テイクアウト商品.jpg",
        images: [
            "assets/images/館内テイクアウト商品.jpg"
        ],
        points: [
            "宿泊時にディナーを利用しないお客様向けに少しでも売上を上げるための施策で、ホテルオリジナルのバーガーとソーキ丼のポスターを制作しました。",
            "「海老 SHINJO 勝つバーガー」「Wソーキ丼」「プレミアムクラフトビール」など、食欲をそそるシズル感ある写真を前面に押し出し、フロント受付時のテイクアウト注文を促進。",
            "価格表記やセット構成（客単1,500円等の客単価設計）を明確にし、注文しやすいレイアウトに配慮しました。"
        ]
    },
    {
        id: "meal_ticket",
        title: "ホテル「ディナーお食事無料招待券」チケット制作",
        client: "ホテルマハイナ 様",
        category: "チケット制作",
        categoryTag: "金券・印刷物",
        tools: ["Photoshop", "Illustrator"],
        thumbnail: "assets/images/お食事無料招待券-表裏.png",
        images: [
            "assets/images/お食事無料招待券-表裏.png"
        ],
        points: [
            "地元リピーター獲得の施策で、宿泊していただいたお客様に配布するため、高級感が出るよう光沢のある厚めの紙に、管理のため連番でナンバリングできるよう印刷会社へ依頼しました。",
            "チケットのサイズは印刷会社の指定があり縦が狭いため構図は２分割にし、画像はイメージで一番豪華な料理を選定し、テキストが見づらくならないようグラデーションを入れ、Webから直接予約をしてもらえるようにQRコードを配置しました。",
            "裏面の注意書きはコストの面から単色にし、ゴム印を押す箇所は他部署で利用しているサイズに合わせて、内容は優先順位の高い順に上から並べました。"
        ]
    },
    {
        id: "signage",
        title: "ホテル「顧客単価向上」デジタルサイネージ制作",
        client: "ホテルマハイナ 様",
        category: "サイネージ制作",
        categoryTag: "デジタルサイネージ",
        tools: ["PowerPoint", "Photoshop", "Illustrator"],
        thumbnail: "assets/images/アップセルサイネージ.jpg",
        images: [
            "assets/images/アップセルサイネージ.mp4"
        ],
        points: [
            "「客室アップグレードのご案内」など、館内滞在中の顧客単価向上（アップセル施策）を図るためのデジタルサイネージを制作しました。",
            "ホテルの落ち着いた格式と高級感ある雰囲気に合わせて、深いロイヤルブルーをベースに上品な波のモチーフをあしらい、視認性と訴求力を両立。",
            "エレベーターやロビーでの短時間の視認でも内容が瞬時に伝わるよう、シンプルかつ洗練されたコピーワークで構成しました。"
        ]
    },
    {
        id: "kakigori",
        title: "ホテル「ぜんざい&かき氷」ポスター制作",
        client: "ホテルマハイナ「カラハイ」様",
        category: "ポスター制作",
        categoryTag: "館内販促",
        tools: ["Photoshop", "Illustrator"],
        thumbnail: "assets/images/202307カラハイぜんざいかき氷_page-0001.jpg",
        images: [
            "assets/images/202307カラハイぜんざいかき氷_page-0001.jpg"
        ],
        points: [
            "毎月変わるホテルのバー（カラハイ）の施策で、エレベーターに貼るA3サイズのポスターを制作しました。",
            "夕方から営業ということもあり、日が陰っていく感じとバーが明るく営業している対比を意識して制作しました。",
            "紙媒体で渡すこともあるためSNSへ移動しやすいようにQRコードを配置し、構図はオブジェクトを傾けBBQから最優秀賞に目が行くよう黄金比の導線を意識し素材を配置しました。",
            "画像はカメラマン立ち合いのもと撮影し、シズル感と涼しげな沖縄らしさを最大限に引き出しました。"
        ]
    },
    {
        id: "wedding",
        title: "ホテル「披露宴」横断幕制作",
        client: "ホテル宴会部 様",
        category: "横断幕制作",
        categoryTag: "会場装飾",
        tools: ["Photoshop", "Illustrator"],
        thumbnail: "assets/images/202402寿太志・静香ご結婚おめでとうございます横幕.jpg",
        images: [
            "assets/images/202402寿太志・静香ご結婚おめでとうございます横幕.jpg"
        ],
        points: [
            "ホテルの披露宴会場のメインステージに掲示する横断幕（「寿 太志＆静香 ご結婚おめでとうございます」）を制作しました。",
            "お祝いの席を華やかに彩る桜と花束のグラフィックをあしらい、格式ある「寿」の文字と新郎新婦のお名前を堂々とレイアウト。",
            "遠くの来賓席や会場の照明環境でもくっきりと映えるよう、文字の輪郭・シャドウ・コントラストを緻密に調整しました。"
        ]
    },
    {
        id: "grad",
        title: "デザイン学校「卒業課題」Webサイト制作",
        client: "デザイン学校 卒業制作",
        category: "Webサイト制作 & 企画提案",
        categoryTag: "企画・Web制作",
        tools: ["HTML5", "CSS3", "JavaScript", "Photoshop", "Illustrator"],
        thumbnail: "assets/images/卒業課題制作Webポートフォリオ2.jpg",
        images: [
            "assets/images/卒業課題制作Webポートフォリオ2.jpg",
            "assets/images/dai1kadai.jpg",
            "assets/images/dai2kadai1-1.jpg",
            "assets/images/dai2kadai2.jpg",
            "assets/images/dai2kadai3.jpg",
            "assets/images/dai2kadai4.jpg",
            "assets/images/dai2kadai5.jpg",
            "assets/images/dai2kadai6.jpg",
            "assets/images/dai2kadai7.jpg",
            "assets/images/dai2kadai8.jpg",
            "assets/images/dai2kadai9.jpg",
            "assets/images/dai3kadai2.jpg",
            "assets/images/dai3kadai3.jpg",
            "assets/images/dai3kadai4.jpg",
            "assets/images/dai3kadai5.jpg",
            "assets/images/dai3kadai6.jpg",
            "assets/images/dai3kadai7.jpg",
            "assets/images/dai3kadai8.jpg"
        ],
        points: [
            "【第一課題：婚活＆いなべ市ブランディング企画】（制作期間2週間）結婚・婚活イベントといなべ市を結びつけ地域活性化を図る提案。「恋愛成就パワースポット巡り」を企画し、宇賀渓の滝を背景に黄金比構図でチラシをデザイン。",
            "【第二課題：おひさま石けん パッケージ＆リーフレット】（制作期間2週間）5F分析・3C分析・STP分析・4P分析および定量調査に基づきポジショニング。障害者授産品のイメージを刷新するインパクトあるパッケージ＆リーフレットを低コストで提案。",
            "【第三課題：いなべ市地域活性化商品開発】（制作期間2週間）「縁むすび＝塩おむすび」「食べられるお守り」として商品化。上を向いて食べる作法を考案し、恵方巻のような儀式的な体験価値を付加。"
        ]
    }
];

// 2. DOM生成と初期化
let currentWorkIndex = 0;
let currentImageIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
    renderWorksGrid();
    setupModals();
    setupRouting();
    setupImageSliderEvents();
    setupMobileNavigation();
});

// 作品グリッドレンダリング（TOP画像.pngの2カラムグリッドを生成）
function renderWorksGrid() {
    const gridContainer = document.getElementById("works-grid");
    if (!gridContainer) return;

    gridContainer.innerHTML = "";

    WORKS_DATA.forEach((work, index) => {
        const card = document.createElement("div");
        card.className = "work-card";
        card.setAttribute("data-index", index);
        card.setAttribute("data-id", work.id);
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.setAttribute("aria-label", `${work.title} の詳細を見る`);

        card.innerHTML = `
            <div class="work-image-wrap">
                <img src="${work.thumbnail}" alt="${work.title}" class="work-thumbnail" loading="lazy" onerror="handleImageError(this, '${work.title}')">
                <div class="work-overlay-hint">
                    <span class="overlay-pill">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                        詳細を見る
                    </span>
                </div>
            </div>
            <div class="work-caption-wrap">
                <span class="work-title-link">${work.title}</span>
                <div class="work-meta-sub">
                    <span class="work-tag">${work.categoryTag}</span>
                    <span>${work.client}</span>
                </div>
            </div>
        `;

        card.addEventListener("click", () => openWorkModal(index));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openWorkModal(index);
            }
        });

        gridContainer.appendChild(card);
    });
}

// 画像読み込みエラー時のフォールバック処理
function handleImageError(imgElem, title) {
    console.warn(`Image failed to load: ${imgElem.src}`);
    imgElem.style.display = "none";
    const parent = imgElem.parentElement;
    if (parent) {
        parent.style.backgroundColor = "#e2e8f0";
        parent.innerHTML = `
            <div style="text-align:center; padding: 20px; color: #64748b;">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 8px;">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
                <p style="font-size:0.85rem; font-weight:600;">${title}</p>
            </div>
        `;
    }
}

// 動画ファイル判定
function isVideoUrl(url) {
    if (!url || typeof url !== "string") return false;
    return /\.(mp4|webm|ogg|mov)$/i.test(url.split("?")[0]);
}

// 作品詳細モーダルのメディア（画像 / 動画）表示制御
function displayWorkMedia(src, alt = "") {
    const heroImg = document.getElementById("work-modal-hero-image");
    const heroVideo = document.getElementById("work-modal-hero-video");
    const heroWrap = document.getElementById("work-modal-hero-wrap");

    if (isVideoUrl(src)) {
        if (heroImg) heroImg.style.display = "none";
        if (heroVideo) {
            heroVideo.style.display = "block";
            heroVideo.src = src;
            heroVideo.load();
            heroVideo.play().catch(() => {});
        }
        if (heroWrap) heroWrap.title = "動画プレビュー";
    } else {
        if (heroVideo) {
            heroVideo.pause();
            heroVideo.style.display = "none";
            heroVideo.src = "";
        }
        if (heroImg) {
            heroImg.style.display = "block";
            heroImg.src = src;
            heroImg.alt = alt;
        }
        if (heroWrap) heroWrap.title = "クリックで画像を拡大表示";
    }
}

// 3. 作品詳細モーダル
function openWorkModal(index) {
    currentWorkIndex = index;
    const work = WORKS_DATA[index];
    if (!work) return;

    currentImageIndex = 0;

    const modalTitle = document.getElementById("work-modal-title");
    const galleryStrip = document.getElementById("work-modal-gallery");
    const clientVal = document.getElementById("work-modal-client");
    const categoryVal = document.getElementById("work-modal-category");
    const toolsVal = document.getElementById("work-modal-tools");
    const pointsList = document.getElementById("work-modal-points");

    if (modalTitle) modalTitle.textContent = work.title;
    if (clientVal) clientVal.textContent = work.client;
    if (categoryVal) categoryVal.textContent = work.category;

    // ツールバッジ
    if (toolsVal) {
        toolsVal.innerHTML = work.tools.map(t => `<span class="tool-badge">${t}</span>`).join("");
    }

    // 制作ポイント箇条書き
    if (pointsList) {
        pointsList.innerHTML = work.points.map(p => `<li class="detail-point-item">${p}</li>`).join("");
    }

    // メインメディア（画像 / 動画）
    const initialSrc = (work.images && work.images[0]) || work.thumbnail;
    displayWorkMedia(initialSrc, `${work.title} - 1/${work.images ? work.images.length : 1}`);

    // 矢印ボタンとカウンターの表示制御
    const hasMultipleImages = work.images && work.images.length > 1;
    const arrowPrev = document.getElementById("img-arrow-prev");
    const arrowNext = document.getElementById("img-arrow-next");
    const counterBadge = document.getElementById("img-counter-badge");
    const lbArrowPrev = document.getElementById("lightbox-arrow-prev");
    const lbArrowNext = document.getElementById("lightbox-arrow-next");
    const lbBadge = document.getElementById("lightbox-counter-badge");

    if (arrowPrev) arrowPrev.style.display = hasMultipleImages ? "flex" : "none";
    if (arrowNext) arrowNext.style.display = hasMultipleImages ? "flex" : "none";
    if (counterBadge) {
        counterBadge.style.display = hasMultipleImages ? "block" : "none";
        counterBadge.textContent = `1 / ${work.images.length}`;
    }
    if (lbArrowPrev) lbArrowPrev.style.display = hasMultipleImages ? "flex" : "none";
    if (lbArrowNext) lbArrowNext.style.display = hasMultipleImages ? "flex" : "none";
    if (lbBadge) {
        lbBadge.style.display = hasMultipleImages ? "block" : "none";
        lbBadge.textContent = `1 / ${work.images.length}`;
    }

    // 複数画像ギャラリーサムネイル
    if (galleryStrip) {
        if (hasMultipleImages) {
            galleryStrip.style.display = "flex";
            galleryStrip.innerHTML = work.images.map((src, imgIdx) => {
                const isVideo = isVideoUrl(src);
                const thumbSrc = isVideo ? (work.thumbnail || src) : src;
                return `
                <div class="gallery-thumb-item ${imgIdx === 0 ? 'active' : ''}" data-index="${imgIdx}">
                    <img src="${thumbSrc}" alt="${work.title} - ${imgIdx + 1}" loading="lazy">
                    ${isVideo ? `
                    <span class="gallery-video-indicator" title="動画">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                    </span>` : ''}
                </div>
            `;}).join("");

            galleryStrip.querySelectorAll(".gallery-thumb-item").forEach(item => {
                item.addEventListener("click", () => {
                    const imgIdx = parseInt(item.getAttribute("data-index"), 10);
                    switchWorkImage(imgIdx);
                });
            });
        } else {
            galleryStrip.style.display = "none";
        }
    }

    // 前後作品ボタン制御
    const prevBtn = document.getElementById("work-modal-prev");
    const nextBtn = document.getElementById("work-modal-next");
    if (prevBtn) {
        prevBtn.style.visibility = index > 0 ? "visible" : "hidden";
    }
    if (nextBtn) {
        nextBtn.style.visibility = index < WORKS_DATA.length - 1 ? "visible" : "hidden";
    }

    openModal("work-modal");
    history.replaceState(null, "", `#work-${work.id}`);
}

// メディア（画像 / 動画）の切り替え処理
function switchWorkImage(imgIndex) {
    const work = WORKS_DATA[currentWorkIndex];
    if (!work || !work.images || !work.images[imgIndex]) return;

    currentImageIndex = imgIndex;
    const currentSrc = work.images[imgIndex];
    const currentAlt = `${work.title} - ${imgIndex + 1}/${work.images.length}`;

    displayWorkMedia(currentSrc, currentAlt);

    // カウンターバッジ更新
    const counterBadge = document.getElementById("img-counter-badge");
    if (counterBadge) {
        counterBadge.textContent = `${imgIndex + 1} / ${work.images.length}`;
    }

    // ライトボックス表示中ならライトボックスも連動更新
    const lbModal = document.getElementById("lightbox-modal");
    if (lbModal && lbModal.classList.contains("active")) {
        displayLightboxMedia(currentSrc, currentAlt);
        const lbBadge = document.getElementById("lightbox-counter-badge");
        if (lbBadge) {
            lbBadge.textContent = `${imgIndex + 1} / ${work.images.length}`;
        }
    }

    // サムネイルのアクティブ状態更新 & スクロール位置調整
    const thumbs = document.querySelectorAll("#work-modal-gallery .gallery-thumb-item");
    thumbs.forEach((th, idx) => {
        const isActive = idx === imgIndex;
        th.classList.toggle("active", isActive);
        if (isActive) {
            th.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
    });
}

// 前の画像へ
function prevWorkImage(e) {
    if (e) {
        e.stopPropagation();
        e.preventDefault();
    }
    const work = WORKS_DATA[currentWorkIndex];
    if (!work || !work.images || work.images.length <= 1) return;
    const nextIdx = (currentImageIndex - 1 + work.images.length) % work.images.length;
    switchWorkImage(nextIdx);
}

// 次の画像へ
function nextWorkImage(e) {
    if (e) {
        e.stopPropagation();
        e.preventDefault();
    }
    const work = WORKS_DATA[currentWorkIndex];
    if (!work || !work.images || work.images.length <= 1) return;
    const nextIdx = (currentImageIndex + 1) % work.images.length;
    switchWorkImage(nextIdx);
}

function prevWork() {
    if (currentWorkIndex > 0) {
        openWorkModal(currentWorkIndex - 1);
    }
}

function nextWork() {
    if (currentWorkIndex < WORKS_DATA.length - 1) {
        openWorkModal(currentWorkIndex + 1);
    }
}

// 4. モーダル基本操作
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    if (modalId === "contact-modal") {
        const statusEl = document.getElementById("contact-status");
        if (statusEl) {
            statusEl.className = "form-status hidden";
            statusEl.textContent = "";
        }
    }

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("lock-scroll");
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    if (modalId === "work-modal") {
        const heroVideo = document.getElementById("work-modal-hero-video");
        if (heroVideo) {
            heroVideo.pause();
            heroVideo.src = "";
        }
    }

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lock-scroll");

    // ハッシュをクリア
    if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
    }
}

function closeAllModals() {
    const heroVideo = document.getElementById("work-modal-hero-video");
    if (heroVideo) {
        heroVideo.pause();
        heroVideo.src = "";
    }
    document.querySelectorAll(".modal-overlay").forEach(m => {
        m.classList.remove("active");
        m.setAttribute("aria-hidden", "true");
    });
    closeLightbox();
    document.body.classList.remove("lock-scroll");
    if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
    }
}

// ライトボックス内のメディア（画像 / 動画）表示制御
function displayLightboxMedia(src, alt = "") {
    const lbImg = document.getElementById("lightbox-image");
    const lbVideo = document.getElementById("lightbox-video");

    if (isVideoUrl(src)) {
        if (lbImg) lbImg.style.display = "none";
        if (lbVideo) {
            lbVideo.style.display = "block";
            lbVideo.src = src;
            lbVideo.load();
            lbVideo.play().catch(() => {});
        }
    } else {
        if (lbVideo) {
            lbVideo.pause();
            lbVideo.style.display = "none";
            lbVideo.src = "";
        }
        if (lbImg) {
            lbImg.style.display = "block";
            lbImg.src = src;
            lbImg.alt = alt;
        }
    }
}

// ライトボックス（メディアフルスクリーン拡大）
function openLightbox(src, alt = "") {
    const lb = document.getElementById("lightbox-modal");
    const lbBadge = document.getElementById("lightbox-counter-badge");
    const lbArrowPrev = document.getElementById("lightbox-arrow-prev");
    const lbArrowNext = document.getElementById("lightbox-arrow-next");

    if (!lb) return;
    displayLightboxMedia(src, alt);

    const work = WORKS_DATA[currentWorkIndex];
    const hasMultiple = work && work.images && work.images.length > 1;

    if (lbBadge) {
        lbBadge.style.display = hasMultiple ? "block" : "none";
        lbBadge.textContent = `${currentImageIndex + 1} / ${work.images.length}`;
    }
    if (lbArrowPrev) lbArrowPrev.style.display = hasMultiple ? "flex" : "none";
    if (lbArrowNext) lbArrowNext.style.display = hasMultiple ? "flex" : "none";

    lb.classList.add("active");
}

function closeLightbox() {
    const lb = document.getElementById("lightbox-modal");
    const lbVideo = document.getElementById("lightbox-video");
    if (lbVideo) {
        lbVideo.pause();
        lbVideo.src = "";
    }
    if (lb) lb.classList.remove("active");
}

// 5. 画像スライダー操作イベント（矢印クリック、マウスホイール、キーボード、スワイプ）
function setupImageSliderEvents() {
    // 矢印ボタンクリック
    const arrowPrev = document.getElementById("img-arrow-prev");
    const arrowNext = document.getElementById("img-arrow-next");
    if (arrowPrev) arrowPrev.addEventListener("click", prevWorkImage);
    if (arrowNext) arrowNext.addEventListener("click", nextWorkImage);

    // ライトボックス内矢印
    const lbArrowPrev = document.getElementById("lightbox-arrow-prev");
    const lbArrowNext = document.getElementById("lightbox-arrow-next");
    if (lbArrowPrev) lbArrowPrev.addEventListener("click", prevWorkImage);
    if (lbArrowNext) lbArrowNext.addEventListener("click", nextWorkImage);

    // 画像エリア上でのホイールスクロールで前後の画像へ切り替え
    const heroImgWrap = document.getElementById("work-modal-hero-wrap");
    if (heroImgWrap) {
        let isThrottled = false;
        heroImgWrap.addEventListener("wheel", (e) => {
            const work = WORKS_DATA[currentWorkIndex];
            if (!work || !work.images || work.images.length <= 1) return;

            e.preventDefault();
            if (isThrottled) return;
            isThrottled = true;

            if (e.deltaY > 0 || e.deltaX > 0) {
                nextWorkImage();
            } else if (e.deltaY < 0 || e.deltaX < 0) {
                prevWorkImage();
            }

            setTimeout(() => { isThrottled = false; }, 200);
        }, { passive: false });

        // タッチスワイプ操作（スマートフォン・タブレット向け）
        let touchStartX = 0;
        let touchEndX = 0;
        heroImgWrap.addEventListener("touchstart", (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        heroImgWrap.addEventListener("touchend", (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const work = WORKS_DATA[currentWorkIndex];
            if (!work || !work.images || work.images.length <= 1) return;

            const threshold = 40;
            if (touchEndX < touchStartX - threshold) {
                nextWorkImage(); // 左スワイプ -> 次の画像
            } else if (touchEndX > touchStartX + threshold) {
                prevWorkImage(); // 右スワイプ -> 前の画像
            }
        }
    }

    // キーボードの左右キー（ArrowLeft / ArrowRight）で画像を前後に切り替え
    window.addEventListener("keydown", (e) => {
        const workModal = document.getElementById("work-modal");
        const lbModal = document.getElementById("lightbox-modal");
        const isModalOpen = (workModal && workModal.classList.contains("active")) ||
            (lbModal && lbModal.classList.contains("active"));

        if (!isModalOpen) return;

        if (e.key === "ArrowLeft") {
            e.preventDefault();
            prevWorkImage();
        } else if (e.key === "ArrowRight") {
            e.preventDefault();
            nextWorkImage();
        }
    });
}

// 6. 各種モーダルイベント設定
function setupModals() {
    // 閉じるボタン
    document.querySelectorAll("[data-close-modal]").forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-close-modal");
            if (targetId) closeModal(targetId);
            else closeAllModals();
        });
    });

    // モーダル外側クリックで閉じる
    document.querySelectorAll(".modal-overlay").forEach(overlay => {
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) {
                closeModal(overlay.id);
            }
        });
    });

    // ESCキーで閉じる
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeAllModals();
        }
    });

    // ナビゲーションリンク
    const aboutLink = document.getElementById("nav-about-link");
    if (aboutLink) {
        aboutLink.addEventListener("click", (e) => {
            e.preventDefault();
            closeMobileMenu();
            openModal("about-modal");
            history.replaceState(null, "", "#about");
        });
    }

    const contactLink = document.getElementById("nav-contact-link");
    if (contactLink) {
        contactLink.addEventListener("click", (e) => {
            e.preventDefault();
            closeMobileMenu();
            openModal("contact-modal");
            history.replaceState(null, "", "#contact");
        });
    }

    const privacyLink = document.getElementById("nav-privacy-link");
    if (privacyLink) {
        privacyLink.addEventListener("click", (e) => {
            e.preventDefault();
            closeMobileMenu();
            openModal("privacy-modal");
            history.replaceState(null, "", "#privacy");
        });
    }

    // 前後作品ボタン
    const prevBtn = document.getElementById("work-modal-prev");
    const nextBtn = document.getElementById("work-modal-next");
    if (prevBtn) prevBtn.addEventListener("click", prevWork);
    if (nextBtn) nextBtn.addEventListener("click", nextWork);

    // ヒーロー画像クリックでライトボックス（画像自体をクリックした時のみ）
    const heroImg = document.getElementById("work-modal-hero-image");
    if (heroImg) {
        heroImg.addEventListener("click", (e) => {
            e.stopPropagation();
            if (heroImg.src) {
                openLightbox(heroImg.src, heroImg.alt);
            }
        });
    }

    // お問い合わせフォーム送信
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", handleContactSubmit);
    }
}

// お問い合わせステータス表示ヘルパー
function setContactStatus(type, message) {
    const statusEl = document.getElementById("contact-status");
    if (!statusEl) return;
    statusEl.className = `form-status ${type}`;
    statusEl.textContent = message;
}

// お問い合わせフォーム処理 (Formspree 経由で直接送信)
async function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();
    const gotchaEl = document.getElementById("contact-gotcha");

    // スパム対策（ハニーポットに入力がある場合は中断）
    if (gotchaEl && gotchaEl.value) {
        return;
    }

    // Formspree エンドポイント未設定チェック
    if (!FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
        setContactStatus(
            "error",
            "送信先が未設定です。js/main.js の FORMSPREE_ENDPOINT に Formspree のフォームURLを設定してください。"
        );
        return;
    }

    const submitBtn = document.getElementById("contact-submit-btn");
    const submitText = document.getElementById("contact-submit-text");
    const statusEl = document.getElementById("contact-status");

    if (statusEl) {
        statusEl.className = "form-status hidden";
        statusEl.textContent = "";
    }
    if (submitBtn) submitBtn.disabled = true;
    if (submitText) submitText.textContent = "送信中...";

    try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                _replyto: email,
                _subject: subject || "Webポートフォリオからのお問い合わせ",
                message
            })
        });

        const result = await response.json().catch(() => ({}));

        if (response.ok) {
            setContactStatus(
                "success",
                `${name} 様、お問い合わせありがとうございます。メールを送信しました。`
            );
            form.reset();
        } else {
            const errorDetail = Array.isArray(result.errors)
                ? result.errors.map(err => err.message).join(" / ")
                : "";
            setContactStatus(
                "error",
                errorDetail
                    ? `送信に失敗しました: ${errorDetail}`
                    : "送信に失敗しました。入力内容をご確認の上、再度お試しください。"
            );
        }
    } catch (error) {
        console.error("Formspree submit error:", error);
        const fileProtocolHint = window.location.protocol === "file:"
            ? "（ローカルファイルを直接開いている場合は送信できないため、Webサーバー経由でお試しください）"
            : "";
        setContactStatus(
            "error",
            `通信エラーが発生し送信できませんでした。時間をおいて再度お試しください。${fileProtocolHint}`
        );
    } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitText) submitText.textContent = "送信する";
    }
}

// 7. URLハッシュによるルーティング
function setupRouting() {
    function handleHash() {
        const hash = window.location.hash;
        if (!hash) return;

        if (hash === "#about") {
            openModal("about-modal");
        } else if (hash === "#contact") {
            openModal("contact-modal");
        } else if (hash === "#privacy") {
            openModal("privacy-modal");
        } else if (hash.startsWith("#work-")) {
            const workId = hash.replace("#work-", "");
            const workIndex = WORKS_DATA.findIndex(w => w.id === workId);
            if (workIndex !== -1) {
                openWorkModal(workIndex);
            }
        }
    }

    window.addEventListener("hashchange", handleHash);
    handleHash();
}

// 8. モバイル用ハンバーガーメニュー開閉制御
function toggleMobileMenu() {
    const nav = document.getElementById("primary-nav");
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const backdrop = document.getElementById("nav-backdrop");

    if (!nav || !toggleBtn) return;

    const isOpen = nav.classList.contains("is-open");
    if (isOpen) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

function openMobileMenu() {
    const nav = document.getElementById("primary-nav");
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const backdrop = document.getElementById("nav-backdrop");

    if (nav) nav.classList.add("is-open");
    if (toggleBtn) {
        toggleBtn.classList.add("is-active");
        toggleBtn.setAttribute("aria-expanded", "true");
    }
    if (backdrop) backdrop.classList.add("is-open");
}

function closeMobileMenu() {
    const nav = document.getElementById("primary-nav");
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const backdrop = document.getElementById("nav-backdrop");

    if (nav) nav.classList.remove("is-open");
    if (toggleBtn) {
        toggleBtn.classList.remove("is-active");
        toggleBtn.setAttribute("aria-expanded", "false");
    }
    if (backdrop) backdrop.classList.remove("is-open");
}

function setupMobileNavigation() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const backdrop = document.getElementById("nav-backdrop");
    const lockBtn = document.getElementById("lock-site-btn");

    if (toggleBtn) {
        toggleBtn.addEventListener("click", toggleMobileMenu);
    }

    if (backdrop) {
        backdrop.addEventListener("click", closeMobileMenu);
    }

    if (lockBtn) {
        lockBtn.addEventListener("click", () => {
            closeMobileMenu();
        });
    }

    // 画面幅がリサイズされて768pxを超えたらメニューを閉じる
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });

    // ESCキーで閉じる
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeMobileMenu();
        }
    });
}
