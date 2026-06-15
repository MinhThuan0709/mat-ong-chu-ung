import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update Hero Image
content = content.replace(
    '<img src="./assets/images/z7934925853295_599d12fd680daf5db0946e17c28079e3.jpg" alt="Mật ong nguyên chất" class="rounded-2xl honey-shadow object-cover w-full h-[500px]" />',
    '<img src="./assets/images/ai_hero.png" alt="Mật ong nguyên chất" class="rounded-2xl honey-shadow object-cover w-full h-[500px]" />'
)

# 2. Update Story Image
content = content.replace(
    '<img src="./assets/images/z7934925894470_eaec20b4a8ddf658eda6c25f188b9167.jpg" alt="Truyền thống nuôi ong" class="rounded-2xl honey-shadow object-cover w-full h-[600px]" />',
    '<img src="./assets/images/ai_beekeeper.png" alt="Truyền thống nuôi ong" class="rounded-2xl honey-shadow object-cover w-full h-[600px]" />'
)

# 3. Update Combo Gift Box Image
# We only want to replace the Combo product image, not the 500ml bottle (if it shares the old image).
combo_target = '<img alt="Combo quà tặng mật ong Chú Ưng" class="w-full h-full object-cover" src="./assets/images/z7934580349842_7eb8d1ac5337375cf54455c99053134a.jpg"/>'
combo_repl = '<img alt="Combo quà tặng mật ong Chú Ưng" class="w-full h-full object-cover" src="./assets/images/ai_premium_gift.png"/>'
content = content.replace(combo_target, combo_repl)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("AI images injected into HTML successfully!")
