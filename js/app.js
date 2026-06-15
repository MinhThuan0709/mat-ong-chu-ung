// --- ROUTING SYSTEM (SPA) ---
const sections = {
    '#home': 'section-home',
    '#story': 'section-story',
    '#traceability': 'section-traceability',
    '#compliance': 'section-compliance',
    '#gallery': 'section-gallery',
    '#products': 'section-products'
};

const sectionTitles = {
    '#home': 'Mật Ong Chú Ưng Hưng Yên - 100% Nguyên Chất',
    '#story': 'Câu Chuyện Thương Hiệu | Mật Ong Chú Ưng',
    '#traceability': 'Truy Xuất Nguồn Gốc | Mật Ong Chú Ưng',
    '#compliance': 'Quy Trình & Tuân Thủ | Mật Ong Chú Ưng',
    '#gallery': 'Thư Viện Ảnh & Video | Mật Ong Chú Ưng',
    '#products': 'Sản Phẩm Mật Ong Hưng Yên | Chú Ưng'
};

function router() {
    const hash = window.location.hash || '#home';
    
    // Hide all tab contents
    Object.values(sections).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
    });
    
    // Show active section with fade transition
    const activeSectionId = sections[hash] || 'section-home';
    const activeSection = document.getElementById(activeSectionId);
    if (activeSection) {
        activeSection.classList.remove('hidden');
        activeSection.style.opacity = '0';
        activeSection.style.transform = 'translateY(8px)';
        requestAnimationFrame(() => {
            activeSection.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            activeSection.style.opacity = '1';
            activeSection.style.transform = 'translateY(0)';
        });
        window.scrollTo({ top: 0, behavior: 'instant' });
    }
    
    // Update page title dynamically
    document.title = sectionTitles[hash] || sectionTitles['#home'];
    
    // Update mobile breadcrumb text dynamically
    const mobileBreadcrumb = document.getElementById('mobile-breadcrumb');
    if (mobileBreadcrumb) {
        const tabNames = {
            '#home': 'Trang Chủ',
            '#story': 'Câu Chuyện',
            '#traceability': 'Truy Xuất',
            '#compliance': 'Quy Trình',
            '#gallery': 'Thư Viện',
            '#products': 'Sản Phẩm'
        };
        mobileBreadcrumb.textContent = tabNames[hash] || 'Trang Chủ';
    }
    
    // Update active states on Desktop Header Navigation links
    const indicator = document.getElementById('nav-indicator');
    let activeLink = null;
    
    document.querySelectorAll('header nav a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === hash) {
            link.className = "text-primary dark:text-primary-fixed-dim font-bold pb-1 transition-all relative";
            activeLink = link;
        } else {
            link.className = "text-on-surface-variant dark:text-surface-container-highest hover:text-primary dark:hover:text-primary-fixed-dim transition-colors duration-200 pb-1 relative";
        }
    });
    
    if (indicator && activeLink) {
        setTimeout(() => {
            indicator.style.left = activeLink.offsetLeft + 'px';
            indicator.style.width = activeLink.offsetWidth + 'px';
        }, 50);
    }

    // Update active states on Mobile Dropdown links
    document.querySelectorAll('#mobile-menu nav a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === hash) {
            link.classList.add('text-primary');
            link.classList.remove('text-on-surface-variant');
        } else {
            link.classList.remove('text-primary');
            link.classList.add('text-on-surface-variant');
        }
    });

    // Stop story simulated audio if leaving story tab
    if (hash !== '#story' && typeof isStoryAudioPlaying !== 'undefined' && isStoryAudioPlaying) {
        toggleSimulatedAudio();
    }

    // Close mobile menu on hash transition
    document.getElementById('mobile-menu').classList.add('hidden');
    const menuIcon = document.getElementById('menu-icon');
    if (menuIcon) menuIcon.textContent = 'menu';
}

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);


// --- MOBILE MENU TOGGLE ---
document.addEventListener('DOMContentLoaded', () => {
    const btnMobileMenu = document.getElementById('btn-mobile-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');

    if (btnMobileMenu && mobileMenu) {
        btnMobileMenu.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                menuIcon.textContent = 'close';
            } else {
                mobileMenu.classList.add('hidden');
                menuIcon.textContent = 'menu';
            }
        });
    }
});


// --- DARK / LIGHT MODE TOGGLER ---
document.addEventListener('DOMContentLoaded', () => {
    const btnDarkMode = document.getElementById('btn-dark-mode');
    const htmlEl = document.documentElement;

    // Check saved mode or default to light
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        htmlEl.classList.add('dark');
        htmlEl.classList.remove('light');
        updateDarkModeIcon(true);
    } else {
        htmlEl.classList.add('light');
        htmlEl.classList.remove('dark');
        updateDarkModeIcon(false);
    }

    if (btnDarkMode) {
        btnDarkMode.addEventListener('click', () => {
            const isDark = htmlEl.classList.contains('dark');
            if (isDark) {
                htmlEl.classList.remove('dark');
                htmlEl.classList.add('light');
                localStorage.setItem('theme', 'light');
                updateDarkModeIcon(false);
            } else {
                htmlEl.classList.add('dark');
                htmlEl.classList.remove('light');
                localStorage.setItem('theme', 'dark');
                updateDarkModeIcon(true);
            }
        });
    }

    function updateDarkModeIcon(isDark) {
        const iconEl = document.getElementById('dark-mode-icon');
        if (iconEl) {
            iconEl.textContent = isDark ? 'light_mode' : 'dark_mode';
        }
    }
});


// --- INTERACTIVE APIARY SVG MAP ---
const apiaryDatabase = {
    'ham-tu': {
        name: 'Vườn ong liên kết Hàm Tử',
        farmer: 'Hộ liên kết nông nghiệp Hàm Tử',
        experience: '32 năm kinh nghiệm (Từ 1993)',
        size: '5.2 Hécta',
        hiveCount: 'Hơn 20',
        type: 'Mật ong hoa nhãn cổ thụ hạng A',
        desc: 'Nằm ở trung tâm vùng bồi phù sa sông Hồng, vườn cây nhãn lồng Hàm Tử được chăm sóc hoàn toàn hữu cơ. Nguồn hoa sạch tạo nên chất mật vàng óng đặc trưng.',
        img: './assets/images/z7934911151732_4596fb2e7ccbda272ca95195555cbe18.jpg'
    },
    'dong-ket': {
        name: 'Hợp tác xã nông nghiệp Đông Kết',
        farmer: 'Các hộ xã viên liên kết Chú Ưng',
        experience: '32 năm kinh nghiệm kỹ thuật',
        size: '10.5 Hécta',
        hiveCount: 'Hơn 20',
        type: 'Mật chín vít nắp sáp đạt chuẩn VietGAP',
        desc: 'Áp dụng đồng bộ quy trình chăn nuôi tốt VietGAP. Đàn ong được cách ly nghiêm ngặt khỏi nguồn ô nhiễm và thuốc BVTV, thu hoạch bằng máy ly tâm inox chuyên dụng.',
        img: './assets/images/z7934925855756_b6fc1c24d7b94b57e239d005e736d75f.jpg'
    },
    'trung-tam': {
        name: 'Trại ong trung tâm Chú Ưng',
        farmer: 'Chú Nguyễn Văn Ưng (Beekeeper sáng lập)',
        experience: '32 năm chăn ong (Từ 1993)',
        size: '2.5 Hécta',
        hiveCount: 'Hơn 20',
        type: 'Nhân giống ong và tinh chế mật thượng hạng',
        desc: 'Là trại ong hạt nhân nơi Chú Ưng trực tiếp nghiên cứu lai tạo giống ong nội địa khỏe mạnh, hướng dẫn kỹ thuật quay mật chín tự nhiên cho bà con xã viên nông hộ.',
        img: './assets/images/z7934929452430_4e17b69d29332b14592c3ef2c80ed211.jpg'
    }
};

function selectApiary(id) {
    const data = apiaryDatabase[id];
    if (!data) return;

    // Highlight active pin inside map SVG
    document.querySelectorAll('.map-pin').forEach(pin => {
        pin.setAttribute('fill', '#f2a900'); // reset gold
    });
    const activePin = document.getElementById('pin-' + id);
    if (activePin) {
        activePin.setAttribute('fill', '#9a4600'); // active amber
    }

    // Populate details card
    document.getElementById('map-detail-title').textContent = data.name;
    document.getElementById('map-detail-farmer').textContent = data.farmer;
    document.getElementById('map-detail-exp').textContent = data.experience;
    document.getElementById('map-detail-size').textContent = data.size;
    document.getElementById('map-detail-hives').textContent = data.hiveCount + ' đàn ong';
    document.getElementById('map-detail-type').textContent = data.type;
    document.getElementById('map-detail-desc').textContent = data.desc;
    document.getElementById('map-detail-img').src = data.img;

    // Show details card
    document.getElementById('map-detail-card').classList.remove('hidden');
}


// --- TRACEABILITY SIMULATOR ---
const batchDatabase = {
    'HY-2024-01': {
        badge: 'Cao Cấp',
        productName: 'Mật Ong Hoa Nhãn Cao Cấp Chú Ưng (Hũ 500ml)',
        packDate: '14/06/2026',
        rating: 'Hạng Thượng Hạng',
        journey: {
            origin: 'Xã Hàm Tử, Khoái Châu, Hưng Yên (Vườn nhãn hộ ông Nguyễn Văn Hùng & bà Trần Thị Mai)',
            harvest: 'Quay ly tâm từ ngày 05/04/2024 đến 15/04/2024. Tiết trời khô ráo, nhiệt độ trung bình 29°C.',
            lab: 'Chứng thư kiểm định số QA-2024-HY01, đạt tất cả các chỉ tiêu hóa lý xuất sắc.',
            pack: 'Đóng chai thủy tinh vô trùng tự động tại xưởng chiết của cơ sở Chú Ưng (HSD: 24 Tháng kể từ NSX).',
            dist: 'Vận chuyển đến đại lý phân phối chính hãng kèm nhãn QR truy xuất chống giả.'
        },
        analysis: {
            moisture: { val: '18.5%', pct: 92.5 }, 
            reducing: { val: '68.2%', pct: 85.2 }, 
            sucrose: { val: '2.1%', pct: 42.0 },   
            hmf: { val: '12 mg/kg', pct: 30.0 },     
            diastase: '9.5 Schade Units (Yêu cầu TCVN &ge; 8)'
        }
    },
    'HY-2024-02': {
        badge: 'Tiêu Chuẩn',
        productName: 'Mật Ong Hoa Nhãn Tiêu Chuẩn Chú Ưng (Hũ 350ml)',
        packDate: '14/06/2026',
        rating: 'Hạng A (High Quality)',
        journey: {
            origin: 'Xã Đông Kết, Khoái Châu, Hưng Yên (Hợp tác xã nông nghiệp Đông Kết)',
            harvest: 'Thu hoạch từ ngày 20/04/2024 đến 30/04/2024. Gió nhẹ, nắng dịu mát.',
            lab: 'Chứng thư kiểm định chất lượng số QA-2024-HY02, bảo đảm đầy đủ enzym có lợi.',
            pack: 'Hũ thủy tinh được sấy diệt khuẩn hơi nước trước khi chiết rót định lượng (HSD: 24 Tháng kể từ NSX).',
            dist: 'Xuất kho và niêm phong nắp chai bằng tem chống hàng giả QR Code.'
        },
        analysis: {
            moisture: { val: '19.1%', pct: 95.5 }, 
            reducing: { val: '66.5%', pct: 83.1 }, 
            sucrose: { val: '2.4%', pct: 48.0 }, 
            hmf: { val: '14 mg/kg', pct: 35.0 }, 
            diastase: '8.8 Schade Units (Yêu cầu TCVN &ge; 8)'
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const inputBatch = document.getElementById('input-batch');
    const btnTraceSearch = document.getElementById('btn-trace-search');
    const traceResults = document.getElementById('trace-results');
    const traceError = document.getElementById('trace-error');

    if (btnTraceSearch) {
        btnTraceSearch.addEventListener('click', () => {
            const rawCode = inputBatch.value.trim().toUpperCase();
            if (!rawCode) return;

            if (batchDatabase[rawCode]) {
                const data = batchDatabase[rawCode];
                
                // Show results, hide error
                traceResults.classList.remove('hidden');
                traceError.classList.add('hidden');
                
                // Populate text details
                document.getElementById('res-badge').textContent = data.badge;
                document.getElementById('res-batch-id').textContent = 'Lô hàng: ' + rawCode;
                document.getElementById('res-product-name').textContent = data.productName;
                document.getElementById('res-pack-date').textContent = data.packDate;
                document.getElementById('res-quality-rating').textContent = data.rating;
                
                // Journey
                document.getElementById('res-journey-origin').textContent = data.journey.origin;
                document.getElementById('res-journey-harvest').textContent = data.journey.harvest;
                document.getElementById('res-journey-lab').textContent = data.journey.lab;
                document.getElementById('res-journey-pack').textContent = data.journey.pack;
                document.getElementById('res-journey-dist').textContent = data.journey.dist;
                
                // Analysis values
                document.getElementById('res-val-moisture').textContent = data.analysis.moisture.val;
                document.getElementById('res-val-reducing').textContent = data.analysis.reducing.val;
                document.getElementById('res-val-sucrose').textContent = data.analysis.sucrose.val;
                document.getElementById('res-val-hmf').textContent = data.analysis.hmf.val;
                document.getElementById('res-val-diastase').innerHTML = data.analysis.diastase;
                
                // Bars widths
                document.getElementById('res-bar-moisture').style.width = data.analysis.moisture.pct + '%';
                document.getElementById('res-bar-reducing').style.width = data.analysis.reducing.pct + '%';
                document.getElementById('res-bar-sucrose').style.width = data.analysis.sucrose.pct + '%';
                document.getElementById('res-bar-hmf').style.width = data.analysis.hmf.pct + '%';

                // Scroll smoothly to results
                traceResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                // Hide results, show error
                traceResults.classList.add('hidden');
                traceError.classList.remove('hidden');
                
                traceError.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }
});

function selectDemoBatch(code) {
    const inputBatch = document.getElementById('input-batch');
    const btnTraceSearch = document.getElementById('btn-trace-search');
    if (inputBatch && btnTraceSearch) {
        inputBatch.value = code;
        btnTraceSearch.click();
    }
}


// --- SIMULATED QR CAMERA SCANNER ---
function openQRScanner() {
    const modal = document.getElementById('qr-scanner-modal');
    const statusText = document.getElementById('qr-scanner-status');
    if (modal) {
        modal.classList.remove('hidden');
        statusText.innerHTML = `<span class="inline-block w-2.5 h-2.5 rounded-full bg-secondary animate-ping mr-2"></span>Đang mở kết nối camera cảm biến...`;
        
        // Simulating search after 2.5s scan
        setTimeout(() => {
            statusText.textContent = "Đang nhận diện mã QR trên vỏ chai...";
            setTimeout(() => {
                // Choose random batch
                const codes = ['HY-2024-01', 'HY-2024-02'];
                const selectedCode = codes[Math.floor(Math.random() * codes.length)];
                
                // Put code in input and search
                const inputBatch = document.getElementById('input-batch');
                if (inputBatch) inputBatch.value = selectedCode;
                
                // Beep sound simulation (using browser Audio Context if supported)
                playScanBeep();
                
                closeQRScanner();
                
                // Trigger search
                const btnTraceSearch = document.getElementById('btn-trace-search');
                if (btnTraceSearch) btnTraceSearch.click();
                
                showToast("Quét thành công! Đang hiển thị kết quả Lô: " + selectedCode);
            }, 1200);
        }, 1500);
    }
}

function closeQRScanner() {
    const modal = document.getElementById('qr-scanner-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function playScanBeep() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, audioCtx.currentTime); // Beep frequency 1.2kHz
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15); // Beep duration 150ms
    } catch (e) {
        // Fallback silently if Web Audio API not supported
    }
}

// Simple Toast Notification
function showToast(message) {
    // Check if toast container exists, else create it
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = "fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none";
        container.setAttribute('aria-live', 'polite');
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = "bg-primary text-on-primary font-semibold text-xs px-5 py-3 rounded honey-shadow flex items-center gap-2 transform translate-y-10 opacity-0 transition-all duration-300 pointer-events-auto border border-outline-variant/30";
    toast.innerHTML = `
        <span class="material-symbols-outlined text-sm fill-icon text-secondary">check_circle</span>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.classList.remove('translate-y-10', 'opacity-0');
    }, 10);
    
    // Slide out and destroy
    setTimeout(() => {
        toast.classList.add('translate-y-10', 'opacity-0');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3500);
}


// --- COMPLIANCE ACCORDION --- (primary declaration below at gallery section)


// --- MEDIA GALLERY LIGHTBOX WITH SLIDESHOW (MANIFEST DRIVEN) ---
const allMediaList = [
  {
    "id": "video_7934508879278",
    "type": "video",
    "src": "./assets/videos/7934508879278.mp4",
    "poster": "./assets/images/z7934929439183_c470f9f01af5c1f009fcfce50949a4e2.jpg",
    "title": "Quy trình khai thác mật ong ly tâm",
    "description": "Ghi hình thực tế quy trình quay mật chín bằng máy quay ly tâm inox 304 hợp vệ sinh.",
    "tags": [
      "harvest"
    ],
    "section": "gallery",
    "featured": true,
    "order": 1
  },
  {
    "id": "video_7934519431933",
    "type": "video",
    "src": "./assets/videos/7934519431933.mp4",
    "poster": "./assets/images/z7934929452430_4e17b69d29332b14592c3ef2c80ed211.jpg",
    "title": "Đàn ong thợ lấy mật hoa nhãn",
    "description": "Thước phim cận cảnh hàng ngàn chú ong thợ chăm chỉ đi kiếm mật ngọt từ hoa nhãn Hưng Yên.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": true,
    "order": 2
  },
  {
    "id": "video_7934523474522",
    "type": "video",
    "src": "./assets/videos/7934523474522.mp4",
    "poster": "./assets/images/z7934929439224_70f6afc5e1d7544336ce67500ebb7239.jpg",
    "title": "Quy trình lọc mật ong tự nhiên",
    "description": "Mật ong thô sau khi quay được dẫn qua hệ thống lưới lọc siêu mịn lắng cặn cơ học.",
    "tags": [
      "harvest"
    ],
    "section": "gallery",
    "featured": true,
    "order": 3
  },
  {
    "id": "video_7934580167481",
    "type": "video",
    "src": "./assets/videos/7934580167481.mp4",
    "poster": "./assets/images/z7934925863518_814bf559f90930aacb3be1aa6af32566.jpg",
    "title": "Cắt nắp sáp mật chín",
    "description": "Thao tác gạt sáp vít nắp sáp bằng dao chuyên dụng trước khi đưa cầu ong vào máy quay mật.",
    "tags": [
      "harvest"
    ],
    "section": "gallery",
    "featured": true,
    "order": 4
  },
  {
    "id": "video_7934926523391",
    "type": "video",
    "src": "./assets/videos/7934926523391.mp4",
    "poster": "./assets/images/z7934925905971_47b9c49ceebb23a8d199795d7de908ce.jpg",
    "title": "Ong mật bám trên bề mặt cầu sáp",
    "description": "Tư liệu thực tế ghi lại hoạt động thường nhật của đàn ong mật trong thùng nuôi.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": false,
    "order": 5
  },
  {
    "id": "video_7934930368912",
    "type": "video",
    "src": "./assets/videos/7934930368912.mp4",
    "poster": "./assets/images/z7934925855756_b6fc1c24d7b94b57e239d005e736d75f.jpg",
    "title": "Chú Ưng kiểm tra cầu ong mật",
    "description": "Người nuôi ong trực tiếp nhấc cầu kiểm tra lượng mật chín và tình hình nhộng ong.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": true,
    "order": 6
  },
  {
    "id": "video_7934930421037",
    "type": "video",
    "src": "./assets/videos/7934930421037.mp4",
    "poster": "./assets/images/z7934925863648_0e498de68546dde0b9497545d501eb25.jpg",
    "title": "Chăm sóc cầu ong chín lồng nhãn",
    "description": "Tư liệu kiểm tra sức khỏe tổ ong thụ phấn dưới bóng mát tán cây nhãn lồng.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": false,
    "order": 7
  },
  {
    "id": "video_7934931792591",
    "type": "video",
    "src": "./assets/videos/7934931792591.mp4",
    "poster": "./assets/images/z7934580349842_7eb8d1ac5337375cf54455c99053134a.jpg",
    "title": "Đóng gói và dán tem truy xuất nguồn gốc",
    "description": "Công đoạn đóng chai thủy tinh vô trùng khép kín và dán tem chống hàng giả QR Code.",
    "tags": [
      "product"
    ],
    "section": "gallery",
    "featured": true,
    "order": 8
  },
  {
    "id": "video_7934932369284",
    "type": "video",
    "src": "./assets/videos/7934932369284.mp4",
    "poster": "./assets/images/z7934929452309_661d016f7326323944e4e7c6092414b4.jpg",
    "title": "Đàn ong thợ lấy mật nhãn Hưng Yên",
    "description": "Hoạt động lấy mật nhãn của ong thợ vào những ngày thời tiết ấm áp nhiều nắng.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": false,
    "order": 9
  },
  {
    "id": "video_7934933813574",
    "type": "video",
    "src": "./assets/videos/7934933813574.mp4",
    "poster": "./assets/images/z7934929440485_76e91373594de70c3f753f08b91b9a31.jpg",
    "title": "Dòng mật ong nhãn chín rót sánh mịn",
    "description": "Video thực tế kiểm nghiệm độ sánh đặc, thơm dịu nguyên chất của giọt mật Chú Ưng.",
    "tags": [
      "product"
    ],
    "section": "gallery",
    "featured": true,
    "order": 10
  },
  {
    "id": "video_7934953418773",
    "type": "video",
    "src": "./assets/videos/7934953418773.mp4",
    "poster": "./assets/images/z7934929517957_ed39e35611563a868d4a6b2cfa159e5d.jpg",
    "title": "Kiểm tra tổ ong thụ phấn hoa nhãn",
    "description": "Video tư liệu công đoạn nhấc cầu ong thăm khám sức khỏe tổ ong đắp sáp.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": false,
    "order": 11
  },
  {
    "id": "image_ai_beekeeper",
    "type": "image",
    "src": "./assets/images/ai_beekeeper.png",
    "title": "Minh họa: Vườn ong Chú Ưng Hưng Yên",
    "description": "Hình ảnh minh họa nghệ thuật về nghề nuôi ong truyền thống Hưng Yên bên tán nhãn xanh.",
    "tags": [
      "beekeeper"
    ],
    "section": "story",
    "featured": true,
    "is_ai": true,
    "order": 12
  },
  {
    "id": "image_ai_hero",
    "type": "image",
    "src": "./assets/images/ai_hero.png",
    "title": "Minh họa: Giọt mật nhãn rực rỡ",
    "description": "Hình ảnh minh họa nghệ thuật thể hiện dòng mật ong nhãn lồng vàng tươi rói bên hoa nhãn xuân.",
    "tags": [
      "product"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": true,
    "order": 13
  },
  {
    "id": "image_ai_premium_gift",
    "type": "image",
    "src": "./assets/images/ai_premium_gift.png",
    "title": "Minh họa: Combo hộp quà tặng sức khỏe",
    "description": "Hình ảnh thiết kế minh họa cho bộ sản phẩm hộp quà tặng sang trọng Mật Ong Chú Ưng.",
    "tags": [
      "product"
    ],
    "section": "product",
    "featured": true,
    "is_ai": true,
    "order": 14
  },
  {
    "id": "image_z7934505371694_279f881ebd3a9408422ca1aaa6c747bd",
    "type": "image",
    "src": "./assets/images/z7934505371694_279f881ebd3a9408422ca1aaa6c747bd.jpg",
    "title": "Kiểm tra trọng lượng hũ mật 500ml",
    "description": "Đóng chai định lượng và kiểm soát chất lượng kỹ càng hũ mật nhãn cao cấp Chú Ưng.",
    "tags": [
      "product"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 15
  },
  {
    "id": "image_z7934580344535_6bf190a18e4fd13114821c679960ce88",
    "type": "image",
    "src": "./assets/images/z7934580344535_6bf190a18e4fd13114821c679960ce88.jpg",
    "title": "Mẫu hũ thủy tinh tiêu chuẩn 350ml",
    "description": "Sản phẩm mật ong hoa nhãn Chú Ưng hũ thủy tinh lục giác dán tem niêm phong đẹp mắt.",
    "tags": [
      "product"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 16
  },
  {
    "id": "image_z7934580349842_7eb8d1ac5337375cf54455c99053134a",
    "type": "image",
    "src": "./assets/images/z7934580349842_7eb8d1ac5337375cf54455c99053134a.jpg",
    "title": "Trưng bày sản phẩm Mật Ong Chú Ưng",
    "description": "Combo chai 500ml và hũ 350ml mật ong hoa nhãn Hưng Yên nguyên chất sang trọng.",
    "tags": [
      "product"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 17
  },
  {
    "id": "image_z7934911151732_4596fb2e7ccbda272ca95195555cbe18",
    "type": "image",
    "src": "./assets/images/z7934911151732_4596fb2e7ccbda272ca95195555cbe18.jpg",
    "title": "Chai mật ong thủy tinh tròn 500ml",
    "description": "Sản phẩm đóng chai 500ml tiện lợi cho gia đình sử dụng pha chế hàng ngày.",
    "tags": [
      "product"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 18
  },
  {
    "id": "image_z7934925853295_599d12fd680daf5db0946e17c28079e3",
    "type": "image",
    "src": "./assets/images/z7934925853295_599d12fd680daf5db0946e17c28079e3.jpg",
    "title": "Mật ong nhãn Chú Ưng đóng chai thủy tinh",
    "description": "Bộ chai thủy tinh mật ong hoa nhãn hoàn thiện nhãn niêm phong QR truy xuất nguồn gốc.",
    "tags": [
      "product"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 19
  },
  {
    "id": "image_z7934925855756_b6fc1c24d7b94b57e239d005e736d75f",
    "type": "image",
    "src": "./assets/images/z7934925855756_b6fc1c24d7b94b57e239d005e736d75f.jpg",
    "title": "Vườn ong liên kết Đông Kết, Khoái Châu",
    "description": "Trại ong chăn thả dưới bóng râm tán cây nhãn cổ thụ bạt ngàn Hưng Yên.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 20
  },
  {
    "id": "image_z7934925855866_25a21e39c84f2031a37b9b676f598385",
    "type": "image",
    "src": "./assets/images/z7934925855866_25a21e39c84f2031a37b9b676f598385.jpg",
    "title": "Thao tác gạt nắp sáp cầu ong mật",
    "description": "Kỹ thuật cắt nắp sáp vít kín để mật thoát ra khi đưa vào quay ly tâm.",
    "tags": [
      "harvest"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 21
  },
  {
    "id": "image_z7934925855887_a3a33da5a8e30775d0c897fc526a36e4",
    "type": "image",
    "src": "./assets/images/z7934925855887_a3a33da5a8e30775d0c897fc526a36e4.jpg",
    "title": "Cầu mật chín sáp vít nắp đều đặn",
    "description": "Bánh tổ sáp đắp mật chín vàng ruộm căng tròn mật chất lượng cao.",
    "tags": [
      "honeycomb"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 22
  },
  {
    "id": "image_z7934925863518_814bf559f90930aacb3be1aa6af32566",
    "type": "image",
    "src": "./assets/images/z7934925863518_814bf559f90930aacb3be1aa6af32566.jpg",
    "title": "Dao cắt nắp sáp bồn ly tâm",
    "description": "Cận cảnh công đoạn dùng dao khía cắt nắp sáp cầu ong mật trước khi đưa vào bồn quay.",
    "tags": [
      "harvest"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 23
  },
  {
    "id": "image_z7934925863613_3aed77ccbd753bf06a1a26852bf9d0ac",
    "type": "image",
    "src": "./assets/images/z7934925863613_3aed77ccbd753bf06a1a26852bf9d0ac.jpg",
    "title": "Cận cảnh bề mặt bánh tổ ong chín sáp",
    "description": "Cầu ong đầy ắp mật chín ngọt đã vít nắp hoàn toàn đạt chất lượng VietGAP.",
    "tags": [
      "honeycomb"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 24
  },
  {
    "id": "image_z7934925863648_0e498de68546dde0b9497545d501eb25",
    "type": "image",
    "src": "./assets/images/z7934925863648_0e498de68546dde0b9497545d501eb25.jpg",
    "title": "Nhật ký mùa mật: Nâng cầu ong chín",
    "description": "Cầu mật thực tế thu hoạch chính mùa hoa nhãn lồng Khoái Châu.",
    "tags": [
      "honeycomb"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 25
  },
  {
    "id": "image_z7934925894470_eaec20b4a8ddf658eda6c25f188b9167",
    "type": "image",
    "src": "./assets/images/z7934925894470_eaec20b4a8ddf658eda6c25f188b9167.jpg",
    "title": "Hình ảnh thực tế z7934925894470_eaec20b4a8ddf658eda6c25f188b9167",
    "description": "Hình ảnh thực tế sinh động từ cơ sở sản xuất mật ong Chú Ưng tại Hưng Yên.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": false,
    "is_ai": false,
    "order": 26
  },
  {
    "id": "image_z7934925894500_6e076aad627847913ef7d341cd6143e3",
    "type": "image",
    "src": "./assets/images/z7934925894500_6e076aad627847913ef7d341cd6143e3.jpg",
    "title": "Các tầng cầu mật xếp ngăn nắp",
    "description": "Cầu sáp mật xếp gọn gàng trong khay để di chuyển tới vị trí máy quay mật.",
    "tags": [
      "honeycomb"
    ],
    "section": "gallery",
    "featured": false,
    "is_ai": false,
    "order": 27
  },
  {
    "id": "image_z7934925894535_da087fe772e8008f83707d54a7a73b6b",
    "type": "image",
    "src": "./assets/images/z7934925894535_da087fe772e8008f83707d54a7a73b6b.jpg",
    "title": "Nhiều cầu mật sẵn sàng để quay ly tâm",
    "description": "Thành phẩm cầu sáp căng mật thu gom về từ các tổ ong liên kết Hàm Tử.",
    "tags": [
      "harvest"
    ],
    "section": "gallery",
    "featured": false,
    "is_ai": false,
    "order": 28
  },
  {
    "id": "image_z7934925894598_203b034dbd98ab2e96f8dc7cfee1186c",
    "type": "image",
    "src": "./assets/images/z7934925894598_203b034dbd98ab2e96f8dc7cfee1186c.jpg",
    "title": "Khay xếp dọc các cầu mật chín hoa nhãn",
    "description": "Cầu sáp mật hoa nhãn xếp dựng dọc chuẩn bị đưa vào công đoạn lọc thô.",
    "tags": [
      "honeycomb"
    ],
    "section": "gallery",
    "featured": false,
    "is_ai": false,
    "order": 29
  },
  {
    "id": "image_z7934925896987_982d33394f9c903e4f9e28fa7a130fd5",
    "type": "image",
    "src": "./assets/images/z7934925896987_982d33394f9c903e4f9e28fa7a130fd5.jpg",
    "title": "Các cầu mật nhãn chín vàng ươm",
    "description": "Từng lớp cầu sáp đắp mật chín vàng rực có độ tinh khiết cao.",
    "tags": [
      "honeycomb"
    ],
    "section": "gallery",
    "featured": false,
    "is_ai": false,
    "order": 30
  },
  {
    "id": "image_z7934925905945_2166953c6d5753b0338064893c55adde",
    "type": "image",
    "src": "./assets/images/z7934925905945_2166953c6d5753b0338064893c55adde.jpg",
    "title": "Đặc điểm tự nhiên: Bề mặt sáp ong nhãn",
    "description": "Cận cảnh kết cấu lỗ tổ chứa mật chín tự nhiên đặc sánh, thơm nồng mùi hoa.",
    "tags": [
      "knowledge"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 31
  },
  {
    "id": "image_z7934925905963_5bc834da4c5772d561bde2da164b8d5a",
    "type": "image",
    "src": "./assets/images/z7934925905963_5bc834da4c5772d561bde2da164b8d5a.jpg",
    "title": "Hình ảnh thực tế z7934925905963_5bc834da4c5772d561bde2da164b8d5a",
    "description": "Hình ảnh thực tế sinh động từ cơ sở sản xuất mật ong Chú Ưng tại Hưng Yên.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": false,
    "is_ai": false,
    "order": 32
  },
  {
    "id": "image_z7934925905971_47b9c49ceebb23a8d199795d7de908ce",
    "type": "image",
    "src": "./assets/images/z7934925905971_47b9c49ceebb23a8d199795d7de908ce.jpg",
    "title": "Cầu mật chín vít nắp sáp tại tổ",
    "description": "Ong thợ hoàn thành việc đắp sáp vít kín các lỗ tổ khi mật ong đã chín đạt chuẩn.",
    "tags": [
      "honeycomb"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 33
  },
  {
    "id": "image_z7934929439183_c470f9f01af5c1f009fcfce50949a4e2",
    "type": "image",
    "src": "./assets/images/z7934929439183_c470f9f01af5c1f009fcfce50949a4e2.jpg",
    "title": "Trực quan bên trong thùng quay ly tâm",
    "description": "Mật hoa nhãn tươi nguyên vắt ly tâm phun ra thành thùng cực kỳ sạch sẽ.",
    "tags": [
      "harvest"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 34
  },
  {
    "id": "image_z7934929439224_70f6afc5e1d7544336ce67500ebb7239",
    "type": "image",
    "src": "./assets/images/z7934929439224_70f6afc5e1d7544336ce67500ebb7239.jpg",
    "title": "Mật ong nhãn chín bắn ly tâm",
    "description": "Dòng mật tươi vàng óng bắn ly tâm thu gom ở đáy bồn quay inox vệ sinh.",
    "tags": [
      "harvest"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 35
  },
  {
    "id": "image_z7934929440485_76e91373594de70c3f753f08b91b9a31",
    "type": "image",
    "src": "./assets/images/z7934929440485_76e91373594de70c3f753f08b91b9a31.jpg",
    "title": "Hũ mật thành phẩm trên bàn cân",
    "description": "Kiểm nghiệm trọng lượng đóng chai chính xác của hũ thủy tinh mật ong 350ml.",
    "tags": [
      "product"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 36
  },
  {
    "id": "image_z7934929440576_ef7aade50c075534d3780c11ba32d988",
    "type": "image",
    "src": "./assets/images/z7934929440576_ef7aade50c075534d3780c11ba32d988.jpg",
    "title": "Hình ảnh thực tế z7934929440576_ef7aade50c075534d3780c11ba32d988",
    "description": "Hình ảnh thực tế sinh động từ cơ sở sản xuất mật ong Chú Ưng tại Hưng Yên.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": false,
    "is_ai": false,
    "order": 37
  },
  {
    "id": "image_z7934929452309_661d016f7326323944e4e7c6092414b4",
    "type": "image",
    "src": "./assets/images/z7934929452309_661d016f7326323944e4e7c6092414b4.jpg",
    "title": "Quy trình cắt nắp cầu ong lấy mật",
    "description": "Thao tác gạt bỏ lớp nắp sáp ngoài để mật hoa nhãn vàng óng chảy ra dễ dàng.",
    "tags": [
      "harvest"
    ],
    "section": "gallery",
    "featured": false,
    "is_ai": false,
    "order": 38
  },
  {
    "id": "image_z7934929452430_4e17b69d29332b14592c3ef2c80ed211",
    "type": "image",
    "src": "./assets/images/z7934929452430_4e17b69d29332b14592c3ef2c80ed211.jpg",
    "title": "Cửa tổ ong hoạt động nhộn nhịp",
    "description": "Hàng ngàn chú ong thợ di chuyển ra vào cửa tổ mang phấn và mật hoa về tổ.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 39
  },
  {
    "id": "image_z7934929452444_ced18ba834d8fd6bf52ffdafa4ae6283",
    "type": "image",
    "src": "./assets/images/z7934929452444_ced18ba834d8fd6bf52ffdafa4ae6283.jpg",
    "title": "Đàn ong thợ thụ phấn hoa nhãn",
    "description": "Ong thợ thụ phấn trên chùm hoa nhãn lồng nở rộ đẫm mật hoa ngày xuân.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 40
  },
  {
    "id": "image_z7934929481914_21f6125cd8d066d4df2db4cfb58cf8b8",
    "type": "image",
    "src": "./assets/images/z7934929481914_21f6125cd8d066d4df2db4cfb58cf8b8.jpg",
    "title": "Cầu mật nhãn lồng chín đều",
    "description": "Mật nhãn chín có màu sắc vàng hổ phách tươi sáng đặc trưng vô cùng cuốn mắt.",
    "tags": [
      "knowledge"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 41
  },
  {
    "id": "image_z7934929481933_b6fa7ce95b1aab1fd6687831a4b4b7f6",
    "type": "image",
    "src": "./assets/images/z7934929481933_b6fa7ce95b1aab1fd6687831a4b4b7f6.jpg",
    "title": "Xếp chồng cầu mật chín thu hoạch tại chỗ",
    "description": "Mật chín hoa nhãn nguyên chất sau khi thu gom từ các đàn ong chăn mùa xuân.",
    "tags": [
      "honeycomb"
    ],
    "section": "gallery",
    "featured": false,
    "is_ai": false,
    "order": 42
  },
  {
    "id": "image_z7934929492840_05a12838a996d620c218795ef481156a",
    "type": "image",
    "src": "./assets/images/z7934929492840_05a12838a996d620c218795ef481156a.jpg",
    "title": "Người nuôi ong nhấc cầu mật kiểm tra",
    "description": "Hình ảnh tư liệu thực tế quá trình theo dõi độ chín sinh học của cầu mật tại nguồn.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 43
  },
  {
    "id": "image_z7934929513784_8c45d4e557a46fd27114be1c1c56850a",
    "type": "image",
    "src": "./assets/images/z7934929513784_8c45d4e557a46fd27114be1c1c56850a.jpg",
    "title": "Kiểm tra và ổn định cầu sáp mật ong",
    "description": "Công đoạn kiểm tra và làm sạch sáp thừa xung quanh thành cầu trước khi cho vào bồn quay.",
    "tags": [
      "harvest"
    ],
    "section": "gallery",
    "featured": false,
    "is_ai": false,
    "order": 44
  },
  {
    "id": "image_z7934929513797_b7c8e5a84cc7215d747ef8c54db7d37d",
    "type": "image",
    "src": "./assets/images/z7934929513797_b7c8e5a84cc7215d747ef8c54db7d37d.jpg",
    "title": "Cắt tỉa nắp sáp cầu ong mật chuẩn xác",
    "description": "Cắt nắp sáp nhanh và khéo léo giúp giữ nguyên cấu trúc bánh sáp ong tái sử dụng.",
    "tags": [
      "harvest"
    ],
    "section": "gallery",
    "featured": false,
    "is_ai": false,
    "order": 45
  },
  {
    "id": "image_z7934929517914_cfe9cad34344d2e809ed8064d763fbee",
    "type": "image",
    "src": "./assets/images/z7934929517914_cfe9cad34344d2e809ed8064d763fbee.jpg",
    "title": "Cầu ong mật chín đặt trong thùng di đàn",
    "description": "Kiểm tra tổ ong mật tại vườn nhãn để chuẩn bị chuyển vùng chăn thả thụ phấn.",
    "tags": [
      "beekeeper"
    ],
    "section": "gallery",
    "featured": false,
    "is_ai": false,
    "order": 46
  },
  {
    "id": "image_z7934929517928_fae6be6b4e64418768984226cd3c3fe2",
    "type": "image",
    "src": "./assets/images/z7934929517928_fae6be6b4e64418768984226cd3c3fe2.jpg",
    "title": "Cầu sáp mật chín vít nắp trắng tinh",
    "description": "Kết cấu nắp sáp ong trắng muốt bọc kín giọt mật đã đạt độ chín lý tưởng.",
    "tags": [
      "honeycomb"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 47
  },
  {
    "id": "image_z7934929517957_ed39e35611563a868d4a6b2cfa159e5d",
    "type": "image",
    "src": "./assets/images/z7934929517957_ed39e35611563a868d4a6b2cfa159e5d.jpg",
    "title": "Toàn cảnh cầu ong chín vàng vít sáp",
    "description": "Cầu sáp ong được vít sáp phủ kín toàn bộ bề mặt, dấu hiệu đạt chuẩn thu hoạch.",
    "tags": [
      "honeycomb"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 48
  },
  {
    "id": "image_z7934929532559_9fda3452c3c401fc93d4ca1087900aff",
    "type": "image",
    "src": "./assets/images/z7934929532559_9fda3452c3c401fc93d4ca1087900aff.jpg",
    "title": "Kiến thức nuôi ong: Cấu trúc bánh tổ",
    "description": "Cận cảnh cấu tạo hình học lục giác hoàn hảo của các lỗ tổ sáp chứa đầy ấu trùng và mật ong.",
    "tags": [
      "knowledge"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 49
  },
  {
    "id": "image_z7934929532582_d098f54c565e6c6c0731246bf3a5023c",
    "type": "image",
    "src": "./assets/images/z7934929532582_d098f54c565e6c6c0731246bf3a5023c.jpg",
    "title": "Miếng mật sáp nhãn tươi trên tay",
    "description": "Thưởng thức miếng mật sáp nhãn dẻo quánh, vàng thơm ngọt ngào cắt trực tiếp từ cầu ong.",
    "tags": [
      "knowledge"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 50
  },
  {
    "id": "image_z7939128479073_e81af4d55ffaf9059d18827736ecc5c5",
    "type": "image",
    "src": "./assets/images/z7939128479073_e81af4d55ffaf9059d18827736ecc5c5.jpg",
    "title": "Cẩm nang hướng dẫn sử dụng mật ong nhãn",
    "description": "Infographic chi tiết về cách dùng, liều lượng và mẹo bảo quản mật ong nhãn chuẩn xác tại gia đình.",
    "tags": [
      "knowledge"
    ],
    "section": "gallery",
    "featured": true,
    "is_ai": false,
    "order": 51
  }
];
let activeGalleryItems = [];
let currentMediaIndex = 0;

// Fetch and load manifest
document.addEventListener('DOMContentLoaded', () => {
    // Render other dynamic sections
    renderProcessTimeline();
    
    // Set initial gallery list (only items belonging to gallery section)
    activeGalleryItems = allMediaList.filter(item => item.section === 'gallery');
    renderGalleryGrid();
    
    // Update stats bar
    updateGalleryStats();
});

// Render the 7-step process timeline using media from the manifest
function renderProcessTimeline() {
    const container = document.getElementById('process-timeline-container');
    if (!container) return;

    const processSteps = [
        { step: 1, title: "Chăm sóc đàn ong", desc: "Đàn ong mật được Chú Ưng chăm sóc chu đáo, kiểm tra sức khỏe cầu ong định kỳ.", mediaId: "video_7934930368912", icon: "healing" },
        { step: 2, title: "Ong thu mật từ hoa nhãn Hưng Yên", desc: "Ong thợ bay tỏa ra thu hoạch mật chín ngọt từ những cánh hoa nhãn lồng cổ thụ.", mediaId: "video_7934519431933", icon: "local_florist" },
        { step: 3, title: "Thu hoạch mật theo mùa", desc: "Mật chín khi ong đã vít nắp sáp được quay khai thác bằng máy ly tâm inox.", mediaId: "video_7934508879278", icon: "reorder" },
        { step: 4, title: "Lọc tự nhiên", desc: "Mật thô lắng lọc tự nhiên qua hệ thống lưới inox siêu mịn để bảo toàn enzyme.", mediaId: "video_7934523474522", icon: "filter_alt" },
        { step: 5, title: "Đóng chai tại nguồn", desc: "Chiết rót khép kín vào hũ thủy tinh đã tiệt trùng tại nguồn vườn ong Hưng Yên.", mediaId: "video_7934931792591", icon: "fact_check" },
        { step: 6, title: "Dán tem truy xuất nguồn gốc", desc: "Niêm phong nắp chai bằng tem chống hàng giả QR Code chứa mã số lô sản xuất.", mediaId: "image_z7934580349842_7eb8d1ac5337375cf54455c99053134a", icon: "qr_code" },
        { step: 7, title: "Giao tới khách hàng", desc: "Đóng gói sang trọng và vận chuyển an toàn, trao gửi mật ngọt tinh túy tới tay bạn.", mediaId: "image_z7934925853295_599d12fd680daf5db0946e17c28079e3", icon: "local_shipping" }
    ];

    container.innerHTML = '';
    processSteps.forEach((step, idx) => {
        const media = allMediaList.find(m => m.id === step.mediaId);
        const mediaHtml = media ? (
            media.type === 'video' ? `
                <div class="relative w-full md:w-48 aspect-video rounded overflow-hidden cursor-pointer group border border-outline-variant/30 hover:border-primary transition-all flex-shrink-0" onclick="openProcessMedia('${step.mediaId}')">
                    <span class="material-symbols-outlined text-white text-3xl absolute z-10 opacity-80 group-hover:scale-110 transition-transform drop-shadow-lg left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">play_circle</span>
                    <div class="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors z-[5]"></div>
                    <img src="${media.poster}" class="w-full h-full object-cover" alt="${step.title}"/>
                </div>
            ` : `
                <div class="relative w-full md:w-48 aspect-video rounded overflow-hidden cursor-pointer group border border-outline-variant/30 hover:border-primary transition-all flex-shrink-0" onclick="openProcessMedia('${step.mediaId}')">
                    <div class="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-[5]"></div>
                    <img src="${media.src}" class="w-full h-full object-cover" alt="${step.title}"/>
                </div>
            `
        ) : '';

        const stepEl = document.createElement('div');
        stepEl.className = "relative flex flex-col md:flex-row gap-4 items-start md:items-center p-4 rounded-lg bg-surface dark:bg-surface-container-low border border-outline-variant/20 hover:border-outline-variant/50 transition-all";
        stepEl.setAttribute('data-aos', 'fade-up');
        stepEl.setAttribute('data-aos-delay', `${idx * 50}`);
        
        stepEl.innerHTML = `
            <span class="absolute -left-[35px] md:-left-[35px] top-4 md:top-1/2 md:-translate-y-1/2 bg-primary text-white w-6 h-6 rounded-full border-2 border-background dark:border-surface-dim flex items-center justify-center text-[10px] font-bold z-10 shadow-sm">${step.step}</span>
            <div class="flex-grow flex flex-col gap-1 pr-2">
                <h4 class="font-bold text-sm text-primary dark:text-primary-fixed-dim flex items-center gap-1.5">
                    <span class="material-symbols-outlined text-sm text-secondary">${step.icon}</span>
                    ${step.title}
                </h4>
                <p class="text-xs text-on-surface-variant dark:text-surface-container-highest leading-relaxed">${step.desc}</p>
            </div>
            ${mediaHtml}
        `;
        container.appendChild(stepEl);
    });

    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

// Open a specific process step media in the lightbox modal without slideshow controls
function openProcessMedia(mediaId) {
    const item = allMediaList.find(m => m.id === mediaId);
    if (!item) return;
    
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxImg = document.getElementById('lightbox-img');
    const certificateVisual = document.getElementById('lightbox-certificate-visual');
    const slideshowVideoContainer = document.getElementById('slideshow-video-container') || createSlideshowVideoContainer();
    const slideshowControls = document.getElementById('lightbox-slideshow-controls');

    if (lightboxModal) {
        lightboxModal.classList.remove('hidden');
        lightboxTitle.textContent = item.title;
        certificateVisual.classList.add('hidden');
        
        lightboxImg.classList.add('hidden');
        if (slideshowVideoContainer) slideshowVideoContainer.classList.add('hidden');
        
        if (item.type === 'video') {
            slideshowVideoContainer.classList.remove('hidden');
            const videoElement = document.getElementById('slideshow-video-element');
            videoElement.src = item.src;
            videoElement.load();
            videoElement.play();
        } else {
            stopSlideshowVideo();
            lightboxImg.src = item.src;
            lightboxImg.classList.remove('hidden');
        }
        
        if (slideshowControls) slideshowControls.classList.add('hidden');
    }
}

// Render dynamic gallery grid
function renderGalleryGrid() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (activeGalleryItems.length === 0) {
        grid.innerHTML = '<p class="col-span-full text-center text-xs text-outline py-8">Không tìm thấy tư liệu phù hợp.</p>';
        return;
    }
    
    activeGalleryItems.forEach((item, index) => {
        const itemEl = document.createElement('div');
        
        // Mixed aspect ratio for organic masonry look
        let aspectClass = "aspect-square";
        if (item.type === 'video') {
            aspectClass = "aspect-video";
        } else if (index % 3 === 1) {
            aspectClass = "aspect-video";
        } else if (index % 3 === 2) {
            aspectClass = "aspect-[3/4]";
        }
        
        itemEl.className = "gal-item masonry-item rounded-lg overflow-hidden border border-outline-variant/20 dark:border-outline/30 honey-shadow hover:-translate-y-1 transition-transform duration-300 group cursor-pointer tilt-card";
        itemEl.setAttribute('data-aos', 'fade-up');
        itemEl.setAttribute('data-aos-delay', `${(index % 4) * 50}`);
        itemEl.setAttribute('onclick', `openMediaAtIndex(${index})`);
        
        if (item.type === 'video') {
            itemEl.classList.add('video');
            itemEl.innerHTML = `
                <div class="relative ${aspectClass} bg-on-surface flex items-center justify-center">
                    <span class="material-symbols-outlined text-white text-5xl absolute z-10 opacity-80 group-hover:scale-110 transition-transform drop-shadow-lg">play_circle</span>
                    <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-[5]"></div>
                    <img class="w-full h-full object-cover" src="${item.poster}" alt="${item.title}" loading="lazy"/>
                    <span class="absolute bottom-2 left-3 z-10 bg-black/60 text-white text-[9px] font-label font-bold px-2 py-0.5 rounded">Video</span>
                </div>
                <div class="p-4 bg-surface dark:bg-surface-container-low flex flex-col gap-1">
                    <span class="text-[10px] font-label font-bold text-secondary dark:text-inverse-primary flex items-center gap-0.5">
                        <span class="material-symbols-outlined text-xs">videocam</span> VIDEO TƯ LIỆU
                    </span>
                    <h4 class="font-bold text-xs text-primary dark:text-primary-fixed-dim">${item.title}</h4>
                    <p class="text-[10px] text-on-surface-variant dark:text-surface-container-highest line-clamp-2">${item.description}</p>
                </div>
            `;
        } else {
            itemEl.classList.add('image');
            itemEl.innerHTML = `
                <div class="relative overflow-hidden ${aspectClass}">
                    <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="${item.src}" alt="${item.title}" loading="lazy"/>
                </div>
                <div class="p-4 bg-surface dark:bg-surface-container-low flex flex-col gap-1">
                    <span class="text-[10px] font-label font-bold text-tertiary dark:text-tertiary-fixed flex items-center gap-0.5">
                        <span class="material-symbols-outlined text-xs">image</span> HÌNH ẢNH
                    </span>
                    <h4 class="font-bold text-xs text-primary dark:text-primary-fixed-dim">${item.title}</h4>
                </div>
            `;
        }
        
        grid.appendChild(itemEl);
    });
    
    // Reinitialize Tilt on new elements
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(grid.querySelectorAll(".tilt-card"), {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.3,
        });
    }
    
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

// Update stats bar at the bottom of the gallery tab
function updateGalleryStats() {
    const statsContainer = document.querySelector('#section-gallery .bg-surface-container-low');
    if (!statsContainer) return;
    
    const totalCount = allMediaList.filter(item => item.section === 'gallery').length;
    const imgCount = allMediaList.filter(item => item.section === 'gallery' && item.type === 'image').length;
    const vidCount = allMediaList.filter(item => item.section === 'gallery' && item.type === 'video').length;
    
    statsContainer.innerHTML = `
        <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-sm text-primary">photo_library</span> <strong class="text-on-surface dark:text-white">${totalCount}</strong> tư liệu trực quan (${vidCount} Video, ${imgCount} Hình ảnh)</span>
        <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-sm text-secondary">location_on</span> Quay tại <strong class="text-on-surface dark:text-white">Khoái Châu, Hưng Yên</strong></span>
        <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-sm text-tertiary">verified</span> <strong class="text-on-surface dark:text-white">100%</strong> ghi hình thực tế</span>
    `;
}

// Gallery filter function
function filterGallery(category) {
    const buttons = {
        'all': document.getElementById('btn-gal-all'),
        'video': document.getElementById('btn-gal-video'),
        'honeycomb': document.getElementById('btn-gal-honeycomb'),
        'harvest': document.getElementById('btn-gal-harvest'),
        'beekeeper': document.getElementById('btn-gal-beekeeper'),
        'product': document.getElementById('btn-gal-product'),
        'knowledge': document.getElementById('btn-gal-knowledge')
    };
    
    const inactiveClass = "bg-surface dark:bg-surface-container border border-outline-variant/50 text-on-surface-variant dark:text-surface-container-highest font-bold text-xs px-4 py-2 rounded-full hover:border-primary transition-all flex items-center gap-1";
    const activeClass = "bg-primary text-on-primary font-bold text-xs px-4 py-2 rounded-full shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-1";
    
    // Reset all buttons to inactive
    Object.values(buttons).forEach(btn => {
        if (btn) btn.className = inactiveClass;
    });
    
    // Set clicked button to active
    if (buttons[category]) {
        buttons[category].className = activeClass;
    }
    
    // Filter active items
    if (category === 'all') {
        activeGalleryItems = allMediaList.filter(item => item.section === 'gallery');
    } else if (category === 'video') {
        activeGalleryItems = allMediaList.filter(item => item.section === 'gallery' && item.type === 'video');
    } else {
        activeGalleryItems = allMediaList.filter(item => item.section === 'gallery' && item.tags.includes(category));
    }
    
    renderGalleryGrid();
}

function openMediaAtIndex(index) {
    if (index < 0 || index >= activeGalleryItems.length) return;
    currentMediaIndex = index;
    
    const media = activeGalleryItems[index];
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxImg = document.getElementById('lightbox-img');
    const certificateVisual = document.getElementById('lightbox-certificate-visual');
    const slideshowVideoContainer = document.getElementById('slideshow-video-container') || createSlideshowVideoContainer();
    const slideshowControls = document.getElementById('lightbox-slideshow-controls');

    if (lightboxModal) {
        lightboxModal.classList.remove('hidden');
        lightboxTitle.textContent = media.title;
        certificateVisual.classList.add('hidden');
        
        lightboxImg.classList.add('hidden');
        slideshowVideoContainer.classList.add('hidden');
        
        if (media.type === 'video') {
            slideshowVideoContainer.classList.remove('hidden');
            const videoElement = document.getElementById('slideshow-video-element');
            videoElement.src = media.src;
            videoElement.load();
            videoElement.play();
        } else {
            stopSlideshowVideo();
            lightboxImg.src = media.src;
            lightboxImg.classList.remove('hidden');
        }
        
        if (slideshowControls) slideshowControls.classList.remove('hidden');
    }
}

function createSlideshowVideoContainer() {
    const imgContainer = document.getElementById('lightbox-image-container');
    let container = document.getElementById('slideshow-video-container');
    if (container) return container;
    
    container = document.createElement('div');
    container.id = 'slideshow-video-container';
    container.className = "hidden w-full aspect-video bg-black flex items-center justify-center rounded border border-outline-variant/30 overflow-hidden";
    container.innerHTML = `
        <video id="slideshow-video-element" controls class="w-full h-full object-contain">
            Trình duyệt không hỗ trợ xem video.
        </video>
    `;
    imgContainer.appendChild(container);
    return container;
}

function stopSlideshowVideo() {
    const videoElement = document.getElementById('slideshow-video-element');
    if (videoElement) {
        videoElement.pause();
        videoElement.src = '';
    }
}

function navigateSlideshow(direction) {
    stopSlideshowVideo();
    let nextIndex = currentMediaIndex + direction;
    if (nextIndex < 0) nextIndex = activeGalleryItems.length - 1;
    if (nextIndex >= activeGalleryItems.length) nextIndex = 0;
    
    openMediaAtIndex(nextIndex);
}

function openCertificateLightbox(certName = 'VietGAP Beekeeping Certificate') {
    stopSlideshowVideo();
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxImg = document.getElementById('lightbox-img');
    const certificateVisual = document.getElementById('lightbox-certificate-visual');
    const slideshowControls = document.getElementById('lightbox-slideshow-controls');
    const slideshowVideoContainer = document.getElementById('slideshow-video-container');

    if (lightboxModal) {
        lightboxModal.classList.remove('hidden');
        lightboxTitle.textContent = certName;
        
        lightboxImg.classList.add('hidden');
        if (slideshowVideoContainer) slideshowVideoContainer.classList.add('hidden');
        certificateVisual.classList.remove('hidden');
        
        if (slideshowControls) slideshowControls.classList.add('hidden');
    }
}

// Support accordion toggler fallback just in case
function toggleAccordion(id) {
    const accordionBody = document.getElementById(id);
    const accordionIcon = document.getElementById('acc-icon-' + id);
    if (accordionBody) {
        const isHidden = accordionBody.classList.contains('hidden');
        if (isHidden) {
            accordionBody.classList.remove('hidden');
            if (accordionIcon) accordionIcon.style.transform = 'rotate(180deg)';
        } else {
            accordionBody.classList.add('hidden');
            if (accordionIcon) accordionIcon.style.transform = 'rotate(0deg)';
        }
    }
}

function closeLightbox() {
    stopSlideshowVideo();
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    if (lightboxModal) {
        lightboxModal.classList.add('hidden');
    }
    if (lightboxImg) {
        lightboxImg.src = '';
    }
}

function printCert() {
    window.print();
}

// --- PRODUCT QUANTITY & SHOPPING CART DRAWER ---
function changeQty(elementId, change) {
    const qtyEl = document.getElementById(elementId);
    if (qtyEl) {
        let qty = parseInt(qtyEl.textContent);
        qty = qty + change;
        if (qty < 1) qty = 1;
        qtyEl.textContent = qty;
    }
}

// Full Cart Database (with localStorage persistence)
let cart = JSON.parse(localStorage.getItem('honeyCart') || '{}');
let discountPercent = parseInt(localStorage.getItem('honeyDiscount') || '0');

function toggleCartDrawer(open) {
    const drawer = document.getElementById('sidebar-cart-drawer');
    const overlay = document.getElementById('sidebar-cart-overlay');
    if (drawer && overlay) {
        if (open) {
            drawer.classList.remove('translate-x-full');
            overlay.classList.remove('hidden');
        } else {
            drawer.classList.add('translate-x-full');
            overlay.classList.add('hidden');
        }
    }
}

function addToCart(name, price, qtyId) {
    const qtyEl = document.getElementById(qtyId);
    if (!qtyEl) return;
    
    const qty = parseInt(qtyEl.textContent);
    
    if (cart[name]) {
        cart[name].qty += qty;
    } else {
        cart[name] = { price: price, qty: qty };
    }
    
    qtyEl.textContent = '1';
    
    updateCartUI();
    
    // Animate badge
    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.classList.remove('hidden');
        badge.classList.add('scale-125');
        setTimeout(() => badge.classList.remove('scale-125'), 300);
    }
    
    // Open drawer
    toggleCartDrawer(true);
    showToast(`Đã thêm ${qty} x ${name} vào giỏ hàng`);
}

function updateCartUI() {
    const badge = document.getElementById('cart-badge');
    const cartItems = document.getElementById('drawer-cart-items');
    
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    let totalQty = 0;
    let subtotal = 0;
    
    Object.keys(cart).forEach(name => {
        const item = cart[name];
        totalQty += item.qty;
        subtotal += item.price * item.qty;
        
        const itemEl = document.createElement('div');
        itemEl.className = "flex items-center justify-between py-3 border-b border-outline-variant/30";
        itemEl.innerHTML = `
            <div class="flex flex-col gap-0.5">
                <span class="font-bold text-xs text-primary dark:text-primary-fixed-dim">${name}</span>
                <span class="text-[10px] text-on-surface-variant dark:text-surface-container-highest">${item.price.toLocaleString('vi-VN')}đ / hũ</span>
            </div>
            <div class="flex items-center gap-3">
                <div class="flex items-center border border-outline-variant/40 rounded overflow-hidden text-[10px]">
                    <button onclick="changeCartItemQty('${name}', -1)" class="px-2 py-0.5 hover:bg-surface-container font-bold">-</button>
                    <span class="px-2.5 py-0.5 font-label font-bold">${item.qty}</span>
                    <button onclick="changeCartItemQty('${name}', 1)" class="px-2 py-0.5 hover:bg-surface-container font-bold">+</button>
                </div>
                <span class="font-bold text-xs text-on-surface w-[70px] text-right">${(item.price * item.qty).toLocaleString('vi-VN')}đ</span>
                <button onclick="removeCartItem('${name}')" class="text-outline hover:text-error p-1 transition-all">
                    <span class="material-symbols-outlined text-[18px]">delete</span>
                </button>
            </div>
        `;
        cartItems.appendChild(itemEl);
    });
    
    // Calculate final totals
    const discountVal = subtotal * (discountPercent / 100);
    const finalTotal = subtotal - discountVal;
    
    document.getElementById('drawer-subtotal').textContent = subtotal.toLocaleString('vi-VN') + 'đ';
    document.getElementById('drawer-discount').textContent = '-' + discountVal.toLocaleString('vi-VN') + 'đ';
    document.getElementById('drawer-total').textContent = finalTotal.toLocaleString('vi-VN') + 'đ';
    
    // Update badge count
    if (badge) {
        if (totalQty > 0) {
            badge.textContent = totalQty;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }
    
    // Persist cart to localStorage
    localStorage.setItem('honeyCart', JSON.stringify(cart));
    localStorage.setItem('honeyDiscount', discountPercent.toString());
}

function changeCartItemQty(name, change) {
    if (cart[name]) {
        const newQty = cart[name].qty + change;
        if (newQty <= 0) {
            if (confirm(`Bạn có chắc chắn muốn xóa sản phẩm ${name} khỏi giỏ hàng?`)) {
                delete cart[name];
                updateCartUI();
                showToast("Đã xóa sản phẩm khỏi giỏ hàng");
            }
        } else {
            cart[name].qty = newQty;
            updateCartUI();
        }
    }
}

function removeCartItem(name) {
    if (cart[name]) {
        if (confirm(`Bạn có chắc chắn muốn xóa sản phẩm ${name} khỏi giỏ hàng?`)) {
            delete cart[name];
            updateCartUI();
            showToast("Đã xóa sản phẩm khỏi giỏ hàng");
        }
    }
}

function applyPromoCode() {
    const promoInput = document.getElementById('input-promo-code');
    const code = promoInput.value.trim().toUpperCase();
    
    if (code === 'CHUUNG10') {
        discountPercent = 10;
        updateCartUI();
        showToast("Áp dụng mã giảm giá 10% thành công!");
    } else if (code === '') {
        showToast("Vui lòng nhập mã giảm giá");
    } else {
        showToast("Mã giảm giá không hợp lệ");
    }
}

function clearCart(skipConfirm = false) {
    if (Object.keys(cart).length === 0) return;
    if (skipConfirm || confirm("Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng?")) {
        cart = {};
        discountPercent = 0;
        updateCartUI();
        if (!skipConfirm) showToast("Đã xóa toàn bộ giỏ hàng");
    }
}


// --- CHECKOUT FORM & INVOICE PROCESS ---
let currentOrderId = '';

function openCheckoutModal() {
    // Check if cart is empty
    if (Object.keys(cart).length === 0) {
        showToast("Giỏ hàng của bạn đang trống!");
        return;
    }
    
    // Close cart drawer
    toggleCartDrawer(false);
    
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.classList.remove('hidden');
        
        // Calculate and populate prices
        let subtotal = 0;
        Object.keys(cart).forEach(name => {
            subtotal += cart[name].price * cart[name].qty;
        });
        const discountVal = subtotal * (discountPercent / 100);
        const total = subtotal - discountVal;
        
        document.getElementById('checkout-summary-subtotal').textContent = subtotal.toLocaleString('vi-VN') + 'đ';
        document.getElementById('checkout-summary-discount').textContent = '-' + discountVal.toLocaleString('vi-VN') + 'đ';
        document.getElementById('checkout-summary-total').textContent = total.toLocaleString('vi-VN') + 'đ';
        
        // Reset payment details
        document.getElementById('payment-qr-area').classList.add('hidden');
        document.getElementById('checkout-step-1').classList.remove('hidden');
        document.getElementById('checkout-step-2').classList.add('hidden');
    }
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function handlePaymentMethodChange() {
    const selectedMethod = document.querySelector('input[name="payment-method"]:checked').value;
    const qrArea = document.getElementById('payment-qr-area');
    
    if (selectedMethod === 'bank') {
        qrArea.classList.remove('hidden');
        
        // Generate VietQR dynamic link
        let subtotal = 0;
        Object.keys(cart).forEach(name => {
            subtotal += cart[name].price * cart[name].qty;
        });
        const finalAmount = subtotal - (subtotal * (discountPercent / 100));
        
        // Create mock order ID
        currentOrderId = 'CU' + Math.floor(100000 + Math.random() * 900000);
        
        // Bank info: Vietinbank, Account: 101872134522, Name: NGUYEN VAN UNG
        const qrUrl = `https://img.vietqr.io/image/vietinbank-101872134522-compact2.png?amount=${finalAmount}&addInfo=CHUUNG_${currentOrderId}&accountName=NGUYEN%20VAN%20UNG`;
        
        document.getElementById('vietqr-image').src = qrUrl;
        document.getElementById('vietqr-memo').textContent = `CHUUNG_${currentOrderId}`;
        document.getElementById('vietqr-amount').textContent = finalAmount.toLocaleString('vi-VN') + 'đ';
    } else {
        qrArea.classList.add('hidden');
    }
}

function submitCheckoutOrder() {
    // Validate fields
    const customerName = document.getElementById('checkout-name').value.trim();
    const phone = document.getElementById('checkout-phone').value.trim();
    const address = document.getElementById('checkout-address').value.trim();
    
    if (!customerName || !phone || !address) {
        showToast("Vui lòng nhập đầy đủ thông tin giao hàng!");
        return;
    }
    
    // Validate phone number (10-11 digits starting with 0)
    const phoneRegex = /^0\d{9,10}$/;
    if (!phoneRegex.test(phone)) {
        showToast("Số điện thoại không hợp lệ! Vui lòng nhập 10-11 số bắt đầu bằng 0.");
        return;
    }
    
    if (!currentOrderId) {
        currentOrderId = 'CU' + Math.floor(100000 + Math.random() * 900000);
    }
    
    // Calculate values for invoice
    let subtotal = 0;
    Object.keys(cart).forEach(itemName => {
        subtotal += cart[itemName].price * cart[itemName].qty;
    });
    const discountVal = subtotal * (discountPercent / 100);
    const total = subtotal - discountVal;
    
    // Populate Order Success Screen
    document.getElementById('checkout-step-1').classList.add('hidden');
    document.getElementById('checkout-step-2').classList.remove('hidden');
    
    document.getElementById('success-order-id').textContent = currentOrderId;
    document.getElementById('success-name').textContent = customerName;
    document.getElementById('success-phone').textContent = phone;
    document.getElementById('success-address').textContent = address;
    document.getElementById('success-payment').textContent = document.querySelector('input[name="payment-method"]:checked').value === 'bank' ? 'Chuyển khoản (Đang xác thực)' : 'Thanh toán COD khi nhận hàng';
    document.getElementById('success-total').textContent = total.toLocaleString('vi-VN') + 'đ';
    
    // Save order to localStorage for reference
    localStorage.setItem('lastOrder', JSON.stringify({
        id: currentOrderId, name: customerName, phone, address, total, date: new Date().toISOString()
    }));
    
    // Empty the cart UI
    clearCart(true);
    
    showToast("Đặt hàng thành công! Đang lưu thông tin đơn hàng...");
    
    // Simulate Order Tracker flow (updates progress bar over time)
    simulateOrderTracker();
}

function simulateOrderTracker() {
    const steps = [
        { id: 'tracker-step-1', icon: 'check_circle', text: 'Đơn hàng mới đã xác nhận' },
        { id: 'tracker-step-2', icon: 'inventory', text: 'Chú Ưng đang chuẩn bị đóng gói' },
        { id: 'tracker-step-3', icon: 'local_shipping', text: 'Đang vận chuyển qua J&T Express' },
        { id: 'tracker-step-4', icon: 'home_pin', text: 'Giao hàng thành công' }
    ];
    
    // Reset stages
    document.getElementById('tracker-step-2-icon').className = "material-symbols-outlined text-outline";
    document.getElementById('tracker-step-3-icon').className = "material-symbols-outlined text-outline";
    document.getElementById('tracker-step-4-icon').className = "material-symbols-outlined text-outline";
    
    document.getElementById('tracker-progress-bar').style.width = '0%';
    
    // Progress loop simulator
    setTimeout(() => {
        document.getElementById('tracker-step-2-icon').className = "material-symbols-outlined text-secondary fill-icon animate-pulse";
        document.getElementById('tracker-progress-bar').style.width = '33%';
        
        setTimeout(() => {
            document.getElementById('tracker-step-2-icon').className = "material-symbols-outlined text-tertiary fill-icon";
            document.getElementById('tracker-step-3-icon').className = "material-symbols-outlined text-secondary fill-icon animate-pulse";
            document.getElementById('tracker-progress-bar').style.width = '66%';
            
            setTimeout(() => {
                document.getElementById('tracker-step-3-icon').className = "material-symbols-outlined text-tertiary fill-icon";
                document.getElementById('tracker-step-4-icon').className = "material-symbols-outlined text-tertiary fill-icon animate-bounce";
                document.getElementById('tracker-progress-bar').style.width = '100%';
            }, 6000); // 6s to shipping
        }, 5000); // 5s to packaging
    }, 3000); // 3s to start
}


// --- MISSING FUNCTION STUB ---
function closeVideoModal() {
    // Legacy stub - video modals are handled by closeLightbox()
    closeLightbox();
}

// --- SUPPORT CLOSING MODALS VIA ESC KEY ---
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
        closeQRScanner();
        closeCheckoutModal();
        toggleCartDrawer(false);
    }
    // Arrow key navigation for lightbox slideshow
    if (e.key === 'ArrowRight') navigateSlideshow(1);
    if (e.key === 'ArrowLeft') navigateSlideshow(-1);
});

// ============================================================================
// --- ULTIMATE UPGRADE FEATURES (PWA, Chart.js, Weather, Gamification) ---
// ============================================================================

// 1. PWA SERVICE WORKER REGISTRATION
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('PWA Service Worker registered.', reg))
            .catch(err => console.log('PWA SW registration failed:', err));
    });
}

// 2. WEATHER API (Open-Meteo) for Hưng Yên
function fetchFarmWeather() {
    const lat = 20.83;
    const lon = 105.97;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
    
    fetch(url)
        .then(res => res.json())
        .then(data => {
            const temp = data.current_weather.temperature;
            const wind = data.current_weather.windspeed;
            const weatherEl = document.getElementById('farm-weather-info');
            if (weatherEl) {
                weatherEl.innerHTML = `<span class="material-symbols-outlined text-sm align-middle text-secondary">partly_cloudy_day</span> Thực tế tại vườn: ${temp}°C, Gió: ${wind}km/h. Điều kiện tốt để ong luyện mật.`;
            }
        })
        .catch(err => console.log('Lỗi tải thời tiết:', err));
}
document.addEventListener('DOMContentLoaded', fetchFarmWeather);

// 3. RADAR CHART (Chart.js) for Lab Results
let currentRadarChart = null;
function renderLabRadarChart(batchCode) {
    const canvas = document.getElementById('labRadarChart');
    if (!canvas) return;
    
    if (typeof Chart === 'undefined') return;

    const data = batchDatabase[batchCode];
    if (!data) return;

    if (currentRadarChart) {
        currentRadarChart.destroy();
    }

    const ctx = canvas.getContext('2d');
    
    let moistureScore = data.analysis.moisture.pct;
    let reducingScore = data.analysis.reducing.pct;
    let sucroseScore = data.analysis.sucrose.pct;
    let hmfScore = data.analysis.hmf.pct;
    let diastaseScore = batchCode === 'HY-2024-01' ? 95 : 88;

    currentRadarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Độ Đặc', 'Đường Khử', 'Enzym', 'Độ Tinh Khiết', 'HMF (thấp=tốt)'],
            datasets: [
                {
                    label: 'Lô ' + batchCode,
                    data: [moistureScore, reducingScore, diastaseScore, sucroseScore, hmfScore],
                    backgroundColor: 'rgba(154, 70, 0, 0.4)',
                    borderColor: '#9a4600',
                    pointBackgroundColor: '#f2a900',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#9a4600'
                },
                {
                    label: 'Tiêu chuẩn TCVN',
                    data: [80, 65, 80, 50, 40],
                    backgroundColor: 'rgba(73, 102, 57, 0.2)',
                    borderColor: '#496639',
                    borderDash: [5, 5],
                    pointRadius: 0
                }
            ]
        },
        options: {
            scales: {
                r: {
                    angleLines: { color: 'rgba(127, 87, 0, 0.2)' },
                    grid: { color: 'rgba(127, 87, 0, 0.2)' },
                    pointLabels: { color: '#847560', font: { family: 'Work Sans', size: 10 } },
                    ticks: { display: false, max: 100, min: 0 }
                }
            },
            plugins: {
                legend: { position: 'bottom', labels: { color: '#847560', font: { family: 'Work Sans', size: 12 } } }
            }
        }
    });
}

// Hooks vào sự kiện Search mã Truy xuất
const originalTraceSearchBtn = document.getElementById('btn-trace-search');
if (originalTraceSearchBtn) {
    originalTraceSearchBtn.addEventListener('click', () => {
        const rawCode = document.getElementById('input-batch').value.trim().toUpperCase();
        if (batchDatabase[rawCode]) {
            setTimeout(() => renderLabRadarChart(rawCode), 100);
        }
    });
}

// 4. GAMIFICATION: FLYING BEE
function spawnFlyingBee() {
    if (document.getElementById('flying-bee')) return;

    const bee = document.createElement('div');
    bee.id = 'flying-bee';
    bee.className = 'flying-bee';
    bee.innerHTML = '🐝';
    
    const isMobile = window.innerWidth < 768;
    bee.style.animation = (isMobile ? 'fly-across 6s' : 'fly-across 8s') + ' linear forwards';
    
    bee.onclick = () => {
        const firework = document.createElement('div');
        firework.className = 'bee-firework';
        firework.innerHTML = '✨💥✨';
        const rect = bee.getBoundingClientRect();
        firework.style.left = rect.left + 'px';
        firework.style.top = rect.top + 'px';
        document.body.appendChild(firework);
        
        bee.remove();
        setTimeout(() => firework.remove(), 800);
        
        showToast("Tuyệt vời! Bắt được Ong Chăm Chỉ! Mã giảm giá: CHUUNG10");
        const promoInput = document.getElementById('input-promo-code');
        if(promoInput) promoInput.value = 'CHUUNG10';
        
        const drawer = document.getElementById('sidebar-cart-drawer');
        if (drawer && !drawer.classList.contains('translate-x-full')) {
            applyPromoCode();
        }
    };
    
    document.body.appendChild(bee);
    setTimeout(() => { if (document.getElementById('flying-bee')) bee.remove(); }, 8000);
}

setInterval(() => {
    if (Math.random() > 0.4) spawnFlyingBee();
}, 45000);

// 5. HONEY TASTE PROFILER QUIZ
function submitTasteQuiz() {
    const purpose = document.getElementById('quiz-purpose').value;
    const taste = document.getElementById('quiz-taste').value;
    const resultEl = document.getElementById('quiz-result');
    
    if (!purpose || !taste) {
        showToast("Vui lòng chọn đầy đủ nhu cầu của bạn!");
        return;
    }
    
    let recommendation = "";
    let productToCart = "";
    let price = 0;
    
    if (purpose === 'health' || taste === 'rich') {
        recommendation = "Dựa trên nhu cầu sức khỏe, chúng tôi đề xuất: <b>Chai Thủy Tinh Gia Đình 500ml</b> — mật đậm đặc, hương thơm mạnh.";
        productToCart = "Chai 500ml";
        price = 350000;
    } else {
        recommendation = "Với nhu cầu pha chế hàng ngày, lựa chọn tối ưu là: <b>Hũ Thủy Tinh Tiêu Chuẩn 350ml</b> — ngọt thanh, dịu nhẹ.";
        productToCart = "Hũ 350ml";
        price = 250000;
    }
    
    resultEl.innerHTML = `
        <div class="mt-4 p-4 bg-primary/10 rounded border border-primary/30 flex flex-col md:flex-row items-center justify-between gap-4">
            <p class="text-sm text-on-surface">🍯 ${recommendation}</p>
            <button onclick="addToCart('${productToCart}', ${price}, 'qty-dummy-quiz')" class="bg-primary text-on-primary font-bold text-xs px-4 py-2 rounded whitespace-nowrap shadow-sm hover:scale-105 active:scale-95 transition-all">
                Thêm vào giỏ
            </button>
            <span id="qty-dummy-quiz" class="hidden">1</span>
        </div>
    `;
}

// 6. INITIALIZE 3D TILT
document.addEventListener('DOMContentLoaded', () => {
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.3,
        });
    }
});


// 7. SCROLL PROGRESS BAR & BACK-TO-TOP
document.addEventListener('DOMContentLoaded', () => {
    // Create scroll progress bar
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.className = 'fixed top-0 left-0 h-[3px] bg-gradient-to-r from-primary via-secondary to-primary-container z-[60] transition-none';
    progressBar.style.width = '0%';
    document.body.appendChild(progressBar);

    // Create back-to-top button
    const backToTop = document.createElement('button');
    backToTop.id = 'btn-back-to-top';
    backToTop.className = 'fixed bottom-20 right-5 z-40 w-11 h-11 rounded-full bg-primary text-on-primary shadow-lg flex items-center justify-center opacity-0 pointer-events-none transition-all duration-300 hover:scale-110 hover:shadow-xl';
    backToTop.innerHTML = '<span class="material-symbols-outlined">keyboard_arrow_up</span>';
    backToTop.setAttribute('aria-label', 'Lên đầu trang');
    backToTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(backToTop);

    // Create Zalo floating button
    const zaloBtn = document.createElement('a');
    zaloBtn.id = 'zalo-float';
    zaloBtn.href = '#products';
    zaloBtn.className = 'fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#0068ff] text-white shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 hover:shadow-xl group';
    zaloBtn.setAttribute('aria-label', 'Liên hệ đặt hàng');
    zaloBtn.innerHTML = `
        <span class="material-symbols-outlined text-2xl">shopping_bag</span>
        <span class="absolute -top-8 right-0 bg-on-surface text-white text-[10px] font-bold px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">Đặt hàng ngay</span>
    `;
    document.body.appendChild(zaloBtn);

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        
        progressBar.style.width = scrollPercent + '%';
        
        if (scrollTop > 400) {
            backToTop.classList.remove('opacity-0', 'pointer-events-none');
            backToTop.classList.add('opacity-100');
        } else {
            backToTop.classList.add('opacity-0', 'pointer-events-none');
            backToTop.classList.remove('opacity-100');
        }
    });
});


// 8. COUNTER ANIMATION FOR STATS
function animateCounter(element, target, suffix = '', duration = 2000) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
        start += step;
        if (start >= target) {
            start = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(start) + suffix;
    }, 16);
}

// Observe stats elements for counter animation
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                const target = parseInt(entry.target.dataset.countTo);
                const suffix = entry.target.dataset.countSuffix || '';
                if (target) animateCounter(entry.target, target, suffix);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count-to]').forEach(el => observer.observe(el));
});


// 9. INITIALIZE CART UI ON PAGE LOAD (for localStorage persistence)
document.addEventListener('DOMContentLoaded', () => {
    if (Object.keys(cart).length > 0) {
        updateCartUI();
    }
});

// 10. TESTIMONIALS CAROUSEL
let currentTestimonial = 0;
const totalTestimonials = 3;
let testimonialTimer = null;

function setTestimonial(index) {
    currentTestimonial = index;
    for (let i = 0; i < totalTestimonials; i++) {
        const slide = document.getElementById('testi-slide-' + i);
        const dot = document.getElementById('testi-dot-' + i);
        if (slide && dot) {
            if (i === index) {
                slide.classList.remove('opacity-0', 'translate-x-full', '-translate-x-full');
                slide.classList.add('opacity-100', 'translate-x-0');
                dot.classList.remove('bg-outline-variant/50');
                dot.classList.add('bg-primary');
            } else if (i < index) {
                slide.classList.remove('opacity-100', 'translate-x-0', 'translate-x-full');
                slide.classList.add('opacity-0', '-translate-x-full');
                dot.classList.remove('bg-primary');
                dot.classList.add('bg-outline-variant/50');
            } else {
                slide.classList.remove('opacity-100', 'translate-x-0', '-translate-x-full');
                slide.classList.add('opacity-0', 'translate-x-full');
                dot.classList.remove('bg-primary');
                dot.classList.add('bg-outline-variant/50');
            }
        }
    }
}

function startTestimonialAutoSlide() {
    if (testimonialTimer) clearInterval(testimonialTimer);
    testimonialTimer = setInterval(() => {
        let nextIndex = (currentTestimonial + 1) % totalTestimonials;
        setTestimonial(nextIndex);
    }, 5000);
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('testi-slide-0')) {
        startTestimonialAutoSlide();
    }
});

// 11. PRODUCT IMAGE GALLERY SWITCHER
function switchProductImg(prodId, src, activeIndex) {
    const img = document.getElementById('product-img-' + prodId);
    if (img) {
        img.style.opacity = '0.3';
        setTimeout(() => {
            img.src = src;
            img.style.opacity = '1';
        }, 150);
    }
    
    // Update active dots styling
    const dots = document.querySelectorAll('.select-prod-dot-' + prodId);
    dots.forEach((dot, idx) => {
        if (idx === activeIndex) {
            dot.className = `w-2 h-2 rounded-full bg-primary border-primary border select-prod-dot-${prodId} transition-all`;
        } else {
            dot.className = `w-2 h-2 rounded-full bg-white/70 border-outline border select-prod-dot-${prodId} transition-all`;
        }
    });
}

// 12. REALTIME CHECKOUT FORM VALIDATION
function initRealtimeValidation() {
    const nameInput = document.getElementById('checkout-name');
    const phoneInput = document.getElementById('checkout-phone');
    const addressInput = document.getElementById('checkout-address');
    
    const validateField = (input, validator) => {
        if (!input) return;
        const val = input.value.trim();
        const isValid = validator(val);
        if (val === '') {
            input.classList.remove('border-green-500', 'border-red-500');
            input.classList.add('border-outline-variant');
        } else if (isValid) {
            input.classList.remove('border-red-500', 'border-outline-variant');
            input.classList.add('border-green-500');
        } else {
            input.classList.remove('border-green-500', 'border-outline-variant');
            input.classList.add('border-red-500');
        }
    };
    
    if (nameInput) {
        nameInput.addEventListener('input', () => {
            validateField(nameInput, (v) => v.length >= 2);
        });
    }
    if (phoneInput) {
        phoneInput.addEventListener('input', () => {
            validateField(phoneInput, (v) => /^0\d{9,10}$/.test(v));
        });
    }
    if (addressInput) {
        addressInput.addEventListener('input', () => {
            validateField(addressInput, (v) => v.length >= 10);
        });
    }
}

// 13. GLOBAL WINDOW RESIZE HANDLER FOR NAV INDICATOR
window.addEventListener('resize', () => {
    const activeLink = document.querySelector('header nav a.font-bold');
    const indicator = document.getElementById('nav-indicator');
    if (indicator && activeLink) {
        indicator.style.left = activeLink.offsetLeft + 'px';
        indicator.style.width = activeLink.offsetWidth + 'px';
    }
});

document.addEventListener('DOMContentLoaded', () => {
    initRealtimeValidation();
});

// ============================================================================
// --- STORY SECTION UPGRADES: INTERACTIVE TIMELINE & SIMULATED AUDIO ---
// ============================================================================

const timelineDatabase = {
    '1993': {
        date: 'Cột mốc khởi nghiệp',
        title: 'Năm 1993 - Gắn Bó Với Nghề Nuôi Ong',
        desc: 'Chú Nguyễn Văn Ưng bắt đầu tìm tòi, nhân đàn và đặt những hòm ong nội địa đầu tiên dưới gốc cây nhãn lồng Khoái Châu, Hưng Yên. Thời điểm này đánh dấu cột mốc đặt những viên gạch móng đầu tiên cho sự nghiệp nuôi ong bảo vệ sinh thái của gia đình Chú Ưng suốt 32 năm qua.',
        img: './assets/images/z7934929440576_ef7aade50c075534d3780c11ba32d988.jpg',
        badge: '📸 Ảnh thực tế 100% từ trại ong Chú Ưng',
        checklists: [
            'Khai sinh trại ong Nguyễn Văn Ưng.',
            'Sử dụng giống ong mật nội địa khỏe mạnh nguyên bản.'
        ]
    },
    '2000': {
        date: 'Thời kỳ đổi mới kỹ thuật',
        title: 'Thập niên 2000 - Đổi Mới Kỹ Thuật & Di Đàn',
        desc: 'Bước sang thế kỷ mới, trại ong cải tiến hoàn toàn kỹ thuật chăm sóc ong mật. Chú Ưng đã chủ động di đàn ong đi theo sát từng vụ hoa nhãn chín rộ tại Khoái Châu, Hưng Yên. Đàn ong được nhân lên mạnh mẽ với kỹ thuật nuôi hiện đại.',
        img: './assets/images/z7934925855756_b6fc1c24d7b94b57e239d005e736d75f.jpg',
        badge: '📸 Ảnh thực tế 100% từ trại ong Chú Ưng',
        checklists: [
            'Nâng quy mô lên hơn 40 hòm mật.',
            'Áp dụng kỹ thuật di đàn khai thác mật ong chuyên sâu.'
        ]
    },
    '2023': {
        date: 'Chuyển đổi số & VietGAP',
        title: 'Năm 2023 - VietGAP & Số Hóa Minh Bạch',
        desc: 'Trại ong Chú Ưng chính thức đạt chứng nhận đủ điều kiện an toàn vệ sinh thực phẩm và chuẩn hóa theo mô hình VietGAP. Tiên phong ứng dụng dán QR Code truy xuất xuất xứ trên từng lô sản phẩm để bảo chứng chất lượng và chống hàng giả.',
        img: './assets/images/z7934929452430_4e17b69d29332b14592c3ef2c80ed211.jpg',
        badge: '📸 Ảnh thực tế 100% từ trại ong Chú Ưng',
        checklists: [
            'Đạt chuẩn vệ sinh cơ sở nuôi ong sạch VietGAP.',
            'Số hóa QR Code chống hàng giả đầu tiên tại địa phương.'
        ]
    },
    '2026': {
        date: '32 năm giữ vững giá trị thực',
        title: 'Năm 2026 - 32 Năm Gìn Giữ Vị Ngọt Tự Nhiên',
        desc: 'Trải qua 32 năm làm nghề, cơ sở Mật Ong Chú Ưng duy trì chất lượng mật chín sáp thượng hạng đạt kiểm nghiệm tối ưu. Mật ong được nhiều thế hệ khách hàng cả nước tin tưởng nhờ sự trung thực tuyệt đối trong nuôi ong.',
        img: './assets/images/z7934911151732_4596fb2e7ccbda272ca95195555cbe18.jpg',
        badge: '📸 Ảnh thực tế 100% từ trại ong Chú Ưng',
        checklists: [
            'Quy mô vườn ong mở rộng bền vững hơn 60 đàn.',
            '100% mật chín sáp vít nắp tự nhiên, ẩm độ < 20%.'
        ]
    }
};

let activeStoryYear = '1993';
function switchTimelineYear(year) {
    if (!timelineDatabase[year]) return;
    activeStoryYear = year;
    
    // Update active buttons styling
    const years = ['1993', '2000', '2023', '2026'];
    const activeBtnClass = "w-9 h-9 rounded-full bg-primary text-on-primary font-bold text-xs flex items-center justify-center z-10 shadow transition-all duration-300 relative";
    const inactiveBtnClass = "w-9 h-9 rounded-full bg-surface dark:bg-surface-container border-2 border-outline-variant/60 text-on-surface-variant dark:text-surface-container-highest font-bold text-xs flex items-center justify-center z-10 hover:border-primary transition-all duration-300 relative";
    
    years.forEach((y, idx) => {
        const btn = document.getElementById('btn-timeline-' + y);
        if (btn) {
            btn.className = (y === year) ? activeBtnClass : inactiveBtnClass;
            // Add label bold/normal
            const span = btn.querySelector('span');
            if (span) {
                if (y === year) {
                    span.className = "absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-primary dark:text-primary-fixed-dim";
                } else {
                    span.className = "absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-on-surface-variant dark:text-surface-container-highest";
                }
            }
        }
    });

    // Update connector active line width
    const activeLine = document.getElementById('timeline-active-line');
    if (activeLine) {
        const widths = { '1993': '0%', '2000': '33%', '2023': '66%', '2026': '100%' };
        activeLine.style.width = widths[year];
    }

    // Animate transition on card
    const card = document.getElementById('timeline-card-container');
    if (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            const data = timelineDatabase[year];
            
            // Update image and badge
            const img = document.getElementById('timeline-card-img');
            const badge = document.getElementById('timeline-card-badge');
            if (img) img.src = data.img;
            if (badge) badge.innerHTML = data.badge;

            // Update text elements
            document.getElementById('timeline-card-date').textContent = data.date;
            document.getElementById('timeline-card-title').textContent = data.title;
            document.getElementById('timeline-card-desc').textContent = data.desc;

            // Update checklists
            const listContainer = document.getElementById('timeline-card-checklists');
            if (listContainer) {
                listContainer.innerHTML = '';
                data.checklists.forEach(item => {
                    const li = document.createElement('li');
                    li.className = "flex items-center gap-2 text-xs text-on-surface-variant dark:text-surface-container-highest";
                    li.innerHTML = `
                        <span class="material-symbols-outlined text-[14px] text-green-500 font-bold">check</span>
                        ${item}
                    `;
                    listContainer.appendChild(li);
                });
            }

            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200);
    }
}

// Simulated audio interview variables
let isStoryAudioPlaying = false;
let storyAudioInterval = null;
let storyAudioSubtitlesIndex = 0;
const storyAudioQuotes = [
    "Xin chào quý khách hàng. Tôi là Nguyễn Văn Ưng...",
    "Nghề nuôi ong này tôi gắn bó từ năm 1993, tới nay cũng đã tròn 32 năm...",
    "Tại vườn ong Khoái Châu, tôi luôn dặn bà con xã viên phải tuân thủ nghiêm ngặt 3 Không.",
    "Không thuốc hóa học, Không cho ăn đường khi thu hoạch, và Không vắt mật non khi chưa chín vít sáp.",
    "Bánh tổ ong phải vít sáp kín từ 70% trở lên tôi mới cho quay mật.",
    "Đó là lúc giọt mật đạt độ chín tự nhiên nhất, độ ẩm dưới 20% và dồi dào dinh dưỡng nhất...",
    "Mật ong nhãn Chú Ưng trao gửi là uy tín và sức khỏe của gia đình bạn. Cảm ơn bạn đã tin dùng!"
];

function toggleSimulatedAudio() {
    const playIcon = document.getElementById('story-audio-play-icon');
    const visualizer = document.getElementById('story-audio-visualizer');
    const subtitles = document.getElementById('story-audio-subtitles');
    
    if (isStoryAudioPlaying) {
        // Pause
        isStoryAudioPlaying = false;
        if (playIcon) playIcon.textContent = 'play_arrow';
        if (visualizer) {
            // Stop anim on waves
            const bars = visualizer.querySelectorAll('div');
            bars.forEach(bar => {
                bar.style.animation = 'none';
                bar.style.height = '40%';
            });
        }
        clearInterval(storyAudioInterval);
        stopSpeechSynthesis();
    } else {
        // Play
        isStoryAudioPlaying = true;
        if (playIcon) playIcon.textContent = 'pause';
        if (visualizer) {
            // Start anim on waves
            const bars = visualizer.querySelectorAll('div');
            bars.forEach((bar, idx) => {
                bar.style.animation = `soundWave 1.2s ease-in-out infinite alternate`;
                bar.style.animationDelay = `${idx * 0.15}s`;
            });
        }
        
        storyAudioSubtitlesIndex = 0;
        playSpeechQuote(storyAudioQuotes[storyAudioSubtitlesIndex]);
        typewriterSubtitles(storyAudioQuotes[storyAudioSubtitlesIndex]);
        
        storyAudioInterval = setInterval(() => {
            storyAudioSubtitlesIndex++;
            if (storyAudioSubtitlesIndex >= storyAudioQuotes.length) {
                // End of quotes
                toggleSimulatedAudio();
                if (subtitles) subtitles.textContent = "Nhấp nút Phát để nghe lại câu chuyện đằng sau từng giọt mật chín vít nắp sáp...";
            } else {
                playSpeechQuote(storyAudioQuotes[storyAudioSubtitlesIndex]);
                typewriterSubtitles(storyAudioQuotes[storyAudioSubtitlesIndex]);
            }
        }, 5000);
    }
}

// Text Typewriter animation for subtitles
function typewriterSubtitles(text) {
    const el = document.getElementById('story-audio-subtitles');
    if (!el) return;
    
    el.textContent = '';
    let i = 0;
    const speed = 35; // speed in ms
    
    function type() {
        if (!isStoryAudioPlaying) return;
        if (i < text.length) {
            el.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Browser Web Speech Synthesis for quote voice simulation
let currentSpeechUtterance = null;
function playSpeechQuote(text) {
    try {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            
            // Clean bracket text or extra info for text to speech
            const cleanText = text.replace(/[^a-zA-Z0-9\sÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝàáâãèéêìíòóôõùúýĂăĐđĨĩŨũƠơƯưẠạẢảẤấẦầẨẩẪẫẬậẮắẰằẲẳẴẵẬậẸẹẺẻẼẽẾếỀềỂểỄễỆệỊịỌọỎỏỐốỒồỔổỖỗỘộỚớỜờỞởỠỡỢợỤụỦủỨứỪừỬửỮữỰự]/g, '');
            
            const utterance = new SpeechSynthesisUtterance(cleanText);
            utterance.lang = 'vi-VN'; // Vietnamese voice
            utterance.rate = 0.95; // Slightly slower, more natural
            utterance.pitch = 0.85; // Lower pitch to simulate older male voice
            
            // Try to find a Vietnamese voice
            const voices = window.speechSynthesis.getVoices();
            const viVoice = voices.find(v => v.lang.includes('vi') || v.lang.includes('VI'));
            if (viVoice) {
                utterance.voice = viVoice;
            }
            
            currentSpeechUtterance = utterance;
            window.speechSynthesis.speak(utterance);
        }
    } catch (e) {
        // Fallback silently if speech synthesis fails
    }
}

function stopSpeechSynthesis() {
    try {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    } catch (e) {}
}
