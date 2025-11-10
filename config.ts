// config.ts

// IMPORTANT: To enable Google Drive and Dropbox integration, you must obtain
// your own API keys and fill them in below.

export const CLOUD_CONFIG = {
  // To get a Google API Key and Client ID:
  // 1. Go to the Google Cloud Console: https://console.cloud.google.com/
  // 2. Create a new project.
  // 3. Go to "APIs & Services" > "Credentials".
  // 4. Create an "API key" and a "OAuth 2.0 Client ID" for a Web application.
  // 5. For the Client ID, add your development and production URLs to the "Authorized JavaScript origins".
  // 6. Enable the "Google Picker API" in the "Library" section.
  GOOGLE_API_KEY: 'YOUR_GOOGLE_API_KEY', // Replace with your API Key
  GOOGLE_CLIENT_ID: 'YOUR_GOOGLE_CLIENT_ID', // Replace with your Client ID

  // To get a Dropbox App Key:
  // 1. Go to the Dropbox App Console: https://www.dropbox.com/developers/apps
  // 2. Create a new app with "Scoped access".
  // 3. Choose "App folder" or "Full Dropbox" access.
  // 4. Give your app a name.
  // 5. In your app's settings, add your development and production URLs to the "Chooser/Saver domains".
  DROPBOX_APP_KEY: 'YOUR_DROPBOX_APP_KEY', // Replace with your App Key
};

export const APP_CONFIG = {
    CONTACT_EMAIL: 'support@pdftools.com'
};