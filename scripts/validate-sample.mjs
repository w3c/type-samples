import { getPageFilters, getPageScriptCodes } from './check-script-labels.mjs'

const filters = getPageFilters()
const scripts = getPageScriptCodes(filters)
const topics = new Set(filters.topics.flatMap(group => group.options || [group]).map(item => item.value).filter(Boolean))

export function validateSample(title, body) {
	const errors = []
	const match = title.trim().match(/^(\S+)\s+([^\s:]+):\s+(.+)$/)
	const labels = match ? match[3].split(/\s+/) : []
	if (!match) {
		errors.push('Use a title like `hebr he: justification text_decoration`.')
	} else {
		if (!scripts.has(match[1])) errors.push('Choose a script code from the Visual Index, such as `hebr`.')
		try {
			Intl.getCanonicalLocales(match[2])
		} catch {
			errors.push('Use a language tag such as `he` or `zh-Hans`.')
		}
		if (labels.some(label => !topics.has(label))) errors.push('Use Visual Index topic labels without the `i:` prefix in the title.')
		if (new Set(labels).size !== labels.length) errors.push('List each topic only once in the title.')
	}

	const lines = (body || '').replace(/<!--[\s\S]*?-->/g, '').trim().split(/\r?\n/).map(line => line.trim()).filter(Boolean)
	const start = lines.indexOf('---')
	const image = lines.slice(0, start < 0 ? lines.length : start).join('\n')
	const images = lines.join('\n').match(/!\[[^\]\n]*\]\(|<img\b/gi) || []
	if (images.length !== 1 || !/^(?:!\[[^\]\n]*\]\(https?:\/\/\S+\)|<img\s+[^>]*\bsrc=["']https?:\/\/[^"'\s]+["'][^>]*>)$/i.test(image)) {
		errors.push('Drag and drop exactly one image above the metadata, replacing the introductory text.')
	}
	if (start < 0 || lines.indexOf('---', start + 1) !== lines.length - 1) {
		errors.push('Enclose the metadata between two lines containing only `---`.')
		return errors
	}

	const metadata = lines.slice(start + 1, -1)
	if (!/^source:\s+\S/.test(metadata.at(-1) || '') || metadata.at(-1).includes('description_of_the_image_source_and_link_for_online_resources')) {
		errors.push('End the metadata with `source:` and the actual image source.')
	}
	if (metadata.at(-1)?.startsWith('source:')) metadata.pop()
	const tags = metadata.map(line => line.match(/^tag:\s+(\S+)\s+(?!short_description$)\S/)?.[1])
	if (!tags.length || tags.some(tag => !topics.has(tag))) {
		errors.push('Use one line per feature, for example `tag: justification Stretched letters fill the line.`')
	}
	if (match && (tags.length !== labels.length || labels.some(label => !tags.includes(label)))) {
		errors.push('Give each title topic exactly one matching `tag:` line and remove any extra tags.')
	}
	return errors
}

const marker = '<!-- type-samples-validation -->'

export async function reviewSample(github, params) {
	// Queued events may predate a correction or moderator action.
	const api = github.rest.issues
	const { data: issue } = await api.get(params)
	if (issue.state !== 'open' || !issue.labels.some(label => label.name === 'pending')) return

	const errors = validateSample(issue.title, issue.body)
	const comments = await github.paginate(api.listComments, { ...params, per_page: 100 })
	const previous = comments.find(comment => comment.user?.login === 'github-actions[bot]' && comment.body?.startsWith(marker))
	if (!errors.length && !previous) return

	const message = errors.length
		? 'Please edit the original issue to fix the following before review. GitHub will check it again automatically.\n\n' +
			errors.map(error => '- ' + error).join('\n') +
			'\n\n[Submission instructions and examples](https://github.com/w3c/type-samples/blob/gh-pages/README.md#how-to-submit-an-image)'
		: 'The submission format now passes. A moderator will review the sample.'
	const body = marker + '\n' + message
	if (!previous) await api.createComment({ ...params, body })
	else if (previous.body !== body) {
		await api.updateComment({ owner: params.owner, repo: params.repo, comment_id: previous.id, body })
	}
}
