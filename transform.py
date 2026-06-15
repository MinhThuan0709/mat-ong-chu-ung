import re
with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update Gallery Grid to Masonry
content = content.replace(
    '<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" id="gallery-grid">',
    '<div class="masonry-grid w-full" id="gallery-grid">'
)

# 2. Add masonry-item class to gal-item
content = content.replace('class="gal-item ', 'class="gal-item masonry-item ')

# 3. Enhance Product 1
p1_target = '<div class="bg-surface dark:bg-surface-container-low border border-outline-variant/30 dark:border-outline/30 rounded-lg overflow-hidden honey-shadow hover:-translate-y-1 transition-all duration-300 flex flex-col h-full tilt-card">'
p1_repl = '<div class="bg-surface dark:bg-surface-container-low border border-outline-variant/30 dark:border-outline/30 rounded-lg overflow-hidden honey-shadow hover:-translate-y-1 transition-all duration-300 flex flex-col h-full tilt-card relative"><div class="product-ribbon ribbon-new">Mới Vắt</div>'
content = content.replace(p1_target, p1_repl, 1) # only replace first occurrence

# 4. Enhance Product 2
p2_target = '<span class="absolute top-0 right-0 bg-primary text-on-primary font-label font-bold text-[10px] uppercase tracking-wider px-3.5 py-1.5 rounded-bl">Bán Chạy Nhất</span>'
p2_repl = '<div class="product-ribbon ribbon-bestseller">Bán Chạy</div>'
content = content.replace(p2_target, p2_repl)

# 5. Enhance Product 3 (now p1_target is modified so we can replace it safely)
p3_repl = '<div class="bg-surface dark:bg-surface-container-low border border-outline-variant/30 dark:border-outline/30 rounded-lg overflow-hidden honey-shadow hover:-translate-y-1 transition-all duration-300 flex flex-col h-full tilt-card relative"><div class="product-ribbon ribbon-bestseller" style="background:#fd8a3e">Premium</div>'
content = content.replace(p1_target, p3_repl)

# 6. Add Rating and NSX/HSD
title_pattern = re.compile(r'(<h3 class="font-bold text-lg text-primary dark:text-primary-fixed-dim">.*?</h3>)')
rating_html = r'\1\n                                <div class="flex flex-col gap-0.5 mt-1"><div class="flex items-center text-[10px] text-[#f2a900]"><span class="material-symbols-outlined text-sm fill-icon">star</span><span class="material-symbols-outlined text-sm fill-icon">star</span><span class="material-symbols-outlined text-sm fill-icon">star</span><span class="material-symbols-outlined text-sm fill-icon">star</span><span class="material-symbols-outlined text-sm fill-icon">star</span><span class="text-on-surface-variant dark:text-surface-container-highest ml-1 font-bold">(99+)</span></div><div class="text-[11px] font-label font-semibold text-secondary dark:text-inverse-primary bg-secondary-container/20 px-2 py-0.5 rounded w-fit mt-1 border border-secondary-container/30">NSX: 14/06/2026 | HSD: 24 Tháng</div></div>'
content = re.sub(title_pattern, rating_html, content)

# 7. Upgrade buttons
btn_pattern1 = 'class="bg-secondary text-on-secondary font-bold text-xs px-4 py-2 rounded hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center gap-1.5 shadow"'
btn_pattern2 = 'class="bg-primary text-on-primary font-bold text-xs px-4 py-2 rounded hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center gap-1.5 shadow"'
new_btn = 'class="btn-premium-cart text-white font-bold text-xs px-5 py-3 rounded-full flex items-center gap-2 shadow-md w-full justify-center group"'
content = content.replace(btn_pattern1, new_btn)
content = content.replace(btn_pattern2, new_btn)

# 8. Upgrade cart icon
icon_pattern = '<span class="material-symbols-outlined text-sm">shopping_cart</span> Thêm vào giỏ'
new_icon = '<span class="material-symbols-outlined text-sm cart-icon-slide">shopping_cart</span> Thêm vào giỏ'
content = content.replace(icon_pattern, new_icon)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)
print("HTML transformation complete!")
