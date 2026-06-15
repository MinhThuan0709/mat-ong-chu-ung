import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 2. Replace Story Image
content = content.replace(
    '<img src="./assets/images/z7934925853295_599d12fd680daf5db0946e17c28079e3.jpg" alt="Truyền thống nuôi ong" class="rounded-2xl honey-shadow object-cover w-full h-[600px]" />',
    '<img src="./assets/images/z7934925894470_eaec20b4a8ddf658eda6c25f188b9167.jpg" alt="Truyền thống nuôi ong" class="rounded-2xl honey-shadow object-cover w-full h-[600px]" />'
)

# 3. Replace Product 1 (350ml)
p1_target = '<img alt="Hũ thủy tinh mật ong 350ml" class="w-full h-full object-cover" src="./assets/images/z7934925853295_599d12fd680daf5db0946e17c28079e3.jpg"/>'
p1_repl = '<img alt="Hũ thủy tinh mật ong 350ml" class="w-full h-full object-cover" src="./assets/images/z7934580344535_6bf190a18e4fd13114821c679960ce88.jpg"/>'
content = content.replace(p1_target, p1_repl)

# 4. Replace Product 2 (500ml)
p2_target = '<img alt="Chai mật ong 500ml" class="w-full h-full object-cover" src="./assets/images/z7934925853295_599d12fd680daf5db0946e17c28079e3.jpg"/>'
p2_repl = '<img alt="Chai mật ong 500ml" class="w-full h-full object-cover" src="./assets/images/z7934580349842_7eb8d1ac5337375cf54455c99053134a.jpg"/>'
content = content.replace(p2_target, p2_repl)

# 5. Replace Product 3 (Combo)
p3_target = '<img alt="Combo quà tặng mật ong Chú Ưng" class="w-full h-full object-cover" src="./assets/images/z7934925853295_599d12fd680daf5db0946e17c28079e3.jpg"/>'
p3_repl = '<img alt="Combo quà tặng mật ong Chú Ưng" class="w-full h-full object-cover" src="./assets/images/z7934580349842_7eb8d1ac5337375cf54455c99053134a.jpg"/>'
content = content.replace(p3_target, p3_repl)

# 6. Replace Gallery Images (there are 6 gallery items)
gal_pattern = re.compile(r'<img alt="Thư viện mật ong" class="w-full h-full object-cover hover:scale-110 transition-transform duration-700" src="./assets/images/z7934925853295_599d12fd680daf5db0946e17c28079e3.jpg"/>')

gallery_images = [
    './assets/images/z7934911151732_4596fb2e7ccbda272ca95195555cbe18.jpg',
    './assets/images/z7934925855756_b6fc1c24d7b94b57e239d005e736d75f.jpg',
    './assets/images/z7934925855887_a3a33da5a8e30775d0c897fc526a36e4.jpg',
    './assets/images/z7934925863518_814bf559f90930aacb3be1aa6af32566.jpg',
    './assets/images/z7934925863613_3aed77ccbd753bf06a1a26852bf9d0ac.jpg',
    './assets/images/z7934925863648_0e498de68546dde0b9497545d501eb25.jpg'
]

def repl(match):
    global gallery_images
    if gallery_images:
        img = gallery_images.pop(0)
        return f'<img alt="Thư viện mật ong" class="w-full h-full object-cover hover:scale-110 transition-transform duration-700" src="{img}"/>'
    return match.group(0)

content = re.sub(gal_pattern, repl, content)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Images replaced successfully!")
