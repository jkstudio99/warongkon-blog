import React, { useState } from 'react';

interface ContactFormProps {
	recipientEmail: string;
}

export default function ContactForm({ recipientEmail }: ContactFormProps) {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [subject, setSubject] = useState('');
	const [message, setMessage] = useState('');
	const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'email-ready'>('idle');
	const [feedback, setFeedback] = useState('');
	const [invalidField, setInvalidField] = useState('');
	const [copyFeedback, setCopyFeedback] = useState('');
	const submitting = status === 'submitting';
	const mailSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject.trim()}`);
	const mailBody = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`);
	const mailtoHref = `mailto:${recipientEmail}?subject=${mailSubject}&body=${mailBody}`;

	function showValidation(field: string, text: string) {
		setStatus('error');
		setFeedback(text);
		setInvalidField(field);
		document.getElementById(`contact-${field}`)?.focus();
	}

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(recipientEmail);
			setCopyFeedback('Email address copied.');
		} catch {
			setCopyFeedback(`Could not copy automatically. Select and copy this address: ${recipientEmail}`);
		}
	}

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		if (submitting) return;

		const missingField = (
			[
				['name', name],
				['email', email],
				['subject', subject],
				['message', message]
			] as const
		).find(([, value]) => !value.trim())?.[0];
		if (missingField) {
			showValidation(missingField, 'Please fill in your name, email, subject, and project message.');
			return;
		}

		const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
		if (!emailValid) {
			showValidation('email', 'Please provide a valid email address.');
			return;
		}
		setInvalidField('');
		setFeedback('');

		const endpoint = import.meta.env.PUBLIC_CONTACT_FORM_ENDPOINT || '/api/contact';
		if (endpoint) {
			const controller = new AbortController();
			const timeout = window.setTimeout(() => controller.abort(), 15000);
			try {
				setStatus('submitting');
				const isAppsScript = endpoint.includes("script.google.com");
				const payload = {
					timestamp: new Date().toLocaleString("sv-SE", { timeZone: "Asia/Bangkok" }) + " +07:00",
					name: name.trim(),
					email: email.trim(),
					subject: subject.trim(),
					message: message.trim()
				};
				const res = await fetch(endpoint, {
					method: 'POST',
					headers: isAppsScript
						? { 'Content-Type': 'text/plain;charset=utf-8' }
						: { 'Content-Type': 'application/json', Accept: 'application/json' },
					body: JSON.stringify(payload),
					signal: controller.signal
				});
				if (!res.ok) {
					const errData = await res.json().catch(() => ({}));
					if (res.status === 404 || res.status === 503) {
						setStatus('email-ready');
						setFeedback('Your message is ready. Open your email app below to send it. Nothing has been sent yet.');
						return;
					}
					throw new Error(errData?.error || 'Request failed');
				}
				const result = await res.json().catch(() => null);
				if (result?.ok !== true) throw new Error('Submission was not confirmed');
				setStatus('success');
				setFeedback('Thanks! Your inquiry has been sent. I will get back to you shortly.');
				setName('');
				setEmail('');
				setSubject('');
				setMessage('');
				return;
			} catch {
				setStatus('error');
				setFeedback(
					'Your message could not be sent. Your details are still here. Try again, or open your email app below to send it directly.'
				);
				return;
			} finally {
				window.clearTimeout(timeout);
			}
		}

		setStatus('email-ready');
		setFeedback('Your message is ready. Open your email app below to send it. Nothing has been sent yet.');
	}

	return (
		<form onSubmit={handleSubmit} noValidate aria-busy={submitting} className='space-y-4'>
			<div>
				<label htmlFor='contact-name' className='mb-1.5 block text-[13px] font-medium text-[#1a1c1c]'>
					Name
				</label>
				<input
					id='contact-name'
					name='name'
					type='text'
					autoComplete='name'
					disabled={submitting}
					aria-invalid={invalidField === 'name' || undefined}
					aria-describedby={invalidField === 'name' ? 'contact-feedback' : undefined}
					required
					value={name}
					onChange={(e) => setName(e.target.value)}
					placeholder='Your name'
					className='w-full rounded-lg border border-[#c6c6c6] bg-[#faf9f5] px-4 py-3 text-[15px] text-[#1a1c1c] placeholder:text-[#666860] focus:border-[#ea6c11] focus:outline-none'
				/>
			</div>

			<div>
				<label htmlFor='contact-email' className='mb-1.5 block text-[13px] font-medium text-[#1a1c1c]'>
					Email
				</label>
				<input
					id='contact-email'
					name='email'
					type='email'
					autoComplete='email'
					disabled={submitting}
					aria-invalid={invalidField === 'email' || undefined}
					aria-describedby={invalidField === 'email' ? 'contact-feedback' : undefined}
					required
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					placeholder='you@example.com'
					className='w-full rounded-lg border border-[#c6c6c6] bg-[#faf9f5] px-4 py-3 text-[15px] text-[#1a1c1c] placeholder:text-[#666860] focus:border-[#ea6c11] focus:outline-none'
				/>
			</div>

			<div>
				<label htmlFor='contact-subject' className='mb-1.5 block text-[13px] font-medium text-[#1a1c1c]'>
					Subject
				</label>
				<input
					id='contact-subject'
					name='subject'
					type='text'
					disabled={submitting}
					aria-invalid={invalidField === 'subject' || undefined}
					aria-describedby={invalidField === 'subject' ? 'contact-feedback' : undefined}
					required
					value={subject}
					onChange={(e) => setSubject(e.target.value)}
					placeholder='Product Design, Web App, or Consulting'
					className='w-full rounded-lg border border-[#c6c6c6] bg-[#faf9f5] px-4 py-3 text-[15px] text-[#1a1c1c] placeholder:text-[#666860] focus:border-[#ea6c11] focus:outline-none'
				/>
			</div>

			<div>
				<label htmlFor='contact-message' className='mb-1.5 block text-[13px] font-medium text-[#1a1c1c]'>
					Message
				</label>
				<textarea
					id='contact-message'
					name='message'
					rows={4}
					disabled={submitting}
					aria-invalid={invalidField === 'message' || undefined}
					aria-describedby={invalidField === 'message' ? 'contact-feedback' : undefined}
					required
					value={message}
					onChange={(e) => setMessage(e.target.value)}
					placeholder='Tell me about your goals, timeline, and scope...'
					className='w-full rounded-lg border border-[#c6c6c6] bg-[#faf9f5] px-4 py-3 text-[15px] text-[#1a1c1c] placeholder:text-[#666860] focus:border-[#ea6c11] focus:outline-none'
				/>
			</div>

			<p
				id='contact-feedback'
				role='status'
				aria-atomic='true'
				className={`rounded-lg px-3.5 py-2.5 text-[13px] font-medium ${
					!feedback
						? 'sr-only'
						: status === 'error'
							? 'bg-[#ffedea] text-[#a2221c]'
							: status === 'success'
								? 'bg-[#eeffeb] text-[#23602b]'
								: 'bg-[#f4f3ee] text-[#454747]'
				}`}
			>
				{feedback}
			</p>

			<button
				type='submit'
				disabled={submitting}
				className='h-12 w-full rounded-none bg-[#1a1c1c] px-6 text-[15px] font-semibold text-[#faf9f5] transition-colors hover:bg-[#ea6c11] disabled:opacity-60'
			>
				{status === 'submitting' ? 'Sending...' : 'Submit'}
			</button>
			<div className='flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#454747]'>
				<a href={mailtoHref} className='text-[#1a1c1c] underline underline-offset-4 hover:text-[#c45600]'>
					{status === 'email-ready' || status === 'error' ? 'Open email app' : recipientEmail}
				</a>
				<button type='button' onClick={copyEmail} className='min-h-11 px-2 underline underline-offset-4 hover:text-[#c45600]'>
					Copy email
				</button>
			</div>
			<p role='status' aria-atomic='true' className={copyFeedback ? 'text-[13px] text-[#454747]' : 'sr-only'}>
				{copyFeedback}
			</p>
		</form>
	);
}
