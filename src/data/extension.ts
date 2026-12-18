export const EXTENSION = {
  edgeUrl: '',
  firefoxUrl: '',
  chromeUrl: '',
  version: '1.0.0',
  releasedAt: '2026-12-17',
};

export function isExtensionLive(): boolean {
  return [EXTENSION.edgeUrl, EXTENSION.firefoxUrl, EXTENSION.chromeUrl].some(
    (u) => typeof u === 'string' && u.startsWith('https://')
  );
}
