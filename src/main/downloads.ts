import type { Activity, Download } from '../shared/model.ts';

const MAX_FINISHED_DOWNLOADS = 30;

/** Never evict an active item just because more transfers started after it. */
export function retainDownloads(downloads: Download[]): Download[] {
  let finished = 0;
  return downloads.filter((download) => !download.finished || ++finished <= MAX_FINISHED_DOWNLOADS);
}

export function finishDownload(
  download: Download,
  state: Exclude<Download['state'], 'progressing'>,
  received: number,
  total: number,
  path?: string,
): Activity['kind'] {
  Object.assign(download, {
    state,
    finished: true,
    received,
    total,
    path: state === 'completed' && path ? path : undefined,
  });
  return state === 'completed'
    ? 'download'
    : state === 'cancelled'
      ? 'downloadCancelled'
      : 'downloadInterrupted';
}
