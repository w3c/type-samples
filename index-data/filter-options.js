var typeSampleFilters = {
	topics: [
		{ value: '', label: 'All topics', translations: { 'zh-hans': '所有主题', 'ja': 'すべてのトピック' } },
		{
			label: 'Text direction',
			translations: { 'zh-hans': '文本方向', 'ja': '書字方向' },
			options: [
				{ value: 'writing_mode', label: 'Writing mode', translations: { 'zh-hans': '行文模式', 'ja': '書字モード（縦書き・横書き）' } },
				{ value: 'bidi_text', label: 'Bidirectional text', translations: { 'zh-hans': '双向文本', 'ja': '双方向テキスト' } },
			],
		},
		{
			label: 'Glyph shaping & positioning',
			translations: { 'zh-hans': '字形的变形与定位', 'ja': '字形の整形と配置' },
			options: [
				{ value: 'fonts', label: 'Fonts & font styles', translations: { 'zh-hans': '字型与字型样式', 'ja': 'フォントとフォントスタイル' } },
				{ value: 'glyphs', label: 'Context-based shaping & positioning', translations: { 'zh-hans': '基于上下文的字形变形与定位', 'ja': '文脈に応じた字形の整形と配置' } },
				{ value: 'cursive', label: 'Cursive text', translations: { 'zh-hans': '连写文本', 'ja': '連綿体のテキスト' } },
				{ value: 'letterforms', label: 'Letterform slopes, weights, & italics', translations: { 'zh-hans': '斜体、字重与意大利体', 'ja': '字形の傾き・ウェイト・イタリック' } },
				{ value: 'transforms', label: 'Case & other transforms', translations: { 'zh-hans': '大小写与其他变换', 'ja': '大文字・小文字などの変換' } },
			],
		},
		{
			label: 'Typographic units',
			translations: { 'zh-hans': '排版单元', 'ja': '組版の単位' },
			options: [
				{ value: 'encoding', label: 'Characters & encoding', translations: { 'zh-hans': '字符与编码', 'ja': '文字と符号化' } },
				{ value: 'segmentation', label: 'Grapheme/word segmentation & selection', translations: { 'zh-hans': '字素、词语的分割与选择', 'ja': '書記素・単語の区切りと選択' } },
			],
		},
		{
			label: 'Punctuation & other inline features',
			translations: { 'zh-hans': '标点符号与其他行内特性', 'ja': '約物などの行内の要素' },
			options: [
				{ value: 'punctuation_etc', label: 'Phrase & section boundaries', translations: { 'zh-hans': '短语与章节边界', 'ja': '句や節の区切り' } },
				{ value: 'quotations', label: 'Quotations & citations', translations: { 'zh-hans': '引文', 'ja': '引用' } },
				{ value: 'emphasis', label: 'Emphasis & highlighting', translations: { 'zh-hans': '强调与突出显示', 'ja': '強調と目立たせ' } },
				{ value: 'abbrev', label: 'Abbreviation, ellipsis, & repetition', translations: { 'zh-hans': '缩写、省略与重复', 'ja': '略記・省略・繰り返し' } },
				{ value: 'inline_notes', label: 'Inline notes & annotations', translations: { 'zh-hans': '行内注与行间注', 'ja': '行内の注とルビ' } },
				{ value: 'text_decoration', label: 'Text decoration & other inline features', translations: { 'zh-hans': '文本标示与其他行内特性', 'ja': '傍線などの行内の装飾' } },
				{ value: 'data_formats', label: 'Data formats & numbers', translations: { 'zh-hans': '数据格式与数字', 'ja': 'データの書式と数字' } },
			],
		},
		{
			label: 'Line & paragraph layout',
			translations: { 'zh-hans': '行与段落版式', 'ja': '行と段落の組版' },
			options: [
				{ value: 'line_breaking', label: 'Line breaking & hyphenation', translations: { 'zh-hans': '换行与断词连字', 'ja': '改行とハイフネーション' } },
				{ value: 'justification', label: 'Text alignment & justification', translations: { 'zh-hans': '文本对齐', 'ja': '行揃えと両端揃え' } },
				{ value: 'spacing', label: 'Text spacing', translations: { 'zh-hans': '文本的间距调整', 'ja': '文字の間隔' } },
				{ value: 'baselines', label: 'Baselines, line height, etc.', translations: { 'zh-hans': '基线、行高等', 'ja': 'ベースライン・行の高さなど' } },
				{ value: 'lists', label: 'Lists, counters, etc.', translations: { 'zh-hans': '列表、计数器等', 'ja': '箇条書き・番号付けなど' } },
				{ value: 'initials', label: 'Styling initials', translations: { 'zh-hans': '首字样式', 'ja': '頭文字の装飾' } },
			],
		},
		{
			label: 'Page & book layout',
			translations: { 'zh-hans': '页面与书籍版式', 'ja': 'ページと書籍の組版' },
			options: [
				{ value: 'page_layout', label: 'General page layout & progression', translations: { 'zh-hans': '基本页面版式与装订方向', 'ja': 'ページの基本的な組版と進行方向' } },
				{ value: 'grids_tables', label: 'Grids & tables', translations: { 'zh-hans': '网格与表格', 'ja': 'グリッドと表' } },
				{ value: 'footnotes_etc', label: 'Footnotes, endnotes, etc.', translations: { 'zh-hans': '脚注、尾注等', 'ja': '脚注・後注など' } },
				{ value: 'headers_footers', label: 'Page headers, footers, etc.', translations: { 'zh-hans': '页眉、页脚等', 'ja': '柱・ノンブルなど' } },
				{ value: 'interaction', label: 'Forms & user interaction', translations: { 'zh-hans': '表单与用户交互', 'ja': 'フォームとユーザー操作' } },
			],
		},
	],
	script: [
		{ value: '', label: 'All scripts', translations: { 'zh-hans': '所有文种', 'ja': 'すべての文字体系' } },
		{ value: 'adlm', label: 'Adlam', translations: { 'zh-hans': '阿德拉姆字母', 'ja': 'アドラム文字' } },
		{ value: 'arab', label: 'Arabic', translations: { 'zh-hans': '阿拉伯字母', 'ja': 'アラビア文字' } },
		{ value: 'bopo', label: 'Bopomofo', translations: { 'zh-hans': '注音符号', 'ja': '注音符号' } },
		{ value: 'cans', label: 'Canadian Aboriginal Syllabics', translations: { 'zh-hans': '加拿大原住民音节文字', 'ja': 'カナダ先住民音節文字' } },
		{ value: 'cyrl', label: 'Cyrillic', translations: { 'zh-hans': '西里尔字母', 'ja': 'キリル文字' } },
		{ value: 'deva', label: 'Devanagari', translations: { 'zh-hans': '天城文', 'ja': 'デーヴァナーガリー文字' } },
		{ value: 'ethi', label: 'Ethiopic', translations: { 'zh-hans': '吉兹字母', 'ja': 'エチオピア文字' } },
		{ value: 'grek', label: 'Greek', translations: { 'zh-hans': '希腊字母', 'ja': 'ギリシア文字' } },
		{ value: 'hang', label: 'Hangul', translations: { 'zh-hans': '韩古尔', 'ja': 'ハングル' } },
		{ value: 'hani', label: 'Chinese', translations: { 'zh-hans': '中文', 'ja': '中国語' } },
		{ value: 'hebr', label: 'Hebrew', translations: { 'zh-hans': '希伯来字母', 'ja': 'ヘブライ文字' } },
		{ value: 'jpan', label: 'Japanese', translations: { 'zh-hans': '日文', 'ja': '日本語' } },
		{ value: 'java', label: 'Javanese', translations: { 'zh-hans': '爪哇字母', 'ja': 'ジャワ文字' } },
		{ value: 'khmr', label: 'Khmer', translations: { 'zh-hans': '高棉文', 'ja': 'クメール文字' } },
		{ value: 'kore', label: 'Korean', translations: { 'zh-hans': '朝鲜语/韩国语', 'ja': '韓国語・朝鮮語' } },
		{ value: 'laoo', label: 'Lao', translations: { 'zh-hans': '老挝文', 'ja': 'ラーオ文字' } },
		{ value: 'latn', label: 'Latin', translations: { 'zh-hans': '拉丁字母', 'ja': 'ラテン文字' } },
		{ value: 'mlym', label: 'Malayalam', translations: { 'zh-hans': '马拉雅拉姆文', 'ja': 'マラヤーラム文字' } },
		{ value: 'mong', label: 'Mongolian', translations: { 'zh-hans': '蒙文', 'ja': 'モンゴル文字' } },
		{ value: 'nkoo', label: "N'Ko", translations: { 'zh-hans': '西非书面字母', 'ja': 'ンコ文字' } },
		{ value: 'taml', label: 'Tamil', translations: { 'zh-hans': '泰米尔文', 'ja': 'タミル文字' } },
		{ value: 'thai', label: 'Thai', translations: { 'zh-hans': '泰文', 'ja': 'タイ文字' } },
		{ value: 'tibt', label: 'Tibetan', translations: { 'zh-hans': '藏文', 'ja': 'チベット文字' } },
		{ value: 'yiii', label: 'Yi', translations: { 'zh-hans': '彝文', 'ja': 'イ文字' } },
	],
}

function getFilterLabel(item, language) {
	if (item.translations && item.translations[language]) return item.translations[language]
	return item.label
}

function appendFilterOptions(parent, items, language) {
	for (var i = 0; i < items.length; i++) {
		var item = items[i]
		var element

		if (item.options) {
			element = document.createElement('optgroup')
			element.label = getFilterLabel(item, language)
			appendFilterOptions(element, item.options, language)
		}
		else {
			element = document.createElement('option')
			element.value = item.value
			element.textContent = getFilterLabel(item, language)
		}

		parent.appendChild(element)
	}
}

function populateTypeSampleFilters() {
	var language = document.documentElement.lang.toLowerCase()

	for (var id in typeSampleFilters) {
		var select = document.getElementById(id)
		if (!select) continue

		select.textContent = ''
		appendFilterOptions(select, typeSampleFilters[id], language)
	}
}

document.addEventListener('DOMContentLoaded', populateTypeSampleFilters)
