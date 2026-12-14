import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDriveListQuery,
  classifyDriveMimeType,
  createDriveFolder,
  DRIVE_FOLDER_MIME,
  formatDriveFileSize,
  listDriveFiles,
  renameDriveFile,
  trashDriveFile,
} from './googleDriveApi';

test('buildDriveListQuery escapes quotes and applies folder, search, and category filters cleanly', () => {
  const rootQuery = buildDriveListQuery({ folderId: 'root', category: 'all' });
  assert.equal(rootQuery, "trashed = false and 'root' in parents");

  const searchQuery = buildDriveListQuery({
    folderId: 'root',
    searchQuery: "Client's Q3",
    category: 'spreadsheets',
  });
  assert.ok(searchQuery.includes("name contains 'Client\\'s Q3'"));
  assert.ok(!searchQuery.includes("'root' in parents"));
  assert.ok(searchQuery.includes('spreadsheet'));

  const folderOnly = buildDriveListQuery({ folderId: 'abc123', category: 'folders' });
  assert.equal(
    folderOnly,
    `trashed = false and 'abc123' in parents and mimeType = '${DRIVE_FOLDER_MIME}'`,
  );
});

test('classifyDriveMimeType and formatDriveFileSize format human-readable labels accurately', () => {
  assert.equal(classifyDriveMimeType(DRIVE_FOLDER_MIME).kind, 'folder');
  assert.equal(classifyDriveMimeType('application/pdf').label, 'PDF');
  assert.equal(classifyDriveMimeType('application/vnd.google-apps.spreadsheet').kind, 'sheet');
  assert.equal(classifyDriveMimeType('video/mp4').kind, 'video');

  assert.equal(formatDriveFileSize(undefined), '—');
  assert.equal(formatDriveFileSize('512'), '512 B');
  assert.equal(formatDriveFileSize('2048'), '2.0 KB');
  assert.equal(formatDriveFileSize(String(5 * 1024 * 1024)), '5.0 MB');
});

test('listDriveFiles returns files on 200 and flags isUnauthorized on 401', async () => {
  const okRes = await listDriveFiles('token-123', {
    folderId: 'root',
    fetchFn: (async (url, init) => {
      assert.ok(String(url).includes('https://www.googleapis.com/drive/v3/files?'));
      assert.equal((init?.headers as Record<string, string>).Authorization, 'Bearer token-123');
      return new Response(
        JSON.stringify({
          files: [{ id: 'f1', name: 'Proposal.pdf', mimeType: 'application/pdf', size: '42000' }],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }) as typeof fetch,
  });

  assert.equal(okRes.ok, true);
  assert.equal(okRes.data?.length, 1);
  assert.equal(okRes.data?.[0].name, 'Proposal.pdf');

  const unauthRes = await listDriveFiles('expired-token', {
    fetchFn: (async () => new Response('{}', { status: 401 })) as typeof fetch,
  });
  assert.equal(unauthRes.ok, false);
  assert.equal(unauthRes.isUnauthorized, true);
});

test('createDriveFolder, renameDriveFile, and trashDriveFile send valid Drive v3 requests', async () => {
  const folderRes = await createDriveFolder('tok', 'K&K Project Files', 'parent1', (async (
    _url,
    init,
  ) => {
    const body = JSON.parse(String(init?.body));
    assert.equal(body.name, 'K&K Project Files');
    assert.equal(body.mimeType, DRIVE_FOLDER_MIME);
    assert.deepEqual(body.parents, ['parent1']);
    return new Response(JSON.stringify({ id: 'dir1', name: body.name, mimeType: body.mimeType }), {
      status: 200,
    });
  }) as typeof fetch);
  assert.equal(folderRes.ok, true);
  assert.equal(folderRes.data?.id, 'dir1');

  const renameRes = await renameDriveFile('tok', 'f1', 'Updated.pdf', (async (_url, init) => {
    assert.equal(init?.method, 'PATCH');
    assert.deepEqual(JSON.parse(String(init?.body)), { name: 'Updated.pdf' });
    return new Response(
      JSON.stringify({ id: 'f1', name: 'Updated.pdf', mimeType: 'application/pdf' }),
      { status: 200 },
    );
  }) as typeof fetch);
  assert.equal(renameRes.ok, true);
  assert.equal(renameRes.data?.name, 'Updated.pdf');

  const trashRes = await trashDriveFile('tok', 'f1', (async (_url, init) => {
    assert.equal(init?.method, 'PATCH');
    assert.deepEqual(JSON.parse(String(init?.body)), { trashed: true });
    return new Response('{}', { status: 200 });
  }) as typeof fetch);
  assert.equal(trashRes.ok, true);
});
