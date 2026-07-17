const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\Divya Prabha\\Desktop\\corrections\\IoT_Product_Development_Firmware_Engineering_Firm';

const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

htmlFiles.forEach(f => {
    const filePath = path.join(dir, f);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Replace FA 6.4.0 with 6.5.1
    content = content.replace(/font-awesome\/6\.4\.0\/css\/all\.min\.css/g, 'font-awesome/6.5.1/css/all.min.css');

    if (content !== original) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated FontAwesome in ${f}`);
    }
});
