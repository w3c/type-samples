import test from 'node:test'
import assert from 'node:assert/strict'
import { validateSample, reviewSample } from '../scripts/validate-sample.mjs'

const title = 'hebr he: justification text_decoration'
const image = '![Sample](https://example.org/image.png)'
const body = `${image}

---
tag: text_decoration Underlined words
tag: justification Expanded spaces
source: Newspaper, page 2
---`

test('accepts Markdown and GitHub HTML uploads with matching topics in either order', () => {
	assert.deepEqual(validateSample(title, body), [])
	const html = '<img width="120" alt="Image" src="https://github.com/user-attachments/assets/example" />'
	assert.deepEqual(validateSample(title.replace('hebr he', 'hebr zh-Hans'), body.replace(image, html).replaceAll('\n', '\r\n')), [])
})

test('reports malformed submissions', () => {
	for (const [heading, content, expected] of [
		['Sample', null, /title/],
		[title.replace('hebr', 'xxxx'), body, /script code/],
		[title.replace(' he:', ' en_US:'), body, /language tag/],
		[title + ' unknown', body, /topic labels/],
		[title + ' justification', body, /only once/],
		[title, body.replace(image, '<!-- Replace this line -->'), /image/],
		[title, image + '\n' + body, /image/],
		[title, body.slice(0, -3), /metadata between/],
		[title, body.replace('Expanded spaces', ' '), /per feature/],
		[title, body.replace('justification', 'text_decoration'), /matching/],
		[title, body.replace('Newspaper, page 2', ''), /source:/],
		[title, body.replace('Newspaper, page 2', 'description_of_the_image_source_and_link_for_online_resources'), /source:/],
	]) assert.match(validateSample(heading, content).join('\n'), expected)
})

test('only comments on pending submissions and updates its own feedback after correction', async () => {
	const issue = { title, body: null, state: 'open', labels: [] }
	const writes = []
	const comments = []
	const github = {
		rest: { issues: {
			get: async () => ({ data: issue }),
			createComment: data => writes.push(data),
			updateComment: data => writes.push(data),
		} },
		paginate: async () => comments,
	}
	const review = () => reviewSample(github, { owner: 'w3c', repo: 'type-samples', issue_number: 1 })
	await review()
	issue.labels.push({ name: 'pending' })
	issue.body = body
	await review()
	assert.equal(writes.length, 0)
	issue.body = null
	await review()
	assert.match(writes[0].body, /image/)
	comments.push({ id: 1, body: writes[0].body, user: { login: 'someone' } },
		{ id: 2, body: writes[0].body, user: { login: 'github-actions[bot]' } })
	await review()
	assert.equal(writes.length, 1)
	issue.body = body
	await review()
	assert.equal(writes[1].comment_id, 2)
	assert.match(writes[1].body, /now passes/)
})
