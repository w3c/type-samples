function sampleIssueURL(template, script, language, features, source) {
	const url = new URL(template)
	const labels = features.map(feature => feature.topic)
	url.searchParams.set('title', script + ' ' + language + ': ' + labels.join(' '))
	url.searchParams.set('body', [
		'<!-- Replace this line with one image / 请将此行替换为一张图片 / この行を画像1枚に置き換えてください -->',
		'',
		'---',
		...features.map(feature => 'tag: ' + feature.topic + ' ' + feature.description.trim()),
		'source: ' + source.trim(),
		'---',
	].join('\n'))
	return url.href
}

function setupSampleSubmission() {
	const link = document.getElementById('submit-sample')
	const dialog = document.createElement('dialog')
	if (!link || !dialog.showModal) return

	const locale = document.documentElement.lang.toLowerCase()
	const t = (en, zh, ja) => locale === 'zh-hans' ? zh : locale === 'ja' ? ja : en
	dialog.id = 'sample-dialog'
	dialog.setAttribute('aria-labelledby', 'sample-heading')
	dialog.innerHTML = `
		<form>
			<header>
				<strong id="sample-heading">${t('Submit a sample', '提交排版案例', '組版サンプルを投稿')}</strong>
				<button type="button" id="sample-close" aria-label="${t('Close', '关闭', '閉じる')}">×</button>
			</header>
			<p>${t('Describe one image here. On GitHub, replace the first line with your image and submit the issue for review.', '请在此描述一张图片。前往 GitHub 后，将正文第一行替换为图片，再提交议题以供审核。', 'ここでは画像1枚について説明を入力します。GitHubに移動したら、本文の1行目を画像に置き換えてから、レビュー用のissueとして投稿してください。')}</p>
			<div class="sample-fields">
				<label>${t('Script', '文种', '文字体系')}<select required id="sample-script"></select></label>
				<label>${t('Language tag', '语言标签', '言語タグ')}<input required id="sample-language" list="sample-languages" placeholder="he, zh-Hans, …" autocapitalize="none" spellcheck="false"></label>
			</div>
			<datalist id="sample-languages"></datalist>
			<a href="https://r12a.github.io/app-subtags/" target="_blank" rel="noopener">${t('Look up a language tag', '查询语言标签', '言語タグを調べる')}</a>
			<div id="sample-features"></div>
			<button type="button" id="sample-add">${t('+ Add another feature', '＋ 添加其他排版特征', '＋組版上の特徴を追加')}</button>
			<label id="sample-source-label">${t('Source', '出处', '出典')}
				<input required pattern=".*\\S.*" id="sample-source" dir="auto" placeholder="${t('Publication, page and date, or website and URL', '出版物、页码和日期，或网站名称和链接', '出版物名・ページ・日付、またはウェブサイト名とURL')}">
			</label>
			<p>${t('For third-party material, crop to the relevant excerpt.', '使用第三方材料时，请仅截取相关部分。', '第三者の資料を使う場合は、該当する部分だけを切り抜いてください。')}
				<a href="https://github.com/w3c/type-samples/blob/gh-pages/CONTRIBUTING.md" target="_blank" rel="noopener">${t('Contribution terms', '贡献条款', '投稿の条件')}</a>
			</p>
			<button type="submit">${t('Continue to GitHub', '前往 GitHub', 'GitHubへ進む')} →</button>
		</form>`

	const find = selector => dialog.querySelector(selector)
	const script = find('#sample-script')
	const language = find('#sample-language')
	const rows = find('#sample-features')
	const add = find('#sample-add')
	appendFilterOptions(script, typeSampleFilters.script, locale)
	script.options[0].text = t('Choose a script', '选择文种', '文字体系を選択')

	// Suggest common tags while allowing languages outside this list.
	if (Intl.DisplayNames) {
		const names = new Intl.DisplayNames(locale, { type: 'language' })
		for (const tag of 'am ar bo de el en es fa fr he hi ja jv km ko lo ml mn my nqo ru ta th ur zh zh-Hans zh-Hant'.split(' ')) {
			find('datalist').append(new Option(names.of(tag), tag))
		}
	}

	function updateFeatures() {
		const selects = [...rows.querySelectorAll('select')]
		const selected = new Set(selects.map(select => select.value))
		selects.forEach((select, index) => {
			const row = select.closest('fieldset')
			row.querySelector('legend').textContent = t('Feature ', '排版特征 ', '組版上の特徴') + (index + 1)
			row.querySelector('button').hidden = selects.length === 1
			for (const option of select.options) {
				option.disabled = !!option.value && option.value !== select.value && selected.has(option.value)
			}
		})
		add.disabled = selects.length >= selects[0].options.length - 1
	}

	function addFeature() {
		const row = document.createElement('fieldset')
		row.innerHTML = `
			<legend></legend>
			<label>${t('Topic', '主题', 'トピック')}<select required></select></label>
			<label>${t('Short description', '简短描述（英文）', '短い説明（英語）')}<input required pattern=".*\\S.*" dir="auto" placeholder="${t('What does the image illustrate?', '图片展示了什么排版特征？（英文）', '画像が示す組版上の特徴（英語で）')}"></label>
			<button type="button">${t('Remove', '移除', '削除')}</button>`
		const select = row.querySelector('select')
		appendFilterOptions(select, typeSampleFilters.topics, locale)
		select.options[0].text = t('Choose a topic', '选择主题', 'トピックを選択')
		select.onchange = updateFeatures
		row.querySelector('button').onclick = () => {
			row.remove()
			updateFeatures()
			add.focus()
		}
		rows.append(row)
		updateFeatures()
		select.focus()
	}

	addFeature()
	add.onclick = addFeature
	language.oninput = () => language.setCustomValidity('')
	find('form').onsubmit = event => {
		event.preventDefault()
		let tag
		try {
			tag = Intl.getCanonicalLocales(language.value.trim())[0]
		} catch {
			language.setCustomValidity(t('Enter a language tag such as he or zh-Hans.', '请输入语言标签，例如 he 或 zh-Hans。', 'heやzh-Hansのような言語タグを入力してください。'))
			language.reportValidity()
			return
		}
		const features = [...rows.children].map(row => ({
			topic: row.querySelector('select').value,
			description: row.querySelector('input').value,
		}))
		window.location.assign(sampleIssueURL(link.href, script.value, tag, features, find('#sample-source').value))
	}

	document.body.append(dialog)
	find('#sample-close').onclick = () => dialog.close()
	link.setAttribute('aria-haspopup', 'dialog')
	link.onclick = event => {
		if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
		event.preventDefault()
		dialog.showModal()
		script.focus()
	}
}

setupSampleSubmission()
