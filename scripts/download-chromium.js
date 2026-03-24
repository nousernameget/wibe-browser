const fs = require('fs');
const path = require('path');
const https = require('https');
const AdmZip = require('adm-zip');

const chromiumUrl = process.env.CHROMIUM_DOWNLOAD_URL
  || 'https://storage.googleapis.com/chrome-for-testing-public/122.0.6261.128/win64/chrome-win64.zip';

const rootDir = path.resolve(__dirname, '..');
const tempDir = path.join(rootDir, 'build', 'tmp');
const zipPath = path.join(tempDir, 'chromium.zip');
const targetDir = path.join(rootDir, 'build', 'chromium');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function cleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function download(url, output) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(output);

    const request = https.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        file.close();
        fs.unlinkSync(output);
        resolve(download(response.headers.location, output));
        return;
      }

      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download Chromium. HTTP ${response.statusCode}`));
        return;
      }

      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    });

    request.on('error', (error) => {
      file.close();
      reject(error);
    });
  });
}

async function main() {
  ensureDir(tempDir);
  cleanDir(targetDir);

  console.log(`Downloading Chromium from: ${chromiumUrl}`);
  await download(chromiumUrl, zipPath);

  console.log('Extracting archive...');
  const archive = new AdmZip(zipPath);
  archive.extractAllTo(targetDir, true);

  fs.rmSync(zipPath, { force: true });
  console.log(`Chromium extracted to: ${targetDir}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
