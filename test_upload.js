const fs = require('fs');
const http = require('http');
const path = require('path');

// 1x1 transparent PNG
const pngBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');
const filePath = path.join(__dirname, 'test_image.png');
fs.writeFileSync(filePath, pngBuffer);

const boundary = '----WebKitFormBoundary7MA4YWxkTrZu0gW';

const postDataStart = [
    '--' + boundary,
    'Content-Disposition: form-data; name="photo"; filename="test_image.png"',
    'Content-Type: image/png',
    '',
    ''
].join('\r\n');

const postDataEnd = '\r\n--' + boundary + '--\r\n';

const options = {
    hostname: '192.168.0.181',
    port: 3000,
    path: '/api/upload',
    method: 'POST',
    headers: {
        'Content-Type': 'multipart/form-data; boundary=' + boundary,
        'Content-Length': Buffer.byteLength(postDataStart) + pngBuffer.length + Buffer.byteLength(postDataEnd)
    }
};

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    res.on('data', (chunk) => {
        console.log(`BODY: ${chunk}`);
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
});

req.write(postDataStart);
req.write(pngBuffer);
req.write(postDataEnd);
req.end();
