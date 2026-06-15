css_appendix = '''

/* --- PREMIUM VISUAL UPGRADES --- */
/* 1. Global Typography Settings */
body {
    font-family: 'Outfit', sans-serif !important;
}

h1, h2, h3, .font-serif, .logo-text {
    font-family: 'Playfair Display', serif !important;
}

/* 2. Deep Dark Mode Overrides (OLED Mocha) */
.dark body {
    background-color: #110f0c !important;
    color: #e6e2da !important;
}
.dark .bg-surface {
    background-color: #1a1713 !important;
}
.dark .bg-surface-container {
    background-color: #211e18 !important;
}
.dark .bg-surface-container-low {
    background-color: #161410 !important;
}

/* 3. Pollen Animation (Hero Section) */
.pollen {
    position: absolute;
    width: 3px;
    height: 3px;
    background-color: rgba(253, 186, 116, 0.6);
    border-radius: 50%;
    filter: blur(1px);
    bottom: -10px;
    animation: float-up infinite linear;
}

@keyframes float-up {
    0% {
        transform: translateY(0) translateX(0);
        opacity: 0;
    }
    10% {
        opacity: 1;
    }
    90% {
        opacity: 1;
    }
    100% {
        transform: translateY(-100vh) translateX(50px);
        opacity: 0;
    }
}
'''

with open('css/styles.css', 'a', encoding='utf-8') as f:
    f.write(css_appendix)

print("CSS enhancements applied!")
