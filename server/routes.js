const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

module.exports = (io, uploadDir) => {

    // Configure storage
    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, uploadDir)
        },
        filename: function (req, file, cb) {
            // Use originalname but sanitise it lightly or just prefix timestamp
            // Ensuring we keep the connection extension
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
            cb(null, uniqueSuffix + path.extname(file.originalname))
        }
    });

    const upload = multer({ storage: storage });

    // Upload endpoint - Increased limit to 50
    router.post('/upload', upload.array('photos', 50), (req, res) => {
        if (!req.files || req.files.length === 0) {
            return res.status(400).send('No files uploaded.');
        }

        const uploadedUrls = [];

        req.files.forEach(file => {
            const fileUrl = `/uploads/${file.filename}`;
            uploadedUrls.push(fileUrl);

            // Broadcast new photo/video to all connected clients
            io.emit('new_photo', {
                id: Date.now() + Math.random(),
                url: fileUrl,
                type: file.mimetype.startsWith('video') ? 'video' : 'image',
                timestamp: new Date()
            });
        });

        res.json({ success: true, urls: uploadedUrls });
    });

    // List photos endpoint
    router.get('/photos', (req, res) => {
        const fs = require('fs');
        fs.readdir(uploadDir, (err, files) => {
            if (err) {
                return res.json([]);
            }
            // Filter images/videos and map to urls
            // Broadened regex to include webp, svg, tiff, bmp, etc.
            const photos = files
                .filter(file => /\.(jpg|jpeg|png|gif|webp|svg|bmp|tiff|mp4|webm|mov|avi|mkv)$/i.test(file))
                .map(file => ({
                    id: file,
                    url: `/uploads/${file}`,
                    type: /\.(mp4|webm|mov|avi|mkv)$/i.test(file) ? 'video' : 'image'
                }));
            res.json(photos);
        });
    });

    return router;
};
