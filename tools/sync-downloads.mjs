import {writeFile, rename} from 'node:fs/promises';
import {packages, snapshot} from '../src/server-downloads.mjs';

export async function refresh(request = fetch) {
  const response = await request('https://api.github.com/repos/lorebox/maxloreserver/releases/latest',
    {signal:AbortSignal.timeout(8000)});
  if (!response.ok) throw Error('GitHub HTTP ' + response.status);
  const {tag_name:tag,assets} = await response.json();
  const release = {tag,urls:assets.map(asset=>asset.browser_download_url).filter(url=>/\.(zip|tar\.gz)$/.test(url))};
  if (!packages(release).length) throw Error('Invalid platform assets for ' + tag);
  return release;
}

if (import.meta.main) {
  try {
    const release = await refresh();
    const file = new URL('../src/server-release.json',import.meta.url);
    const temp = new URL(file.href + '.' + process.pid);
    await writeFile(temp,JSON.stringify(release,null,2)+'\n');
    await rename(temp,file);
    console.log('MaxLoreServer',release.tag);
  } catch (error) {
    console.warn(error.message, packages().length ? 'Keeping ' + snapshot.tag : 'Downloads disabled');
  }
}
