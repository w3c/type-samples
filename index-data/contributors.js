// Page metadata for the W3C Internationalization header and footer.
var f = {
	directory: 'type-samples/',
	filename: 'contributors',
	translationPaths: { en: 'contributors.html' },
	searchString: 'type-samples',
	breadcrumb: 'characters',
	path: 'https://www.w3.org/International/',
	status: 'notreviewed',
	firstPubDate: '2026-12-16',
	lastSubstUpdate: { date: '2026-12-16', time: '21:09' },
	thisVersion: { date: '2026-12-16', time: '21:09' },
	translators: '薛富侨',
}

function isIndexedSample(issue) {
	if (issue.pull_request || issue.state !== 'open') return false

	// Moderators index samples with script and topic labels. Older titles vary.
	const labels = issue.labels.map(label => label.name)
	return !labels.includes('pending') &&
		labels.some(name => name.startsWith('s:')) &&
		labels.some(name => name.startsWith('i:'))
}

async function getContributors() {
	const contributors = new Map()
	let url = 'https://api.github.com/repos/w3c/type-samples/issues?state=open&per_page=100'
	while (url) {
		const response = await fetch(url)
		if (!response.ok) throw new Error(`GitHub issues request failed: ${response.status}`)

		for (const issue of await response.json()) {
			const { user, number, title } = issue
			if (!isIndexedSample(issue) || !user?.login || user.type === 'Bot') continue

			if (!contributors.has(user.id)) {
				contributors.set(user.id, { id: user.id, login: user.login, samples: new Map() })
			}
			contributors.get(user.id).samples.set(number, title)
		}
		url = response.headers.get('Link')?.match(/<([^>]+)>;\s*rel="next"/)?.[1]
	}
	return [...contributors.values()].sort((a, b) => a.login.localeCompare(b.login, 'en'))
}

function sampleCount(count, chinese) {
	if (chinese) return `${count} 个案例`
	return count === 1 ? '1 sample' : `${count} samples`
}

function contributorRow({ id, login, samples }, chinese) {
	const row = document.createElement('div')
	row.innerHTML = `
		<dt><a translate="no"><img alt="" width="40" height="40" loading="lazy" referrerpolicy="no-referrer"></a></dt>
		<dd><details><summary></summary><ul></ul></details></dd>`
	const profile = row.querySelector('a')
	profile.href = 'https://github.com/' + encodeURIComponent(login)
	profile.append(login)
	row.querySelector('img').src = `https://avatars.githubusercontent.com/u/${id}?s=80`

	const summary = row.querySelector('summary')
	const count = sampleCount(samples.size, chinese)
	summary.textContent = count
	summary.setAttribute('aria-label', chinese ? `${login} 的 ${count}` : `${count} from ${login}`)

	const list = row.querySelector('ul')
	for (const [number, title] of samples) {
		const item = document.createElement('li')
		const link = document.createElement('a')
		link.href = 'https://github.com/w3c/type-samples/issues/' + number
		link.textContent = `#${number} ${title}`
		item.append(link)
		list.append(item)
	}
	return row
}

async function showContributors() {
	const chinese = document.documentElement.lang.toLowerCase() === 'zh-hans'
	const status = document.getElementById('contributor-status')
	const list = document.getElementById('contributors')
	status.textContent = chinese ? '正在从 GitHub 加载贡献者名单…' : 'Loading contributors from GitHub…'
	let contributors
	try {
		contributors = await getContributors()
	} catch {
		status.textContent = chinese ? '无法从 GitHub 加载贡献者名单，请稍后重试。' : 'Could not load contributors from GitHub. Please try again later.'
		return
	}

	const count = contributors.length
	if (!count) {
		status.textContent = chinese ? '目前还没有收录任何案例。' : 'No samples have been indexed yet.'
		return
	}

	list.replaceChildren(...contributors.map(person => contributorRow(person, chinese)))
	const total = contributors.reduce((sum, person) => sum + person.samples.size, 0)
	const people = chinese ? `${count} 位贡献者` : count === 1 ? '1 contributor' : `${count} contributors`
	status.textContent = `${people} · ${sampleCount(total, chinese)}`
}

document.addEventListener('DOMContentLoaded', showContributors)
