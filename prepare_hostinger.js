const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("🚀 Starting Hostinger Bundle Prep...");

const deployDir = path.join(__dirname, 'deploy');

// 1. Clean deploy dir
if (fs.existsSync(deployDir)) {
    fs.rmSync(deployDir, { recursive: true, force: true });
}
fs.mkdirSync(deployDir);

// 2. Build Client
console.log("📦 Building React Frontend...");
try {
    execSync('npm run build', { stdio: 'inherit', cwd: path.join(__dirname, 'client') });
} catch (e) {
    console.error("❌ Build failed");
    process.exit(1);
}

// 3. Copy Server Files
console.log("📂 Copying Server Code...");
const serverFiles = ['index.js', 'routes.js'];
serverFiles.forEach(file => {
    const src = path.join(__dirname, 'server', file);
    const dest = path.join(deployDir, file);
    let content = fs.readFileSync(src, 'utf8');

    // MODIFY index.js to point to local 'public' folder instead of ../client/dist
    if (file === 'index.js') {
        content = content.replace(
            "path.join(__dirname, '../client/dist')",
            "path.join(__dirname, 'public')"
        );
    }

    fs.writeFileSync(dest, content);
});

// 4. Copy Build to public
console.log("moved dist to public...");
const distDir = path.join(__dirname, 'client', 'dist');
const publicDir = path.join(deployDir, 'public');
fs.cpSync(distDir, publicDir, { recursive: true });

// 5. Create production package.json
console.log("📝 Creating package.json...");
const packageJson = {
    "name": "social-wall-prod",
    "version": "1.0.0",
    "main": "index.js",
    "scripts": {
        "start": "node index.js"
    },
    "dependencies": {
        "cors": "^2.8.5",
        "express": "^4.21.2",
        "multer": "^1.4.5-lts.1",
        "socket.io": "^4.8.1"
    },
    "engines": {
        "node": ">=16.0.0"
    }
};
fs.writeFileSync(path.join(deployDir, 'package.json'), JSON.stringify(packageJson, null, 2));

console.log("✅ DONE! The 'deploy' folder is ready.");
console.log("👉 Zip the contents of 'deploy' (not the folder itself, select files inside -> zip) and upload to Hostinger.");
