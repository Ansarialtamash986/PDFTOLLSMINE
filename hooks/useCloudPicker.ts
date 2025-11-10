import { useState, useCallback, useEffect } from 'react';
import { CLOUD_CONFIG } from '../config';

export const useCloudPicker = (onFilesSelected: (files: File[]) => void) => {
  const [googleApiLoaded, setGoogleApiLoaded] = useState(false);
  const [dropboxApiLoaded, setDropboxApiLoaded] = useState(false);
  
  // Effect to load Google Picker API
  useEffect(() => {
    const handleGapiLoad = () => {
      window.gapi.load('client:picker', () => {
        setGoogleApiLoaded(true);
      });
    };
    
    // gapi.js is loaded in index.html, so we just wait for it
    if(window.gapi) {
        handleGapiLoad();
    } else {
        // Fallback in case it's not loaded yet
        const script = document.querySelector('script[src="https://apis.google.com/js/api.js"]');
        script?.addEventListener('load', handleGapiLoad);
    }
  }, []);

  // Effect to load Dropbox Chooser API
  useEffect(() => {
    if (window.Dropbox) {
      setDropboxApiLoaded(true);
      return;
    }
    const script = document.createElement('script');
    script.src = `https://www.dropbox.com/static/api/2/dropins.js`;
    script.id = 'dropboxjs';
    script.setAttribute('data-app-key', CLOUD_CONFIG.DROPBOX_APP_KEY);
    script.async = true;
    script.onload = () => {
      setDropboxApiLoaded(true);
    };
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);
  
  const fetchFile = async (url: string, name: string, token: string): Promise<File> => {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const blob = await response.blob();
    return new File([blob], name, { type: blob.type });
  };

  const handleGoogleDrivePick = useCallback(() => {
    if (!googleApiLoaded) {
      alert("Google Drive API is not loaded yet. Please try again in a moment.");
      return;
    }
    if (!CLOUD_CONFIG.GOOGLE_API_KEY || !CLOUD_CONFIG.GOOGLE_CLIENT_ID || CLOUD_CONFIG.GOOGLE_API_KEY === 'YOUR_GOOGLE_API_KEY') {
      alert('Google Drive integration is not configured. Please add your API Key and Client ID to config.ts.');
      return;
    }

    const showPicker = () => {
      const picker = new window.google.picker.PickerBuilder()
        .addView(window.google.picker.ViewId.DOCS)
        .setOAuthToken(window.gapi.auth.getToken().access_token)
        .setDeveloperKey(CLOUD_CONFIG.GOOGLE_API_KEY)
        .setCallback(async (data: any) => {
          if (data[window.google.picker.Action.PICKED]) {
            const files = await Promise.all(
              data[window.google.picker.Response.DOCUMENTS].map((doc: any) =>
                fetchFile(
                  `https://www.googleapis.com/drive/v3/files/${doc.id}?alt=media`,
                  doc.name,
                  window.gapi.auth.getToken().access_token
                )
              )
            );
            onFilesSelected(files);
          }
        })
        .build();
      picker.setVisible(true);
    };

    window.gapi.auth.authorize(
      {
        client_id: CLOUD_CONFIG.GOOGLE_CLIENT_ID,
        scope: ['https://www.googleapis.com/auth/drive.readonly'],
        immediate: false,
      },
      (authResult: any) => {
        if (authResult && !authResult.error) {
          showPicker();
        } else {
          alert('Authentication with Google Drive failed. Please try again.');
          console.error('Google Auth Error:', authResult.error);
        }
      }
    );
  }, [googleApiLoaded, onFilesSelected]);


  const handleDropboxPick = useCallback(() => {
    if (!dropboxApiLoaded) {
      alert("Dropbox API is not loaded yet. Please try again in a moment.");
      return;
    }
    if (!CLOUD_CONFIG.DROPBOX_APP_KEY || CLOUD_CONFIG.DROPBOX_APP_KEY === 'YOUR_DROPBOX_APP_KEY') {
      alert('Dropbox integration is not configured. Please add your App Key to config.ts.');
      return;
    }

    window.Dropbox.choose({
      success: async (files: any[]) => {
        const fileObjects = await Promise.all(
          files.map(async (file) => {
            const response = await fetch(file.link);
            const blob = await response.blob();
            return new File([blob], file.name, { type: blob.type });
          })
        );
        onFilesSelected(fileObjects);
      },
      linkType: 'direct',
      multiselect: true,
    });
  }, [dropboxApiLoaded, onFilesSelected]);

  return { handleGoogleDrivePick, handleDropboxPick };
};
