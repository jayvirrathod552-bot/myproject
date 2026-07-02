const fs = require('fs');

const filePath = 'src/lib/products.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Regex to find the source.unsplash.com URLs
// Example: https://source.unsplash.com/featured/400x400?messenger-bag&sig=1
const regex = /https:\/\/source\.unsplash\.com\/featured\/400x400\?([^&]+)&sig=(\d+)/g;

// Replace with LoremFlickr which is more stable
content = content.replace(regex, (match, keyword, id) => {
    return `https://loremflickr.com/400/400/${keyword}?lock=${id}`;
});

fs.writeFileSync(filePath, content);
console.log('Fixed product images in src/lib/products.ts');
