import { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  ExternalLink,
  File,
  FileAudio,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
  Folder,
  FolderPlus,
  HardDrive,
  Loader2,
  LogOut,
  Paperclip,
  Pencil,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  clearDriveAccessToken,
  initDriveAuth,
  signInWithGoogleDrive,
  signOutGoogleDrive,
} from '../utils/googleDriveAuth';
import {
  classifyDriveMimeType,
  createDriveFolder,
  DRIVE_FOLDER_MIME,
  formatDriveFileSize,
  formatDriveModifiedDate,
  listDriveFiles,
  renameDriveFile,
  trashDriveFile,
  uploadFileToDrive,
  type DriveFileCategoryFilter,
  type DriveFileItem,
} from '../utils/googleDriveApi';

interface ClientDrivePortalProps {
  attachedFiles: DriveFileItem[];
  onAttachFilesToQuote: (files: DriveFileItem[]) => void;
  onBackHome: () => void;
}

interface FolderCrumb {
  id: string;
  name: string;
}

type PendingMutation =
  | { type: 'trash'; file: DriveFileItem }
  | { type: 'rename'; file: DriveFileItem; proposedName: string };

const CATEGORY_TABS: Array<{ id: DriveFileCategoryFilter; label: string }> = [
  { id: 'all', label: 'All Files' },
  { id: 'folders', label: 'Folders' },
  { id: 'documents', label: 'Docs & PDFs' },
  { id: 'spreadsheets', label: 'Spreadsheets' },
  { id: 'media', label: 'Video & Audio' },
];

function GoogleLogoSvg() {
  return (
    <svg
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
      <path fill="none" d="M0 0h48v48H0z" />
    </svg>
  );
}

function DriveItemIcon({ mimeType }: { mimeType: string }) {
  const { kind } = classifyDriveMimeType(mimeType);
  switch (kind) {
    case 'folder':
      return <Folder className="h-5 w-5 text-[var(--kk-accent-gold)] shrink-0" aria-hidden="true" />;
    case 'sheet':
      return <FileSpreadsheet className="h-5 w-5 text-emerald-500 shrink-0" aria-hidden="true" />;
    case 'doc':
    case 'pdf':
      return <FileText className="h-5 w-5 text-[var(--kk-accent-blue)] shrink-0" aria-hidden="true" />;
    case 'video':
      return <FileVideo className="h-5 w-5 text-[var(--kk-accent-teal)] shrink-0" aria-hidden="true" />;
    case 'audio':
      return <FileAudio className="h-5 w-5 text-[var(--kk-accent-purple)] shrink-0" aria-hidden="true" />;
    case 'image':
      return <FileImage className="h-5 w-5 text-[var(--kk-accent-gold)] shrink-0" aria-hidden="true" />;
    default:
      return <File className="h-5 w-5 text-[var(--kk-ink-muted)] shrink-0" aria-hidden="true" />;
  }
}

export default function ClientDrivePortal({
  attachedFiles,
  onAttachFilesToQuote,
  onBackHome,
}: ClientDrivePortalProps) {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [driveError, setDriveError] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const [folderPath, setFolderPath] = useState<FolderCrumb[]>([{ id: 'root', name: 'My Drive' }]);
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<DriveFileCategoryFilter>('all');

  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set(attachedFiles.map((f) => f.id)),
  );
  const [selectedFileMap, setSelectedFileMap] = useState<Map<string, DriveFileItem>>(() => {
    const map = new Map<string, DriveFileItem>();
    for (const f of attachedFiles) {
      map.set(f.id, f);
    }
    return map;
  });

  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [showNewFolderInput, setShowNewFolderInput] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const [pendingMutation, setPendingMutation] = useState<PendingMutation | null>(null);
  const [isMutating, setIsMutating] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentFolder = folderPath[folderPath.length - 1];

  useEffect(() => {
    const unsubscribe = initDriveAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      },
    );
    return unsubscribe;
  }, []);

  const fetchFiles = useCallback(
    async (activeToken: string) => {
      setIsLoadingFiles(true);
      setDriveError(null);
      const res = await listDriveFiles(activeToken, {
        folderId: currentFolder.id,
        searchQuery: appliedSearch,
        category: categoryFilter,
      });

      setIsLoadingFiles(false);
      if (res.isUnauthorized) {
        clearDriveAccessToken();
        setToken(null);
        setNeedsAuth(true);
        setAuthNotice('Your Google Drive session expired. Please sign in again to continue.');
        return;
      }

      if (!res.ok) {
        setDriveError(res.error ?? 'Failed to load files from Google Drive.');
        return;
      }

      setFiles(res.data ?? []);
    },
    [appliedSearch, categoryFilter, currentFolder.id],
  );

  useEffect(() => {
    if (!needsAuth && token) {
      void fetchFiles(token);
    }
  }, [needsAuth, token, fetchFiles]);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    setAuthNotice(null);
    setDriveError(null);
    try {
      const result = await signInWithGoogleDrive();
      setUser(result.user);
      setToken(result.accessToken);
      setNeedsAuth(false);
    } catch (err) {
      const message =
        err instanceof Error && err.message.includes('popup-closed-by-user')
          ? 'Sign-in pop-up was closed before completing. Please try again.'
          : 'Sign-in was cancelled or blocked by your browser. Please allow pop-ups and try again.';
      setAuthNotice(message);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOutGoogleDrive();
    setUser(null);
    setToken(null);
    setFiles([]);
    setNeedsAuth(true);
    setStatusBanner(null);
    setDriveError(null);
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAppliedSearch(searchInput.trim());
  };

  const handleToggleSelect = (file: DriveFileItem) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(file.id)) {
        next.delete(file.id);
      } else {
        next.add(file.id);
      }
      return next;
    });
    setSelectedFileMap((prev) => {
      const next = new Map(prev);
      if (next.has(file.id)) {
        next.delete(file.id);
      } else {
        next.set(file.id, file);
      }
      return next;
    });
  };

  const handleOpenFolder = (folder: DriveFileItem) => {
    setAppliedSearch('');
    setSearchInput('');
    setFolderPath((prev) => [...prev, { id: folder.id, name: folder.name }]);
  };

  const handleCreateFolder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!token || !newFolderName.trim() || isCreatingFolder) return;
    setIsCreatingFolder(true);
    setDriveError(null);
    setStatusBanner(null);

    const res = await createDriveFolder(token, newFolderName, currentFolder.id);
    setIsCreatingFolder(false);

    if (res.isUnauthorized) {
      clearDriveAccessToken();
      setToken(null);
      setNeedsAuth(true);
      setAuthNotice('Your Google Drive session expired. Please sign in again.');
      return;
    }
    if (!res.ok) {
      setDriveError(res.error ?? 'Could not create folder.');
      return;
    }

    setNewFolderName('');
    setShowNewFolderInput(false);
    setStatusBanner(`Created folder "${res.data?.name}" in ${currentFolder.name}.`);
    await fetchFiles(token);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !token || isUploading) return;

    setIsUploading(true);
    setDriveError(null);
    setStatusBanner(null);

    const res = await uploadFileToDrive(token, file, currentFolder.id);
    setIsUploading(false);

    if (res.isUnauthorized) {
      clearDriveAccessToken();
      setToken(null);
      setNeedsAuth(true);
      setAuthNotice('Your Google Drive session expired. Please sign in again.');
      return;
    }
    if (!res.ok) {
      setDriveError(res.error ?? 'Upload failed.');
      return;
    }

    setStatusBanner(`Uploaded "${res.data?.name}" to ${currentFolder.name}.`);
    await fetchFiles(token);
  };

  const handleConfirmMutation = async () => {
    if (!pendingMutation || !token || isMutating) return;
    setIsMutating(true);
    setDriveError(null);
    setStatusBanner(null);

    if (pendingMutation.type === 'trash') {
      const res = await trashDriveFile(token, pendingMutation.file.id);
      setIsMutating(false);

      if (res.isUnauthorized) {
        clearDriveAccessToken();
        setToken(null);
        setNeedsAuth(true);
        setPendingMutation(null);
        setAuthNotice('Your Google Drive session expired. Please sign in again.');
        return;
      }
      if (!res.ok) {
        setDriveError(res.error ?? 'Could not move file to trash.');
        setPendingMutation(null);
        return;
      }

      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(pendingMutation.file.id);
        return next;
      });
      setSelectedFileMap((prev) => {
        const next = new Map(prev);
        next.delete(pendingMutation.file.id);
        return next;
      });
      setStatusBanner(`Moved "${pendingMutation.file.name}" to Google Drive Trash.`);
      setPendingMutation(null);
      await fetchFiles(token);
      return;
    }

    const res = await renameDriveFile(
      token,
      pendingMutation.file.id,
      pendingMutation.proposedName,
    );
    setIsMutating(false);

    if (res.isUnauthorized) {
      clearDriveAccessToken();
      setToken(null);
      setNeedsAuth(true);
      setPendingMutation(null);
      setAuthNotice('Your Google Drive session expired. Please sign in again.');
      return;
    }
    if (!res.ok) {
      setDriveError(res.error ?? 'Could not rename file.');
      setPendingMutation(null);
      return;
    }

    setStatusBanner(`Renamed file to "${res.data?.name}".`);
    setPendingMutation(null);
    await fetchFiles(token);
  };

  const handleAttachSelected = () => {
    const selectedList = Array.from(selectedFileMap.values());
    onAttachFilesToQuote(selectedList);
  };

  return (
    <section
      aria-labelledby="drive-portal-heading"
      className="bg-[var(--kk-bg)] py-16 sm:py-24 min-h-[78vh] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Breadcrumb Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--kk-border)] pb-6">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[var(--kk-ink-muted)]">
            <button
              type="button"
              onClick={onBackHome}
              className="font-medium text-[var(--kk-accent-blue)] hover:underline cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true" className="mx-2 text-[var(--kk-ink-muted)]">
              /
            </span>
            <span className="font-semibold text-[var(--kk-ink)]">Client Google Drive</span>
          </nav>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface)] px-4 py-2 text-xs font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] hover:text-[var(--kk-accent-blue)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Auth Checking State */}
        {isCheckingAuth && (
          <div className="mx-auto max-w-2xl rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-10 text-center shadow-[var(--kk-card-shadow)]">
            <Loader2
              className="mx-auto h-8 w-8 animate-spin text-[var(--kk-accent-blue)]"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm font-medium text-[var(--kk-ink-body)]">
              Checking Google Drive connection...
            </p>
          </div>
        )}

        {/* Signed-Out Connect Screen (Zero Fake/Seeded Data) */}
        {!isCheckingAuth && needsAuth && (
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-8 sm:p-12 shadow-[var(--kk-card-shadow-lg)]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] shrink-0">
                  <HardDrive
                    className="h-6 w-6 text-[var(--kk-accent-blue)]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--kk-accent-teal)] tracking-wide">
                    Google Drive Integration · Project File Exchange
                  </p>
                  <h1
                    id="drive-portal-heading"
                    className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--kk-ink)]"
                  >
                    Connect Your Google Drive
                  </h1>
                </div>
              </div>

              <p className="mt-6 text-sm sm:text-base leading-[1.75] text-[var(--kk-ink-body)]">
                Sign in with your Google account to browse your live Google Drive files, upload
                project briefs, spreadsheets, or media directly into folders, and attach Drive
                links straight to your K and K Consultancy quote request.
              </p>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 text-sm text-[var(--kk-ink-strong)]">
                <li className="flex items-start gap-3 rounded-xl border border-[var(--kk-border-soft)] bg-[var(--kk-surface-muted)] p-4 sm:p-5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--kk-accent-blue)]"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">Browse &amp; search your live Google Drive folders and files</span>
                </li>
                <li className="flex items-start gap-3 rounded-xl border border-[var(--kk-border-soft)] bg-[var(--kk-surface-muted)] p-4 sm:p-5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--kk-accent-blue)]"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">Upload documents, spreadsheets, or media straight to Drive</span>
                </li>
                <li className="flex items-start gap-3 rounded-xl border border-[var(--kk-border-soft)] bg-[var(--kk-surface-muted)] p-4 sm:p-5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--kk-accent-blue)]"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">Attach selected Drive file links directly into a Free Quote</span>
                </li>
                <li className="flex items-start gap-3 rounded-xl border border-[var(--kk-border-soft)] bg-[var(--kk-surface-muted)] p-4 sm:p-5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--kk-accent-blue)]"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">Rename or trash files safely with explicit confirmation dialogs</span>
                </li>
              </ul>

              {authNotice && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-2.5 rounded-xl border border-[var(--kk-danger)]/40 bg-[var(--kk-surface-muted)] p-4 text-sm text-[var(--kk-ink)]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--kk-danger)]"
                    aria-hidden="true"
                  />
                  <span>{authNotice}</span>
                </div>
              )}

              <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-[var(--kk-border-soft)] pt-7">
                {/* Official-style Sign in with Google button */}
                <button
                  type="button"
                  onClick={handleSignIn}
                  disabled={isSigningIn}
                  className="inline-flex h-11 items-center justify-center gap-3 rounded-lg border border-[#747775]/45 bg-white px-5 text-sm font-semibold text-[#1F1F1F] shadow-sm hover:bg-[#F8FAFD] hover:shadow transition-all disabled:opacity-65 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
                >
                  {isSigningIn ? (
                    <Loader2 className="h-4 w-4 animate-spin text-[#4285F4]" aria-hidden="true" />
                  ) : (
                    <GoogleLogoSvg />
                  )}
                  <span>{isSigningIn ? 'Connecting to Google...' : 'Sign in with Google'}</span>
                </button>

                <p className="inline-flex items-center gap-2 text-xs leading-relaxed text-[var(--kk-ink-muted)]">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[var(--kk-accent-teal)]"
                    aria-hidden="true"
                  />
                  <span>
                    Accesses Google Drive with your permission · Session token kept in memory only
                  </span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Authenticated Google Drive Workspace */}
        {!isCheckingAuth && !needsAuth && token && (
          <div className="space-y-8">
            {/* Header & Connected Account Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-6 sm:p-8 shadow-[var(--kk-card-shadow)]">
              <div>
                <p className="text-xs font-semibold text-[var(--kk-accent-teal)] tracking-wide">
                  Connected to Google Drive
                </p>
                <h1
                  id="drive-portal-heading"
                  className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--kk-ink)]"
                >
                  Project File Workspace
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-[var(--kk-ink-muted)]">
                  Signed in as{' '}
                  <span className="font-semibold text-[var(--kk-ink)]">
                    {user?.displayName || user?.email || 'Google User'}
                  </span>
                  {user?.email && user?.displayName ? ` (${user.email})` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileUpload}
                  className="hidden"
                  aria-label="Upload file to Google Drive"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--kk-cta-bg)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isUploading ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Upload className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{isUploading ? 'Uploading...' : 'Upload File'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowNewFolderInput((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                >
                  <FolderPlus className="h-4 w-4 text-[var(--kk-accent-blue)]" aria-hidden="true" />
                  <span>New Folder</span>
                </button>

                <button
                  type="button"
                  onClick={() => void fetchFiles(token)}
                  disabled={isLoadingFiles}
                  aria-label="Refresh Google Drive files"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${isLoadingFiles ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => void handleSignOut()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] px-3.5 py-2 text-xs sm:text-sm font-medium text-[var(--kk-ink-body)] hover:text-[var(--kk-danger)] hover:border-[var(--kk-danger)]/50 transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {/* Inline New Folder Creator */}
            {showNewFolderInput && (
              <form
                onSubmit={handleCreateFolder}
                className="flex flex-wrap items-center gap-3 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-4 shadow-sm"
              >
                <label htmlFor="drive-new-folder" className="sr-only">
                  New folder name
                </label>
                <input
                  id="drive-new-folder"
                  type="text"
                  placeholder={`New folder inside ${currentFolder.name}...`}
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  className="flex-1 min-w-[200px] rounded-lg border border-[var(--kk-border-input)] bg-[var(--kk-surface-muted)] px-3.5 py-2 text-sm text-[var(--kk-ink)] placeholder-[var(--kk-ink-muted)] focus:bg-[var(--kk-surface)] focus:border-[var(--kk-accent-blue)] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isCreatingFolder || !newFolderName.trim()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--kk-cta-bg)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] disabled:opacity-50 cursor-pointer"
                >
                  {isCreatingFolder ? 'Creating...' : 'Create Folder'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewFolderInput(false);
                    setNewFolderName('');
                  }}
                  className="rounded-lg border border-[var(--kk-border)] px-3 py-2 text-xs font-medium text-[var(--kk-ink-body)] hover:text-[var(--kk-ink)] cursor-pointer"
                >
                  Cancel
                </button>
              </form>
            )}

            {/* Status / Error Banners */}
            {statusBanner && (
              <div
                role="status"
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--kk-accent-teal)]/40 bg-[var(--kk-surface)] px-4 py-3 text-sm text-[var(--kk-ink)]"
              >
                <span>{statusBanner}</span>
                <button
                  type="button"
                  aria-label="Dismiss status message"
                  onClick={() => setStatusBanner(null)}
                  className="text-[var(--kk-ink-muted)] hover:text-[var(--kk-ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {driveError && (
              <div
                role="alert"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--kk-danger)]/45 bg-[var(--kk-surface)] px-4 py-3 text-sm text-[var(--kk-ink)]"
              >
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-[var(--kk-danger)] shrink-0" />
                  <span>{driveError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => void fetchFiles(token)}
                  className="rounded-lg border border-[var(--kk-border)] px-3 py-1.5 text-xs font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] cursor-pointer"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Search, Filter & Folder Trail */}
            <div className="rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-6 sm:p-8 shadow-[var(--kk-card-shadow)]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-5 border-b border-[var(--kk-border-soft)]">
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 flex-1 max-w-md">
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--kk-ink-muted)]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      aria-label="Search Google Drive files"
                      placeholder="Search files by name..."
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      className="w-full rounded-lg border border-[var(--kk-border-input)] bg-[var(--kk-surface-muted)] pl-9 pr-3 py-2 text-sm text-[var(--kk-ink)] placeholder-[var(--kk-ink-muted)] focus:bg-[var(--kk-surface)] focus:border-[var(--kk-accent-blue)] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface-muted)] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[var(--kk-ink)] hover:border-[var(--kk-accent-blue)] cursor-pointer"
                  >
                    Search
                  </button>
                  {appliedSearch && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput('');
                        setAppliedSearch('');
                      }}
                      className="text-xs font-medium text-[var(--kk-accent-blue)] hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </form>

                <div
                  role="tablist"
                  aria-label="Filter Google Drive files"
                  className="flex flex-wrap items-center gap-1 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-surface-tab)] p-1"
                >
                  {CATEGORY_TABS.map((tab) => {
                    const active = categoryFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCategoryFilter(tab.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? 'bg-[var(--kk-cta-bg)] text-[var(--kk-cta-ink)] font-semibold'
                            : 'text-[var(--kk-ink-body)] hover:text-[var(--kk-ink)] hover:bg-[var(--kk-surface-hover)]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Folder Breadcrumbs + Attach Selection Bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <nav aria-label="Folder path" className="flex flex-wrap items-center gap-1 text-xs sm:text-sm">
                  {folderPath.map((crumb, idx) => (
                    <span key={crumb.id} className="inline-flex items-center gap-1">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[var(--kk-ink-muted)]">
                          /
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setAppliedSearch('');
                          setSearchInput('');
                          setFolderPath((prev) => prev.slice(0, idx + 1));
                        }}
                        className={`rounded px-1.5 py-0.5 cursor-pointer ${
                          idx === folderPath.length - 1
                            ? 'font-bold text-[var(--kk-ink)]'
                            : 'font-medium text-[var(--kk-accent-blue)] hover:underline'
                        }`}
                      >
                        {crumb.name}
                      </button>
                    </span>
                  ))}
                  {appliedSearch && (
                    <span className="ml-2 text-xs text-[var(--kk-ink-muted)]">
                      (Search: &ldquo;{appliedSearch}&rdquo;)
                    </span>
                  )}
                </nav>

                {selectedIds.size > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-[var(--kk-ink)] tabular-nums">
                      {selectedIds.size} selected
                    </span>
                    <button
                      type="button"
                      onClick={handleAttachSelected}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--kk-cta-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)] transition-colors cursor-pointer"
                    >
                      <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Attach to Free Quote</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedIds(new Set());
                        setSelectedFileMap(new Map());
                      }}
                      className="text-xs font-medium text-[var(--kk-ink-muted)] hover:text-[var(--kk-ink)] cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              {/* File List */}
              <div className="mt-4 overflow-x-auto">
                {isLoadingFiles ? (
                  <div className="space-y-2.5 py-4" aria-label="Loading Drive files">
                    {[1, 2, 3, 4, 5].map((row) => (
                      <div
                        key={row}
                        className="h-12 rounded-xl bg-[var(--kk-surface-muted)] animate-pulse"
                      />
                    ))}
                  </div>
                ) : files.length === 0 ? (
                  <div className="py-14 text-center">
                    <Folder
                      className="mx-auto h-10 w-10 text-[var(--kk-ink-muted)] opacity-60"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-display text-base font-bold text-[var(--kk-ink)]">
                      No files found here
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[var(--kk-ink-muted)]">
                      {appliedSearch
                        ? `No items in your Drive matched "${appliedSearch}".`
                        : 'Upload a file or create a new folder to start organizing your project assets.'}
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-[var(--kk-border-soft)]">
                    {files.map((file) => {
                      const isFolder = file.mimeType === DRIVE_FOLDER_MIME;
                      const isSelected = selectedIds.has(file.id);
                      const meta = classifyDriveMimeType(file.mimeType);
                      return (
                        <li
                          key={file.id}
                          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3 px-2.5 rounded-lg transition-colors ${
                            isSelected
                              ? 'bg-[var(--kk-surface-hover)]'
                              : 'hover:bg-[var(--kk-surface-muted)]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <input
                              type="checkbox"
                              aria-label={`Select ${file.name} for quote attachment`}
                              checked={isSelected}
                              onChange={() => handleToggleSelect(file)}
                              className="h-4 w-4 rounded border-[var(--kk-border-input)] accent-[var(--kk-accent-blue)] cursor-pointer shrink-0"
                            />
                            <DriveItemIcon mimeType={file.mimeType} />
                            <div className="min-w-0 flex-1">
                              {isFolder ? (
                                <button
                                  type="button"
                                  onClick={() => handleOpenFolder(file)}
                                  className="block truncate text-left text-sm font-semibold text-[var(--kk-ink)] hover:text-[var(--kk-accent-blue)] cursor-pointer max-w-full"
                                >
                                  {file.name}
                                </button>
                              ) : (
                                <p className="truncate text-sm font-semibold text-[var(--kk-ink)]">
                                  {file.name}
                                </p>
                              )}
                              <p className="text-xs text-[var(--kk-ink-muted)] tabular-nums">
                                {meta.label} · {formatDriveFileSize(file.size)} · Updated{' '}
                                {formatDriveModifiedDate(file.modifiedTime)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0 pl-7 sm:pl-0">
                            {file.webViewLink && (
                              <a
                                href={file.webViewLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${file.name} in Google Drive`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface)] text-[var(--kk-ink-body)] hover:text-[var(--kk-accent-blue)] hover:border-[var(--kk-accent-blue)] transition-colors"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            )}
                            <button
                              type="button"
                              aria-label={`Rename ${file.name}`}
                              onClick={() =>
                                setPendingMutation({
                                  type: 'rename',
                                  file,
                                  proposedName: file.name,
                                })
                              }
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface)] text-[var(--kk-ink-body)] hover:text-[var(--kk-accent-blue)] hover:border-[var(--kk-accent-blue)] transition-colors cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Move ${file.name} to trash`}
                              onClick={() => setPendingMutation({ type: 'trash', file })}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--kk-border)] bg-[var(--kk-surface)] text-[var(--kk-ink-body)] hover:text-[var(--kk-danger)] hover:border-[var(--kk-danger)]/60 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mandatory User Confirmation Dialog for Mutating / Destructive Drive Actions */}
      {pendingMutation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drive-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020A15]/80 px-4 py-6"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isMutating) setPendingMutation(null);
          }}
        >
          <div className="w-full max-w-md rounded-2xl border border-[var(--kk-border)] bg-[var(--kk-surface)] p-6 shadow-2xl">
            <h2
              id="drive-confirm-title"
              className="font-display text-xl font-bold text-[var(--kk-ink)]"
            >
              {pendingMutation.type === 'trash'
                ? 'Move File to Google Drive Trash?'
                : 'Confirm File Rename'}
            </h2>

            {pendingMutation.type === 'trash' ? (
              <p className="mt-3 text-sm leading-relaxed text-[var(--kk-ink-body)]">
                Are you sure you want to move{' '}
                <span className="font-semibold text-[var(--kk-ink)]">
                  &ldquo;{pendingMutation.file.name}&rdquo;
                </span>{' '}
                to your Google Drive Trash? You can restore it from Google Drive Trash within 30
                days.
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                <p className="text-sm leading-relaxed text-[var(--kk-ink-body)]">
                  Enter the new name for{' '}
                  <span className="font-semibold text-[var(--kk-ink)]">
                    &ldquo;{pendingMutation.file.name}&rdquo;
                  </span>{' '}
                  in your Google Drive:
                </p>
                <label htmlFor="drive-rename-input" className="sr-only">
                  New file name
                </label>
                <input
                  id="drive-rename-input"
                  type="text"
                  value={pendingMutation.proposedName}
                  onChange={(e) =>
                    setPendingMutation({
                      ...pendingMutation,
                      proposedName: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-[var(--kk-border-input)] bg-[var(--kk-surface-muted)] px-3.5 py-2 text-sm text-[var(--kk-ink)] focus:bg-[var(--kk-surface)] focus:border-[var(--kk-accent-blue)] focus:outline-none"
                />
              </div>
            )}

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={isMutating}
                onClick={() => setPendingMutation(null)}
                className="rounded-lg border border-[var(--kk-border)] px-4 py-2 text-sm font-medium text-[var(--kk-ink-body)] hover:text-[var(--kk-ink)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={
                  isMutating ||
                  (pendingMutation.type === 'rename' && !pendingMutation.proposedName.trim())
                }
                onClick={() => void handleConfirmMutation()}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 ${
                  pendingMutation.type === 'trash'
                    ? 'bg-rose-600 text-white hover:bg-rose-700'
                    : 'bg-[var(--kk-cta-bg)] text-[var(--kk-cta-ink)] hover:bg-[var(--kk-cta-hover)]'
                }`}
              >
                {isMutating && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>
                  {pendingMutation.type === 'trash' ? 'Confirm Move to Trash' : 'Confirm Rename'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
