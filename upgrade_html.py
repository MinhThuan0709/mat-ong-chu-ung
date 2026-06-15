import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Inject Fonts and AOS CSS
head_insertion = '''
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">
    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
'''
if 'fonts.googleapis.com/css2?family=Outfit' not in content:
    content = content.replace('</head>', head_insertion + '\n</head>')

# 2. Inject AOS JS
body_insertion = '''
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script>
      AOS.init({
        duration: 800,
        once: true,
        offset: 100,
      });
      
      // Pollen generator
      const pollenContainer = document.getElementById('pollen-container');
      if (pollenContainer) {
          for (let i = 0; i < 40; i++) {
              let pollen = document.createElement('div');
              pollen.className = 'pollen';
              pollen.style.left = Math.random() * 100 + 'vw';
              pollen.style.animationDuration = (Math.random() * 15 + 10) + 's';
              pollen.style.animationDelay = (Math.random() * 5) + 's';
              pollenContainer.appendChild(pollen);
          }
      }
    </script>
'''
if 'aos.js' not in content:
    content = content.replace('</body>', body_insertion + '\n</body>')

# 3. Enhance Navbar with Glassmorphism
nav_pattern = r'(<nav\s+class="[^"]*)(")'
content = re.sub(nav_pattern, r'\1 sticky top-0 z-[100] bg-surface/85 dark:bg-[#110f0c]/85 backdrop-blur-xl border-b border-outline-variant/30 shadow-sm\2', content, count=1)

# 4. Add Pollen Container to Hero
content = content.replace(
    '<section id="section-home" class="tab-content flex flex-col md:flex-row items-center gap-8 md:gap-16 relative">',
    '<section id="section-home" class="tab-content flex flex-col md:flex-row items-center gap-8 md:gap-16 relative">\n            <div id="pollen-container" class="absolute inset-0 overflow-hidden pointer-events-none z-10"></div>'
)

# 5. Add AOS attributes to major elements
content = content.replace('class="bg-surface dark:bg-surface-container-low p-8 rounded-lg', 'data-aos="fade-up" class="bg-surface dark:bg-surface-container-low p-8 rounded-lg')
content = content.replace('class="bg-surface dark:bg-surface-container-low border border-outline-variant/30', 'data-aos="fade-up" class="bg-surface dark:bg-surface-container-low border border-outline-variant/30')
content = content.replace('<div class="relative bg-surface dark:bg-surface-container-low rounded-2xl honey-shadow border border-outline-variant/30 overflow-hidden">', '<div data-aos="zoom-in" class="relative bg-surface dark:bg-surface-container-low rounded-2xl honey-shadow border border-outline-variant/30 overflow-hidden">')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)
print("HTML visual enhancements applied successfully!")
