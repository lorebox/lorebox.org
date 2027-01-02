import snapshot from './server-release.json' with { type: 'json' };
export {snapshot};
export const repository = 'https://github.com/lorebox/maxloreserver';
const platforms = [
  ['linux-amd64','Linux · x64'],
  ['linux-arm64','Linux · ARM64'],
  ['darwin-arm64','macOS · Apple Silicon'],
  ['windows-amd64','Windows · x64'],
];

export function packages({tag,urls} = snapshot) {
  if (!/^[\w.-]+$/.test(tag) || !Array.isArray(urls)) return [];
  const base = repository + '/releases/download/' + tag + '/';
  const files = [];
  let version;
  for (const [platform,label] of platforms) {
    const suffix = '-' + platform + (platform.startsWith('windows') ? '.zip' : '.tar.gz');
    const matches = urls.filter(url=>typeof url==='string' && url.startsWith(base) && url.endsWith(suffix));
    if (matches.length !== 1) return [];
    const url = matches[0];
    const prefix = url.slice(base.length,-suffix.length);
    if (!/^maxloreserver-v\d+(?:\.\d+)+$/.test(prefix) || (version && version !== prefix)) return [];
    version = prefix;
    files.push({platform,label,url});
  }
  return files;
}
