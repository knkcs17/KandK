export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
  webViewLink?: string;
  iconLink?: string;
}

export type DriveFileCategoryFilter = 'all' | 'folders' | 'documents' | 'spreadsheets' | 'media';

export interface DriveApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
  isUnauthorized?: boolean;
}

export const DRIVE_FOLDER_MIME = 'application/vnd.google-apps.folder';

export function escapeDriveQueryValue(input: string): string {
  return input.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

export function buildDriveListQuery(options: {
  folderId?: string;
  searchQuery?: string;
  category?: DriveFileCategoryFilter;
}): string {
  const clauses: string[] = ['trashed = false'];

  const search = options.searchQuery?.trim();
  if (search) {
    clauses.push(`name contains '${escapeDriveQueryValue(search)}'`);
  } else if (options.folderId) {
    clauses.push(`'${escapeDriveQueryValue(options.folderId)}' in parents`);
  }

  switch (options.category) {
    case 'folders':
      clauses.push(`mimeType = '${DRIVE_FOLDER_MIME}'`);
      break;
    case 'documents':
      clauses.push(
        `(mimeType = 'application/vnd.google-apps.document' or mimeType = 'application/pdf' or mimeType contains 'wordprocessingml' or mimeType = 'text/plain')`,
      );
      break;
    case 'spreadsheets':
      clauses.push(
        `(mimeType = 'application/vnd.google-apps.spreadsheet' or mimeType contains 'spreadsheetml' or mimeType = 'text/csv')`,
      );
      break;
    case 'media':
      clauses.push(
        `(mimeType contains 'video/' or mimeType contains 'audio/' or mimeType contains 'image/')`,
      );
      break;
    default:
      break;
  }

  return clauses.join(' and ');
}

export function classifyDriveMimeType(mimeType: string): {
  label: string;
  kind: 'folder' | 'doc' | 'sheet' | 'slide' | 'pdf' | 'video' | 'audio' | 'image' | 'file';
} {
  if (mimeType === DRIVE_FOLDER_MIME) return { label: 'Folder', kind: 'folder' };
  if (mimeType === 'application/vnd.google-apps.document' || mimeType.includes('wordprocessingml')) {
    return { label: 'Document', kind: 'doc' };
  }
  if (
    mimeType === 'application/vnd.google-apps.spreadsheet' ||
    mimeType.includes('spreadsheetml') ||
    mimeType === 'text/csv'
  ) {
    return { label: 'Spreadsheet', kind: 'sheet' };
  }
  if (
    mimeType === 'application/vnd.google-apps.presentation' ||
    mimeType.includes('presentationml')
  ) {
    return { label: 'Presentation', kind: 'slide' };
  }
  if (mimeType === 'application/pdf') return { label: 'PDF', kind: 'pdf' };
  if (mimeType.startsWith('video/')) return { label: 'Video', kind: 'video' };
  if (mimeType.startsWith('audio/')) return { label: 'Audio', kind: 'audio' };
  if (mimeType.startsWith('image/')) return { label: 'Image', kind: 'image' };
  return { label: 'File', kind: 'file' };
}

export function formatDriveFileSize(sizeBytes?: string): string {
  if (!sizeBytes) return '—';
  const parsed = Number(sizeBytes);
  if (!Number.isFinite(parsed) || parsed < 0) return '—';
  if (parsed < 1024) return `${parsed} B`;
  if (parsed < 1024 * 1024) return `${(parsed / 1024).toFixed(1)} KB`;
  if (parsed < 1024 * 1024 * 1024) return `${(parsed / (1024 * 1024)).toFixed(1)} MB`;
  return `${(parsed / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function formatDriveModifiedDate(isoDate?: string): string {
  if (!isoDate) return '—';
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

async function parseErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const json = (await response.json()) as { error?: { message?: string } };
    if (json?.error?.message) return json.error.message;
  } catch {
    // Ignore non-JSON error body
  }
  return fallback;
}

export async function listDriveFiles(
  accessToken: string,
  options: {
    folderId?: string;
    searchQuery?: string;
    category?: DriveFileCategoryFilter;
    pageSize?: number;
    fetchFn?: typeof fetch;
  } = {},
): Promise<DriveApiResponse<DriveFileItem[]>> {
  const fetchFn = options.fetchFn ?? globalThis.fetch;
  const q = buildDriveListQuery({
    folderId: options.folderId,
    searchQuery: options.searchQuery,
    category: options.category,
  });

  const params = new URLSearchParams({
    q,
    pageSize: String(options.pageSize ?? 30),
    orderBy: 'folder,modifiedTime desc',
    fields: 'files(id,name,mimeType,size,modifiedTime,webViewLink,iconLink)',
    supportsAllDrives: 'true',
    includeItemsFromAllDrives: 'true',
  });

  try {
    const res = await fetchFn(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (res.status === 401) {
      return {
        ok: false,
        isUnauthorized: true,
        error: 'Your Google Drive session has expired. Please sign in again.',
      };
    }

    if (!res.ok) {
      return {
        ok: false,
        error: await parseErrorMessage(res, 'Could not load files from Google Drive.'),
      };
    }

    const payload = (await res.json()) as { files?: DriveFileItem[] };
    return {
      ok: true,
      data: Array.isArray(payload.files) ? payload.files : [],
    };
  } catch {
    return {
      ok: false,
      error: 'Unable to reach Google Drive. Please check your connection and try again.',
    };
  }
}

export async function createDriveFolder(
  accessToken: string,
  folderName: string,
  parentFolderId?: string,
  fetchFn: typeof fetch = globalThis.fetch,
): Promise<DriveApiResponse<DriveFileItem>> {
  const trimmed = folderName.trim();
  if (!trimmed) {
    return { ok: false, error: 'Please enter a folder name.' };
  }

  const metadata: { name: string; mimeType: string; parents?: string[] } = {
    name: trimmed,
    mimeType: DRIVE_FOLDER_MIME,
  };
  if (parentFolderId && parentFolderId !== 'root') {
    metadata.parents = [parentFolderId];
  }

  try {
    const res = await fetchFn(
      'https://www.googleapis.com/drive/v3/files?fields=id,name,mimeType,modifiedTime,webViewLink',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(metadata),
      },
    );

    if (res.status === 401) {
      return {
        ok: false,
        isUnauthorized: true,
        error: 'Your Google Drive session has expired. Please sign in again.',
      };
    }
    if (!res.ok) {
      return {
        ok: false,
        error: await parseErrorMessage(res, 'Could not create the folder in Google Drive.'),
      };
    }

    const created = (await res.json()) as DriveFileItem;
    return { ok: true, data: created };
  } catch {
    return { ok: false, error: 'Network error while creating folder.' };
  }
}

export async function uploadFileToDrive(
  accessToken: string,
  file: File,
  parentFolderId?: string,
  fetchFn: typeof fetch = globalThis.fetch,
): Promise<DriveApiResponse<DriveFileItem>> {
  const metadata: { name: string; parents?: string[] } = { name: file.name };
  if (parentFolderId && parentFolderId !== 'root') {
    metadata.parents = [parentFolderId];
  }

  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('file', file);

  try {
    const res = await fetchFn(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,size,modifiedTime,webViewLink',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: form,
      },
    );

    if (res.status === 401) {
      return {
        ok: false,
        isUnauthorized: true,
        error: 'Your Google Drive session has expired. Please sign in again.',
      };
    }
    if (!res.ok) {
      return {
        ok: false,
        error: await parseErrorMessage(res, 'Upload to Google Drive failed.'),
      };
    }

    const uploaded = (await res.json()) as DriveFileItem;
    return { ok: true, data: uploaded };
  } catch {
    return { ok: false, error: 'Network error while uploading to Google Drive.' };
  }
}

export async function renameDriveFile(
  accessToken: string,
  fileId: string,
  newName: string,
  fetchFn: typeof fetch = globalThis.fetch,
): Promise<DriveApiResponse<DriveFileItem>> {
  const trimmed = newName.trim();
  if (!trimmed) {
    return { ok: false, error: 'New file name cannot be empty.' };
  }

  try {
    const res = await fetchFn(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?fields=id,name,mimeType,size,modifiedTime,webViewLink`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: trimmed }),
      },
    );

    if (res.status === 401) {
      return {
        ok: false,
        isUnauthorized: true,
        error: 'Your Google Drive session has expired. Please sign in again.',
      };
    }
    if (!res.ok) {
      return {
        ok: false,
        error: await parseErrorMessage(res, 'Could not rename the file.'),
      };
    }

    const updated = (await res.json()) as DriveFileItem;
    return { ok: true, data: updated };
  } catch {
    return { ok: false, error: 'Network error while renaming file.' };
  }
}

export async function trashDriveFile(
  accessToken: string,
  fileId: string,
  fetchFn: typeof fetch = globalThis.fetch,
): Promise<DriveApiResponse<void>> {
  try {
    const res = await fetchFn(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ trashed: true }),
      },
    );

    if (res.status === 401) {
      return {
        ok: false,
        isUnauthorized: true,
        error: 'Your Google Drive session has expired. Please sign in again.',
      };
    }
    if (!res.ok) {
      return {
        ok: false,
        error: await parseErrorMessage(res, 'Could not move file to trash.'),
      };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: 'Network error while moving file to trash.' };
  }
}
