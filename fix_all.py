import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ============================================================
# FIX 1: Remove injected glassmorphism classes from inner <nav>
# The sticky/backdrop-blur classes were wrongly added to the
# inner desktop nav instead of the header. The header (line 94)
# already has: fixed top-0 w-full z-30 bg-surface/80 backdrop-blur-md
# ============================================================
bad_nav = 'class="hidden md:flex gap-8 items-center font-semibold text-sm sticky top-0 z-[100] bg-surface/85 dark:bg-[#110f0c]/85 backdrop-blur-xl border-b border-outline-variant/30 shadow-sm"'
good_nav = 'class="hidden md:flex gap-8 items-center font-semibold text-sm"'
if bad_nav in content:
    content = content.replace(bad_nav, good_nav)
    changes += 1
    print("[FIX 1] Removed conflicting glassmorphism from inner <nav>")

# ============================================================
# FIX 1b: Upgrade the <header> itself with proper glassmorphism
# Change z-30 to z-50, and ensure backdrop-blur is strong
# ============================================================
old_header = 'class="fixed top-0 w-full z-30 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md border-b border-outline-variant/30 dark:border-outline/30 honey-shadow transition-all duration-300"'
new_header = 'class="fixed top-0 w-full z-50 bg-surface/80 dark:bg-[#110f0c]/85 backdrop-blur-xl border-b border-outline-variant/20 dark:border-outline/20 shadow-sm transition-all duration-300"'
if old_header in content:
    content = content.replace(old_header, new_header)
    changes += 1
    print("[FIX 1b] Upgraded <header> with proper glassmorphism")

# ============================================================
# FIX 2: Inject pollen-container into the Hero section
# The previous script failed because the target string didn't match
# ============================================================
hero_section = '<section class="tab-content" id="section-home">'
hero_with_pollen = '<section class="tab-content" id="section-home">\n            <!-- Floating Pollen Particles -->'

# Check if pollen-container already exists
if 'id="pollen-container"' not in content:
    # Find the hero div right after section-home and inject pollen there
    hero_div = '<div class="relative min-h-[75vh] flex items-center overflow-hidden px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto py-12">'
    hero_div_with_pollen = '<div class="relative min-h-[75vh] flex items-center overflow-hidden px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto py-12">\n                <div id="pollen-container" class="absolute inset-0 overflow-hidden pointer-events-none z-[5]"></div>'
    if hero_div in content:
        content = content.replace(hero_div, hero_div_with_pollen)
        changes += 1
        print("[FIX 2] Injected #pollen-container into Hero section")

# ============================================================
# FIX 3: Replace Hero image with AI-generated hero
# The previous script looked for wrong alt/class attributes
# ============================================================
old_hero_img = 'src="./assets/images/z7934925853295_599d12fd680daf5db0946e17c28079e3.jpg"'
# Only replace the FIRST occurrence (Hero section, not gallery)
hero_img_context = 'alt="Sản phẩm mật ong Chú Ưng Hưng Yên" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="./assets/images/z7934925853295_599d12fd680daf5db0946e17c28079e3.jpg"'
new_hero_img_context = 'alt="Sản phẩm mật ong Chú Ưng Hưng Yên" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="./assets/images/ai_hero.png"'
if hero_img_context in content:
    content = content.replace(hero_img_context, new_hero_img_context, 1)
    changes += 1
    print("[FIX 3] Applied AI hero image to Hero banner")

# ============================================================
# FIX 4: Add data-aos to Product 2 (Chai 500ml)
# Product 2 has border-2 border-primary instead of normal border
# ============================================================
old_p2 = '<div class="bg-surface dark:bg-surface-container-low border-2 border-primary rounded-lg overflow-hidden honey-shadow hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative">'
new_p2 = '<div data-aos="fade-up" class="bg-surface dark:bg-surface-container-low border-2 border-primary rounded-lg overflow-hidden honey-shadow hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative">'
if old_p2 in content:
    content = content.replace(old_p2, new_p2)
    changes += 1
    print("[FIX 4] Added data-aos to Product 2 (Chai 500ml)")

# ============================================================
# FIX 5: Add AOS animations to Gallery items and Story images
# ============================================================
# Gallery items
old_gal = 'class="gal-item masonry-item'
new_gal = 'data-aos="fade-up" class="gal-item masonry-item'
if 'data-aos="fade-up" class="gal-item' not in content:
    content = content.replace(old_gal, new_gal)
    changes += 1
    print("[FIX 5] Added data-aos to Gallery items")

# Story section heading
old_story_h1 = '<h1 class="text-4xl font-extrabold text-primary dark:text-primary-fixed-dim">Câu Chuyện Về Chú Ưng</h1>'
new_story_h1 = '<h1 data-aos="fade-up" class="text-4xl font-extrabold text-primary dark:text-primary-fixed-dim">Câu Chuyện Về Chú Ưng</h1>'
if new_story_h1 not in content:
    content = content.replace(old_story_h1, new_story_h1)
    changes += 1
    print("[FIX 5b] Added data-aos to Story heading")

# ============================================================
# FIX 6: Remove duplicate font loading (Plus Jakarta Sans is
# no longer primary, Outfit is the new body font)
# ============================================================
old_font_link = '    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Work+Sans:wght@400;500;600&display=swap" rel="stylesheet"/>'
new_font_link = '    <link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600&display=swap" rel="stylesheet"/>'
if old_font_link in content:
    content = content.replace(old_font_link, new_font_link)
    changes += 1
    print("[FIX 6] Removed redundant Plus Jakarta Sans font loading")

# ============================================================
# FIX 7: Update Tailwind config to use Outfit as sans-serif
# ============================================================
old_font_config = "sans: ['Plus Jakarta Sans', 'sans-serif'],"
new_font_config = "sans: ['Outfit', 'sans-serif'],"
if old_font_config in content:
    content = content.replace(old_font_config, new_font_config)
    changes += 1
    print("[FIX 7] Updated Tailwind font config to Outfit")

# ============================================================
# FIX 8: Add AOS to the map section
# ============================================================
old_map = '<div class="py-20 px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto">'
new_map = '<div data-aos="fade-up" class="py-20 px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto">'
if old_map in content and 'data-aos="fade-up" class="py-20' not in content:
    content = content.replace(old_map, new_map, 1)
    changes += 1
    print("[FIX 8] Added data-aos to Map section")

# ============================================================
# FIX 9: Add AOS to the Video section
# ============================================================
old_video_section = '<div class="relative w-full aspect-video rounded-lg overflow-hidden honey-shadow border border-outline-variant/30 dark:border-outline/30 mt-4 group">'
new_video_section = '<div data-aos="zoom-in" class="relative w-full aspect-video rounded-lg overflow-hidden honey-shadow border border-outline-variant/30 dark:border-outline/30 mt-4 group">'
if old_video_section in content:
    content = content.replace(old_video_section, new_video_section)
    changes += 1
    print("[FIX 9] Added data-aos to Video section")

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print(f"\n=== DONE: {changes} fixes applied successfully! ===")
