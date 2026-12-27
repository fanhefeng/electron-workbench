import { test } from 'vite-plus/test';
import assert from 'node:assert/strict';
import type { Download } from '../src/shared/model.ts';
import { finishDownload, retainDownloads } from '../src/main/downloads.ts';

function item(id: string, state: Download['state'] = 'progressing', finished = false): Download {
  return { id, name: id, received: 0, total: 0, state, finished };
}

test('history cap does not evict a slow or resumable transfer', () => {
  const slow = item('slow');
  const interrupted = item('interrupted', 'interrupted');
  const history = Array.from({ length: 40 }, (_, index) => item(String(index), 'completed', true));
  const visible = retainDownloads([...history, interrupted, slow]);
  assert.deepEqual(visible, [...history.slice(0, 30), interrupted, slow]);
  finishDownload(slow, 'cancelled', 0, 10);
  assert.equal(retainDownloads(visible).includes(slow), false);
  assert.equal(retainDownloads(visible).includes(interrupted), true);
});

test('only successful completion creates downloaded activity and a revealable path', () => {
  for (const status of ['completed', 'cancelled', 'interrupted'] as const) {
    const download = item(status);
    const kind = finishDownload(download, status, 50, 100, '/synthetic/test.txt');
    assert.equal(download.finished, true);
    assert.equal(download.state, status);
    assert.equal(download.received, 50);
    assert.equal(download.total, 100);
    assert.equal(download.path, status === 'completed' ? '/synthetic/test.txt' : undefined);
    assert.equal(
      kind,
      { completed: 'download', cancelled: 'downloadCancelled', interrupted: 'downloadInterrupted' }[
        status
      ],
    );
  }
});
