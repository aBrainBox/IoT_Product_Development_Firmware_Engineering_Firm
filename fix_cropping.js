const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\Divya Prabha\\Desktop\\corrections\\IoT_Product_Development_Firmware_Engineering_Firm';

// 1. Fix all HTML files
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

htmlFiles.forEach(f => {
    const filePath = path.join(dir, f);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Replace hardcoded heights with aspect-ratio for background images to prevent cropping
    content = content.replace(/height:\s*\d+px;\s*background:\s*url\(([^)]+)\)\s*center\/cover;/g, 
                              'aspect-ratio: 16/9; background: url($1) center/cover;');

    if (content !== original) {
        fs.writeFileSync(filePath, content);
        console.log(`Fixed images in ${f}`);
    }
});

// 2. Fix style.css for blog page 2nd section (.featured-blog-img)
const stylePath = path.join(dir, 'style.css');
if (fs.existsSync(stylePath)) {
    let styleContent = fs.readFileSync(stylePath, 'utf8');
    let originalStyle = styleContent;

    styleContent = styleContent.replace(/\.featured-blog-img\s*\{\s*min-height:\s*250px;\s*\}/, 
                                        '.featured-blog-img {\n    aspect-ratio: 16/9;\n    min-height: auto;\n  }');
    
    if (styleContent !== originalStyle) {
        fs.writeFileSync(stylePath, styleContent);
        console.log('Fixed style.css for featured-blog-img');
    }
}
