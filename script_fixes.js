const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\Divya Prabha\\Desktop\\corrections\\IoT_Product_Development_Firmware_Engineering_Firm';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(f => {
    const filePath = path.join(dir, f);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Replace fa-twitter with fa-x-twitter
    content = content.replace(/fa-brands fa-twitter/g, 'fa-brands fa-x-twitter');
    
    // Task 1: home-2.html Engagement Models section CTA
    if (f === 'home-2.html') {
        // Change btn-outline to btn-primary around line 263
        // We will just do a replacement if it's within the specific card
        content = content.replace(/<h3>Staff Augmentation<\/h3>[\s\S]*?<a href="contact.html" class="btn btn-outline">Inquire Now<\/a>/, match => {
            return match.replace('btn btn-outline', 'btn btn-primary');
        });
    }

    // Task 2: blog.html Latest Articles Load More button
    if (f === 'blog.html') {
        content = content.replace(/<button class="btn btn-outline">Load More Articles<\/button>/, '<button class="btn btn-primary">Load More Articles</button>');
    }

    if (content !== original) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated ${f}`);
    }
});
console.log('Done');
