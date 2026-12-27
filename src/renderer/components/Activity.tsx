import type { Snapshot } from '../../shared/model.ts';
import type { Translate } from '../i18n';
import { Button } from './Primitives';

export function Activity({
  state,
  t,
  run,
}: {
  state: Snapshot;
  t: Translate;
  run: (task: Promise<unknown>) => void;
}) {
  const locale = state.settings.locale === 'zh' ? 'zh-CN' : 'en-US';
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  const bytes = (value: number) =>
    value < 1024
      ? `${number.format(value)} B`
      : value < 1024 * 1024
        ? `${number.format(value / 1024)} KiB`
        : `${number.format(value / (1024 * 1024))} MiB`;
  const downloads = [
    ...state.downloads.filter((item) => !item.finished),
    ...state.downloads.filter((item) => item.finished),
  ];
  return (
    <div className="page activity-page">
      <header className="page-header">
        <h1>{t('activity')}</h1>
        <p>{t('activityHint')}</p>
      </header>
      <section className="settings-section">
        <h2>{t('downloads')}</h2>
        {!state.downloads.length && <p className="empty-line">{t('noDownloads')}</p>}
        <ul className="activity-list">
          {downloads.map((item) => (
            <li className="activity-row" key={item.id}>
              <div>
                <strong>{item.name}</strong>
                <small className="download-meta">
                  <span className={item.state}>
                    {t(
                      item.state === 'interrupted' && !item.finished
                        ? 'interruptedPending'
                        : item.state,
                    )}
                  </span>
                  <span>
                    {bytes(item.received)}
                    {item.total > 0 && ` / ${bytes(item.total)}`}
                  </span>
                </small>
                {item.state === 'progressing' && (
                  <progress
                    aria-label={`${t('progressing')} ${item.name}`}
                    value={item.total > 0 ? item.received : undefined}
                    max={item.total > 0 ? item.total : undefined}
                  />
                )}
              </div>
              {item.finished && item.state === 'completed' && item.path && (
                <Button size="small" onClick={() => run(window.desktop.showDownload(item.id))}>
                  {t('showFile')}
                </Button>
              )}
            </li>
          ))}
        </ul>
      </section>
      <section className="settings-section">
        <h2>{t('recent')}</h2>
        {!state.activity.length && <p className="empty-line">{t('noActivity')}</p>}
        <ul className="activity-list">
          {state.activity.map((item) => (
            <li className="activity-row" key={item.id}>
              <div>
                <strong>
                  {item.kind === 'settings'
                    ? t('settingsChanged')
                    : `${t(item.kind)} ${item.label}`}
                </strong>
              </div>
              <time>
                {new Date(item.time).toLocaleTimeString(locale, {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </time>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
