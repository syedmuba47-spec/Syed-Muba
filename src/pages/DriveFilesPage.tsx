import React, { useState, useEffect } from 'react';
import { HardDrive, FileText, Upload, RefreshCw, LogOut, CheckCircle2, AlertCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { initAuth, googleSignIn, getAccessToken, logout } from '../utils/googleDriveAuth';
import { User } from 'firebase/auth';
import { useApp } from '../context/AppContext';

interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  webViewLink?: string;
  createdTime?: string;
}

export const DriveFilesPage: React.FC = () => {
  const { registrations, events } = useApp();
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, accessToken) => {
        setUser(currentUser);
        setToken(accessToken);
        fetchDriveFiles(accessToken);
      },
      () => {
        setUser(null);
        setToken(null);
        setFiles([]);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setError(null);
    try {
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setToken(res.accessToken);
        fetchDriveFiles(res.accessToken);
      }
    } catch (err: any) {
      setError(err.message || 'Google Sign-In failed.');
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setToken(null);
    setFiles([]);
  };

  const fetchDriveFiles = async (accessToken: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://www.googleapis.com/drive/v3/files?pageSize=20&fields=files(id,name,mimeType,webViewLink,createdTime)', {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      if (!response.ok) {
        throw new Error('Failed to fetch files from Google Drive');
      }
      const data = await response.json();
      setFiles(data.files || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load Google Drive files.');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadRegistrationSummary = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to create and upload a Registration Summary file to your Google Drive?'
    );
    if (!confirmed) return;

    if (!token) {
      setError('Please sign in with Google first.');
      return;
    }

    setUploading(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const csvContent = [
        'Registration ID,Event Title,Full Name,Register Number,Department,Email,Status',
        ...registrations.map(r => `"${r.id}","${r.eventTitle}","${r.fullName}","${r.registerNumber}","${r.department}","${r.email}","${r.status}"`)
      ].join('\n');

      const metadata = {
        name: `Takshashila_Registrations_${new Date().toISOString().slice(0, 10)}.csv`,
        mimeType: 'text/csv'
      };

      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
      form.append('file', new Blob([csvContent], { type: 'text/csv' }));

      const response = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: form
      });

      if (!response.ok) {
        throw new Error('Failed to upload file to Google Drive');
      }

      setSuccessMsg('Registration summary successfully uploaded to Google Drive!');
      fetchDriveFiles(token);
    } catch (err: any) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] py-10 px-4">
      <div className="container mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <div className="bg-[#10264A] text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <span className="bg-[#D6AD60] text-[#10264A] px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
              Google Workspace Integration
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-3">
              <HardDrive className="w-8 h-8 text-[#D6AD60]" /> Google Drive Event Resources
            </h1>
            <p className="text-sm text-gray-300">
              Connect your Google Drive account to sync event files, upload participant records, and manage university documents.
            </p>
          </div>

          {user ? (
            <div className="flex items-center gap-4 bg-white/10 p-3 rounded-2xl border border-white/20">
              <img 
                src={user.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'} 
                alt="Profile" 
                className="w-10 h-10 rounded-full object-cover border-2 border-[#D6AD60]"
              />
              <div>
                <div className="font-bold text-sm text-white">{user.displayName || 'Google User'}</div>
                <div className="text-xs text-gray-300 truncate max-w-[180px]">{user.email}</div>
              </div>
              <button
                onClick={handleLogout}
                className="ml-2 p-2 bg-red-500/20 hover:bg-red-500/40 text-red-200 rounded-xl transition-colors"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="gsi-material-button bg-white text-gray-700 px-6 py-3 rounded-xl font-bold text-sm shadow-lg hover:bg-gray-100 transition-all flex items-center gap-3"
            >
              <div className="gsi-material-button-icon">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ width: '20px', height: '20px', display: 'block' }}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                  <path fill="none" d="M0 0h48v48H0z"></path>
                </svg>
              </div>
              <span>Sign in with Google</span>
            </button>
          )}
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-600 text-sm font-semibold flex items-center gap-2">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-2xl text-green-700 text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Content Section */}
        {user ? (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100">
              <div>
                <h3 className="text-xl font-bold text-[#10264A]">Your Google Drive Files</h3>
                <p className="text-xs text-gray-500">Files synced from your authorized Google Drive account.</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleUploadRegistrationSummary}
                  disabled={uploading}
                  className="bg-[#D6AD60] hover:bg-[#c59c50] text-[#10264A] px-4 py-2.5 rounded-xl font-bold text-xs shadow transition-all flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" /> {uploading ? 'Uploading...' : 'Upload Registrations CSV'}
                </button>
                <button
                  onClick={() => token && fetchDriveFiles(token)}
                  disabled={loading}
                  className="p-2.5 bg-gray-100 hover:bg-gray-200 text-[#10264A] rounded-xl transition-colors"
                  title="Refresh files"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {loading ? (
              <div className="py-16 text-center text-gray-500 text-sm">
                Loading files from Google Drive...
              </div>
            ) : files.length === 0 ? (
              <div className="py-16 text-center text-gray-500 text-sm">
                No files found in your Google Drive. Click "Upload Registrations CSV" to create one.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {files.map(file => (
                  <div key={file.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-start gap-3 hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm text-[#10264A] truncate" title={file.name}>{file.name}</h4>
                      <p className="text-[11px] text-gray-400 mt-0.5 truncate">{file.mimeType}</p>
                      {file.webViewLink && (
                        <a 
                          href={file.webViewLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#10264A] hover:text-[#D6AD60]"
                        >
                          Open in Drive <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-sm space-y-4">
            <HardDrive className="w-16 h-16 text-[#D6AD60] mx-auto" />
            <h3 className="text-xl font-bold text-[#10264A]">Connect Google Drive</h3>
            <p className="text-sm text-gray-600 max-w-md mx-auto">
              Sign in with your Google account to view and upload Takshashila event documents and registration summaries directly to Google Drive.
            </p>
            <div className="pt-2">
              <button
                onClick={handleLogin}
                className="bg-[#10264A] text-white px-8 py-3 rounded-xl font-bold text-sm shadow hover:bg-opacity-90 transition-all inline-flex items-center gap-2"
              >
                Sign in with Google
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
