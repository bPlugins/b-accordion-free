const stripHtml = (html) => {
	const el = document.createElement('div');
	el.innerHTML = String(html);
	return (el.textContent || '').replace(/\s+/g, ' ').trim();
};

export function renderFaqSchema(attributes, blockId = 'default') {
	if (!attributes?.enableFaqSchema || !attributes?.accordions?.length) {
		return;
	}

	const max = parseInt(attributes?.maxFaqItems, 10) || 2;

	const items = attributes.accordions
		.slice(0, max)
		.map(faq => ({
			"@type": "Question",
			"name": stripHtml(faq.title),
			"acceptedAnswer": {
				"@type": "Answer",
				"text": stripHtml(faq.content)
			}
		}))
		.filter(faq => faq.name && faq.acceptedAnswer.text);

	if (!items.length) return;

	const schema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		"mainEntity": items
	};

	// One schema tag per block, so multiple accordions on a page each get theirs.
	if (document.querySelector(`script[data-faq-schema="${blockId}"]`)) return;

	const script = document.createElement('script');
	script.type = 'application/ld+json';
	script.dataset.faqSchema = blockId;
	script.textContent = JSON.stringify(schema);

	document.head.appendChild(script);
}
