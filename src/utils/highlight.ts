/**
 * Resaltador de sintaxis mínimo para el panel de código del hero.
 *
 * No es un parser completo: reconoce comentarios, cadenas, palabras clave y
 * números. Suficiente para que las líneas del JSON se vean como código real.
 */

const KEYWORDS = new Set([
	'const',
	'let',
	'var',
	'function',
	'return',
	'await',
	'async',
	'import',
	'export',
	'from',
	'new',
	'if',
	'else',
	'for',
	'of',
	'in',
	'true',
	'false',
	'null',
	'undefined',
	'class',
	'extends',
	'type',
	'interface',
	'as',
]);

const TOKEN_RE = /(\/\/[^\n]*)|('[^']*'|"[^"]*"|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)/g;

export function escapeHtml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
}

export function highlightLine(line: string): string {
	let out = '';
	let last = 0;
	let match: RegExpExecArray | null;

	TOKEN_RE.lastIndex = 0;

	while ((match = TOKEN_RE.exec(line)) !== null) {
		out += escapeHtml(line.slice(last, match.index));

		const [full, comment, str, word, num] = match;

		if (comment) {
			out += `<span class="tok-comment">${escapeHtml(comment)}</span>`;
		} else if (str) {
			out += `<span class="tok-string">${escapeHtml(str)}</span>`;
		} else if (num) {
			out += `<span class="tok-number">${escapeHtml(num)}</span>`;
		} else if (word && KEYWORDS.has(word)) {
			out += `<span class="tok-keyword">${escapeHtml(word)}</span>`;
		} else {
			out += escapeHtml(full);
		}

		last = match.index + full.length;
	}

	out += escapeHtml(line.slice(last));
	return out;
}
