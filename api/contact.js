export default async function handler(req, res) {
	if (req.method === 'OPTIONS') {
		res.setHeader('Allow', 'POST, OPTIONS');
		return res.status(204).end();
	}

	if (req.method !== 'POST') {
		res.setHeader('Allow', 'POST, OPTIONS');
		return res.status(405).json({ ok: false, error: 'Method not allowed' });
	}

	const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
	if (!webhookUrl) {
		return res.status(503).json({
			ok: false,
			error: 'GOOGLE_SHEETS_WEBHOOK_URL is not configured on the server.'
		});
	}

	let body = req.body;
	if (typeof body === 'string') {
		try {
			body = JSON.parse(body);
		} catch {
			return res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
		}
	}

	const name = String(body?.name ?? '').trim();
	const email = String(body?.email ?? '').trim();
	const subject = String(body?.subject ?? '').trim();
	const message = String(body?.message ?? '').trim();

	if (!name || !email || !subject || !message) {
		return res.status(400).json({ ok: false, error: 'Missing required fields.' });
	}

	const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	if (!emailValid) {
		return res.status(400).json({ ok: false, error: 'Invalid email address.' });
	}

	const timestamp = new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Bangkok' }) + ' +07:00';

	try {
		const upstream = await fetch(webhookUrl, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
			body: JSON.stringify({
				timestamp,
				name,
				email,
				subject,
				message,
				source: 'warongkon.dev/contact'
			}),
			redirect: 'follow'
		});

		const text = await upstream.text();
		if (!upstream.ok) {
			return res.status(502).json({
				ok: false,
				error: 'Google Sheets webhook returned an error.',
				status: upstream.status,
				detail: text.slice(0, 300)
			});
		}

		let result;
		try {
			result = JSON.parse(text);
		} catch {
			return res.status(502).json({ ok: false, error: 'Invalid response from Google Sheets webhook.' });
		}
		if (result.ok !== true) {
			return res.status(502).json({ ok: false, error: 'Google Sheets did not confirm the submission.' });
		}

		return res.status(200).json({ ok: true, timestamp });
	} catch (error) {
		return res.status(502).json({
			ok: false,
			error: 'Failed to reach Google Sheets webhook.',
			detail: error instanceof Error ? error.message : String(error)
		});
	}
}
