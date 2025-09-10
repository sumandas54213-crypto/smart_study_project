// googleDriveService.js
// Service to authenticate and fetch files from Google Drive using a service account

const { google } = require('googleapis');
const path = require('path');
const fs = require('fs');

const SCOPES = ['https://www.googleapis.com/auth/drive.readonly'];

let driveClient = null;

function getKeyFilePath() {
  const envPath = process.env.DRIVE_KEYFILE || process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (envPath) return envPath;
  return path.join(__dirname, '../config/your-service-account-key.json');
}

function ensureDriveClient() {
  if (driveClient) return driveClient;
  const keyFilePath = getKeyFilePath();
  if (!fs.existsSync(keyFilePath)) {
    throw new Error('Google Drive key file not found. Set DRIVE_KEYFILE or GOOGLE_APPLICATION_CREDENTIALS.');
  }
  const auth = new google.auth.GoogleAuth({ keyFile: keyFilePath, scopes: SCOPES });
  driveClient = google.drive({ version: 'v3', auth });
  return driveClient;
}

async function getFileStream(fileId) {
  try {
    const drive = ensureDriveClient();
    const res = await drive.files.get({ fileId, alt: 'media' }, { responseType: 'stream' });
    return res.data;
  } catch (err) {
    throw err;
  }
}

module.exports = { getFileStream };
