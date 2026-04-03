class GenerationWidget {
    constructor(config) {
        this.config = config;
    }

    renderStyles() {
        if (!this.config.theme) return '';

        const globalTimelineWidth = this.config.theme?.timelineWidth || '800px';
        const bgOpacity = this.config.theme?.backgroundOverlayOpacity !== undefined
            ? this.config.theme.backgroundOverlayOpacity
            : 0.8;

        const glowLevel = this.config.theme?.textGlowIntensity !== undefined
            ? this.config.theme.textGlowIntensity
            : 5;

        const g1 = Math.round(glowLevel * 2);
        const g2 = Math.round(glowLevel * 4);
        const g3 = Math.round(glowLevel * 6);
        const a1 = Math.min(1, glowLevel / 5 * 0.9).toFixed(2);
        const a2 = Math.min(1, glowLevel / 5 * 0.7).toFixed(2);
        const a3 = Math.min(1, glowLevel / 5 * 0.5).toFixed(2);
        const heroH1Glow = glowLevel === 0
            ? 'none'
            : `0 0 ${g1}px rgba(255,255,255,${a1}), 0 0 ${g2}px rgba(255,255,255,${a2}), 0 0 ${g3}px rgba(255,255,255,${a3})`;

        return `
            <style>
                .gen-hero {
                    height: 100vh;
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    overflow: hidden;
                    background: url('${this.config.backgroundUrl}') ${this.config.theme?.backgroundPosition || 'center'} / cover no-repeat !important;
                }
                .gen-hero::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: rgba(0, 0, 0, ${bgOpacity});
                    z-index: 1;
                }
                .gen-hero .hero-text {
                    position: relative;
                    z-index: 2;
                    text-align: center;
                    max-width: 900px;
                    padding: 2rem;
                }
                .gen-hero h1 {
                    font-size: 5rem;
                    text-shadow: ${heroH1Glow};
                    margin-bottom: 1rem;
                }
                .gen-hero p {
                    font-size: 1.5rem;
                    color: #fff;
                    text-shadow: ${heroH1Glow};
                }
                .content-section {
                    background-color: var(--primary-color);
                    padding: 4rem 5%;
                }
                .about-gen {
                    max-width: 800px;
                    margin: 0 auto 5rem auto;
                    text-align: center;
                    padding: 2.5rem;
                    background: var(--glass-bg);
                    border: 1px solid var(--glass-border);
                    border-radius: 16px;
                    box-shadow: var(--glass-shadow);
                }
                [data-theme="dark-nav"] .about-gen {
                    background: rgba(11, 15, 25, 0.6);
                }
                .about-gen h2 {
                    font-size: 2.5rem;
                    margin-bottom: 1.5rem;
                    color: var(--text-primary);
                }
                .about-gen p {
                    font-size: 1.2rem;
                    color: var(--text-secondary);
                    line-height: 1.8;
                }
                
                .timeline {
                    max-width: ${globalTimelineWidth} !important;
                    margin: 0 auto;
                    position: relative;
                }
                .timeline::before {
                    content: '';
                    position: absolute;
                    width: 4px;
                    background: var(--glass-border);
                    top: 0; bottom: 0; left: 50%;
                    transform: translateX(-50%);
                    border-radius: 4px;
                }
                .timeline-content.custom-width {
                    width: var(--custom-width);
                    max-width: 100%;
                }
                .timeline-item {
                    margin-bottom: 4rem;
                    position: relative;
                    width: 50%;
                }
                .timeline-item.left { left: 0; padding-right: 40px; }
                .timeline-item.right { left: 50%; padding-left: 40px; }
                
                .timeline-item::after {
                    content: '';
                    position: absolute;
                    width: 20px; height: 20px;
                    background: var(--accent-color);
                    border: 4px solid var(--primary-color);
                    border-radius: 50%;
                    top: 20px;
                    box-shadow: 0 0 10px var(--accent-color);
                }
                .timeline-item.left::after { right: -10px; }
                .timeline-item.right::after { left: -10px; }
                
                .timeline-content {
                    padding: 2rem;
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.05);
                    border-radius: 16px;
                    transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
                }
                [data-theme="dark-nav"] .timeline-content {
                    background: rgba(11, 15, 25, 0.6);
                }
                .timeline-content:hover {
                    transform: translateY(-6px);
                    box-shadow: 0 12px 30px rgba(0,0,0,0.35);
                    border-color: var(--accent-color);
                }
                .timeline-content h3 { font-size: 1.5rem; margin-bottom: 10px; color: var(--accent-color); }
                .timeline-content p { color: var(--text-secondary); line-height: 1.6; }
                
                a.timeline-link-card {
                    display: block;
                    text-decoration: none;
                    color: inherit;
                }
                a.timeline-link-card .timeline-url-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    margin-top: 15px;
                    font-size: 0.9rem;
                    color: var(--accent-color);
                    font-weight: 600;
                    padding: 6px 12px;
                    background: rgba(255,255,255,0.05);
                    border-radius: 8px;
                    transition: background 0.2s;
                }
                a.timeline-link-card:hover .timeline-url-badge {
                    background: rgba(255,255,255,0.1);
                }

                @media screen and (max-width: 768px) {
                    .timeline::before { left: 20px; }
                    .timeline-item { width: 100%; padding-left: 50px !important; padding-right: 0 !important; left: 0 !important; }
                    .timeline-item::after { left: 10px !important; }
                    .timeline-content.custom-width { width: 100% !important; }
                }
            </style>
        `;
    }

    renderNavbar() {
        return `
            <!-- Settings Modal Injection (In case gen page configures settings independently) -->
            <div id="settings-modal" class="settings-modal">
                <div class="settings-content">
                    <div class="settings-header">
                        <h3 data-i18n="settings.title">Cài Đặt Hiển Thị</h3>
                        <button id="close-settings" class="close-btn">&times;</button>
                    </div>
                    <div class="setting-group">
                        <label for="setting-theme" data-i18n="settings.theme">Giao Diện Navbar</label>
                        <select id="setting-theme">
                            <option value="light" data-i18n="settings.theme.light">Sáng (White)</option>
                            <option value="dark" data-i18n="settings.theme.dark">Tối (Dark Nav)</option>
                        </select>
                    </div>
                    <div class="setting-group">
                        <label for="setting-accent" data-i18n="settings.accent">Màu Chủ Đạo</label>
                        <input type="color" id="setting-accent" value="#e58d97">
                    </div>
                </div>
            </div>

            <nav id="navbar" class="glass-panel">
                <a href="index.html" class="logo">
                    <img src="${this.config.logoUrl}" alt="BOGAMIS Logo">
                    <span>BOGAMIS</span>
                </a>
                <ul class="nav-links">
                    <li><a href="index.html" data-i18n="nav.home">Trang Chủ</a></li>
                    <li><a href="about-us.html" data-i18n="nav.about">Về Chúng Tôi</a></li>
                    <li class="nav-item dropdown">
                        <a href="index.html#generations"><span data-i18n="nav.generations">Các Thế Hệ</span> ▾</a>
                        <ul class="dropdown-menu">
                            <li><a href="gen9.html">Gen 9</a></li>
                            <li><a href="gen8.html">Gen 8</a></li>
                            <li><a href="gen7.html">Gen 7</a></li>
                            <li><a href="gen6.html">Gen 6</a></li>
                            <li><a href="gen5.html">Gen 5</a></li>
                            <li><a href="gen4.html">Gen 4</a></li>
                            <li><a href="gen3.html">Gen 3</a></li>
                            <li><a href="gen2.html">Gen 2</a></li>
                            <li><a href="gen.html">Gen 1</a></li>
                        </ul>
                    </li>
                </ul>
                <div class="nav-actions">
                    <button id="lang-switch-btn" class="lang-switch">🇻🇳 VI</button>
                    <button id="settings-btn" class="icon-btn" title="Settings">⚙️</button>
                    <a href="index.html#generations" class="btn" style="padding: 0.6rem 1.4rem;" data-i18n="nav.donate">Hỗ trợ</a>
                </div>
            </nav>
        `;
    }

    renderHero() {
        return `
            <header class="gen-hero">
                <div class="hero-text">
                    <h1 class="text-gradient reveal">${this.config.generationName}</h1>
                    <p class="reveal" style="transition-delay: 0.2s;">${this.config.term}</p>
                </div>
            </header>
        `;
    }

    renderAbout() {
        if (!this.config.about) return '';
        return `
            <section id="about" class="about-gen reveal">
                <h2>${this.config.about.title}</h2>
                <p>${this.config.about.content}</p>
            </section>
        `;
    }

    renderTimeline() {
        if (!this.config.timeline || this.config.timeline.length === 0) return '';

        const timelineItems = this.config.timeline.map((item, index) => {
            const position = index % 2 === 0 ? 'left' : 'right';
            const delay = 0.1;

            let imageHtml = '';
            const images = item.imageUrls || (item.imageUrl ? [item.imageUrl] : []);

            if (images.length > 0) {
                const userFlexStyle = item.imageOptions?.containerStyle || '';
                const userImgStyle = item.imageOptions?.imageStyle || 'width: 100%; height: auto; border-radius: 8px; margin-top: 15px;';

                let containerStyle = userFlexStyle || (images.length > 1 ? 'display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-top: 15px;' : 'margin-top: 15px;');

                const imgElements = images.map(url =>
                    `<img src="${url}" alt="Hoạt động" style="${userImgStyle}">`
                ).join('');

                imageHtml = `<div style="${containerStyle}">${imgElements}</div>`;
            }

            let contentClass = 'timeline-content';
            let widthStyle = '';
            if (item.imageOptions?.contentWidth) {
                contentClass += ' custom-width';
                widthStyle = `--custom-width: ${item.imageOptions.contentWidth};`;
            }

            const cardInner = `
                <div class="${contentClass}" style="${widthStyle}">
                    <h3>${item.title}</h3>
                    <p style="white-space: pre-wrap;">${item.description}</p>
                    ${imageHtml}
                    ${item.url ? `
                    <span class="timeline-url-badge">
                        <span data-i18n="widget.readmore">Xem thêm</span> ➔
                    </span>` : ''}
                </div>
            `;

            const cardHtml = item.url
                ? `<a class="timeline-link-card" href="${item.url}" target="_blank" rel="noopener noreferrer">${cardInner}</a>`
                : cardInner;

            return `
                <div class="timeline-item ${position} reveal" style="transition-delay: ${delay}s;">
                    ${cardHtml}
                </div>
            `;
        }).join('');

        return `
            <h2 class="text-gradient reveal" style="text-align: center; font-size: 2.5rem; margin-bottom: 3rem;" data-i18n="widget.highlight">Các hoạt động qua các gen của chúng tôi</h2>
            <div class="timeline">
                ${timelineItems}
            </div>
        `;
    }

    renderFooter() {
        return `
    <footer class="site-footer">
        <div class="footer-grid reveal">
            <div class="footer-col">
                <a href="index.html" class="footer-logo">
                    <img src="${this.config.logoUrl || '../assets/582696048_1406053244853117_580742030979732830_n.jpg'}" alt="Logo">
                    <span>BOGAMIS</span>
                </a>
                <p class="footer-desc" data-i18n="footer.desc">BOGAMIS là câu lạc bộ với hơn 9 năm hoạt động, mang đến môi trường giao lưu, sáng tạo và phát triển kỹ năng cho các bạn trẻ.</p>
            </div>
            <div class="footer-col">
                <h4 data-i18n="footer.links">Liên kết</h4>
                <ul>
                    <li><a href="about-us.html" data-i18n="nav.about">Về Chúng Tôi</a></li>
                    <li><a href="index.html#generations" data-i18n="nav.generations">Các Thế Hệ</a></li>
                    <li><a href="#" data-i18n="footer.blog">Blog</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4 data-i18n="footer.contact">Liên hệ</h4>
                <div class="footer-contact">
                    <p><strong>Địa chỉ:</strong> Đà Nẵng, Việt Nam</p>
                    <p><strong>Email:</strong> contact@bogamis.example.com</p>
                </div>
            </div>
            <div class="footer-col">
                <h4 data-i18n="footer.social">Kết nối cùng BOGAMIS</h4>
                <div class="social-icons">
                    <a href="#">FB</a>
                    <a href="#">IG</a>
                    <a href="#">YT</a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <div class="copyright">Copyright © 2026 BOGAMIS. All Rights Reserved.</div>
            <div class="footer-bottom-links">
                <a href="#" data-i18n="footer.terms">Điều khoản</a>
                <a href="#" data-i18n="footer.privacy">Bảo mật</a>
            </div>
        </div>
    </footer>
        `;
    }

    mount(containerId) {
        document.head.insertAdjacentHTML('beforeend', this.renderStyles());
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = `
            ${this.renderNavbar()}
            ${this.renderHero()}
            <main class="content-section">
                ${this.renderAbout()}
                ${this.renderTimeline()}
            </main>
            ${this.renderFooter()}
        `;

        // If translations logic holds in script.js, re-run it
        if (typeof updateTranslations === 'function') {
            updateTranslations();
        }

        // Hook up settings logic that was re-rendered dynamically
        setTimeout(() => {
            const btnSettings = document.getElementById('settings-btn');
            const modalSettings = document.getElementById('settings-modal');
            const btnCloseSettings = document.getElementById('close-settings');
            const langBtn = document.getElementById('lang-switch-btn');
            
            if (langBtn && typeof toggleLanguage === 'function') {
                langBtn.addEventListener('click', toggleLanguage);
            }

            if (btnSettings && modalSettings) {
                btnSettings.addEventListener('click', (e) => { e.preventDefault(); modalSettings.style.display = 'flex'; });
            }
            if (btnCloseSettings && modalSettings) {
                btnCloseSettings.addEventListener('click', () => { modalSettings.style.display = 'none'; });
            }
            if (modalSettings) {
                modalSettings.addEventListener('click', (e) => { if (e.target === modalSettings) modalSettings.style.display = 'none'; });
            }
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && modalSettings && modalSettings.style.display === 'flex') modalSettings.style.display = 'none';
            });

            // Gen hero entrance animation
            if (typeof anime !== 'undefined' && anime.animate) {
                anime.animate('.gen-hero h1, .gen-hero p', {
                    translateY: [50, 0], opacity: [0, 1],
                    delay: anime.stagger(120, { start: 300 }),
                    duration: 900, ease: 'outCubic'
                });
            }
            
            const themeSelect = document.getElementById('setting-theme');
            if(themeSelect && typeof applyTheme === 'function') {
                themeSelect.value = localStorage.getItem('siteTheme') || 'light';
                themeSelect.addEventListener('change', (e) => { localStorage.setItem('siteTheme', e.target.value); applyTheme(e.target.value); });
            }
            
            const accentInput = document.getElementById('setting-accent');
            if (accentInput && typeof applyAccent === 'function') {
                accentInput.value = localStorage.getItem('siteAccent') || '#2b5cff';
                accentInput.addEventListener('input', (e) => { localStorage.setItem('siteAccent', e.target.value); applyAccent(e.target.value); });
            }

            // Font size (gen pages)
            const fontsizeInput = document.getElementById('setting-fontsize');
            const fontsizeValue = document.getElementById('fontsize-value');
            if (fontsizeInput) {
                const savedSize = localStorage.getItem('siteFontSize') || '100';
                fontsizeInput.value = savedSize;
                if (fontsizeValue) fontsizeValue.textContent = savedSize + '%';
                document.documentElement.style.fontSize = savedSize + '%';
                fontsizeInput.addEventListener('input', (e) => {
                    localStorage.setItem('siteFontSize', e.target.value);
                    if (fontsizeValue) fontsizeValue.textContent = e.target.value + '%';
                    document.documentElement.style.fontSize = e.target.value + '%';
                });
            }

            // Restore scroll animations for new elements
            if(window.siteObserver) {
                document.querySelectorAll('.reveal').forEach(el => window.siteObserver.observe(el));
            }
        }, 100);
    }
}
