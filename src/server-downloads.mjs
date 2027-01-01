// Set each URL only after its public target has been confirmed.
const repository = null;
const sourceArchive = null;

export function projectLinks(repo = repository, archive = sourceArchive) {
  const github = /^https:\/\/github\.com\/[\w-]+\/[\w.-]+\/?$/.test(repo) ? repo : null;
  const source = URL.canParse(archive) && new URL(archive).protocol === 'https:' ? archive : null;
  return {github, source};
}
