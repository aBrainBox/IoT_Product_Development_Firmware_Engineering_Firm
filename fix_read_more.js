const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\Divya Prabha\\Desktop\\corrections\\IoT_Product_Development_Firmware_Engineering_Firm';
const filePath = path.join(dir, 'blog.html');

let content = fs.readFileSync(filePath, 'utf8');

// The replacement regex needs to handle the newline and whitespace
content = content.replace(/<a href="blog-details\.html"\s+style="color: var\(--color-primary\); text-decoration: none; font-weight: 600;">Read More<\/a>/g, '<a href="blog-details.html" class="btn btn-primary">Read More</a>');

fs.writeFileSync(filePath, content);
console.log('Fixed Read More buttons in blog.html');
