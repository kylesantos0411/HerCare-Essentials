import { describe, expect, it } from 'vitest';
import { parseLatestAppUpdateRelease } from './appUpdate';

describe('parseLatestAppUpdateRelease', () => {
  it('uses the Essentials APK asset when a release contains multiple APKs', () => {
    const update = parseLatestAppUpdateRelease({
      tag_name: 'v1.0.2',
      html_url: 'https://github.com/kylesantos0411/HerCare-Essentials/releases/tag/v1.0.2',
      published_at: '2026-04-29T14:00:00Z',
      assets: [
        {
          name: 'HerCare-v1.0.2-release.apk',
          browser_download_url: 'https://example.test/HerCare-v1.0.2-release.apk',
        },
        {
          name: 'HerCare-Essentials-v1.0.2-release.apk',
          browser_download_url: 'https://example.test/HerCare-Essentials-v1.0.2-release.apk',
        },
      ],
    });

    expect(update?.apkUrl).toBe('https://example.test/HerCare-Essentials-v1.0.2-release.apk');
  });
});
