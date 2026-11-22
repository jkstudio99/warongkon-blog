import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface NavLinkItem {
	label: string;
	href: string;
}

interface MobileNavDrawerProps {
	links: NavLinkItem[];
	currentPath: string;
}

export default function MobileNavDrawer({ links, currentPath }: MobileNavDrawerProps) {
	const [open, setOpen] = useState(false);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		if (!open) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		// The native modal makes the rest of the document inert. A body portal
		// keeps it outside the sticky header's backdrop-filter containing block.
		dialogRef.current?.showModal();
		closeRef.current?.focus();

		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				e.preventDefault();
				setOpen(false);
			} else if (e.key === 'Tab') {
				const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]');
				if (!focusable?.length) return;
				const first = focusable[0];
				const last = focusable[focusable.length - 1];
				if (e.shiftKey && document.activeElement === first) {
					e.preventDefault();
					last.focus();
				} else if (!e.shiftKey && document.activeElement === last) {
					e.preventDefault();
					first.focus();
				}
			}
		};
		const desktop = window.matchMedia('(min-width: 810px)');
		const onDesktop = () => {
			if (desktop.matches) setOpen(false);
		};
		desktop.addEventListener('change', onDesktop);
		window.addEventListener('keydown', onKeyDown);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener('keydown', onKeyDown);
			desktop.removeEventListener('change', onDesktop);
			// Restore only when the trigger is still visible (not after resizing).
			if (triggerRef.current?.getClientRects().length) triggerRef.current.focus();
		};
	}, [open]);

	return (
		<div className='min-[810px]:hidden flex items-center'>
			<button
				ref={triggerRef}
				type='button'
				onClick={() => setOpen(true)}
				aria-label='Open navigation menu'
				aria-expanded={open}
				aria-controls='mobile-nav-drawer'
				className='inline-flex h-10 w-10 items-center justify-center border-0 bg-transparent text-[#5d5f5f] transition-colors hover:text-[#1a1c1c]'
			>
				<svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round'>
					<line x1='3' y1='9' x2='21' y2='9' />
					<line x1='3' y1='15' x2='21' y2='15' />
				</svg>
			</button>

			{open &&
				createPortal(
					<dialog
						ref={dialogRef}
						id='mobile-nav-drawer'
						aria-modal='true'
						aria-label='Mobile navigation'
						onCancel={(event) => {
							event.preventDefault();
							setOpen(false);
						}}
						onClose={() => setOpen(false)}
						className='fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-y-auto border-0 bg-[#faf9f5] p-0 text-[#1a1c1c]'
					>
						<div className='flex min-h-full flex-col'>
							<div className='flex h-[60px] items-center justify-between border-b border-[#e2e2e2] px-6'>
								<a
									href='/'
									onClick={() => setOpen(false)}
									className='font-serif text-[22px] font-medium tracking-tight text-[#1a1c1c] no-underline'
								>
									Warongkon
								</a>
								<button
									ref={closeRef}
									type='button'
									onClick={() => setOpen(false)}
									aria-label='Close navigation menu'
									className='inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#e2e2e2] text-[#1a1c1c] hover:bg-[#f4f3ee]'
								>
									<svg
										width='20'
										height='20'
										viewBox='0 0 24 24'
										fill='none'
										stroke='currentColor'
										strokeWidth='1.75'
										strokeLinecap='round'
									>
										<line x1='6' y1='6' x2='18' y2='18' />
										<line x1='18' y1='6' x2='6' y2='18' />
									</svg>
								</button>
							</div>

							<div className='flex flex-1 flex-col justify-between px-6 py-8'>
								<ul className='flex flex-col divide-y divide-[#e2e2e2] border-y border-[#e2e2e2]'>
									{links.map((item) => {
										const isActive = currentPath === item.href || (item.href !== '/' && currentPath.startsWith(item.href));
										return (
											<li key={item.href}>
												<a
													href={item.href}
													aria-current={isActive ? 'page' : undefined}
													onClick={() => setOpen(false)}
													className={`flex items-center justify-between py-5 font-serif text-2xl font-medium no-underline transition-colors ${
														isActive ? 'text-[#ea6c11]' : 'text-[#1a1c1c] hover:text-[#ea6c11]'
													}`}
												>
													<span>{item.label}</span>
													<span aria-hidden='true' className='text-base text-[#909191]'>
														↗
													</span>
												</a>
											</li>
										);
									})}
								</ul>

								<div className='space-y-4 pt-8'>
									<a
										href='/#contact-form'
										onClick={() => setOpen(false)}
										className='flex w-full items-center justify-center gap-2.5 rounded-md border border-[#e2e2e2] bg-[#f4f3ee] px-4 py-3.5 text-sm font-medium text-[#1a1c1c] no-underline'
									>
										<span className='relative flex h-2.5 w-2.5'>
											<span className='avail-halo-ring absolute inline-flex h-full w-full rounded-full bg-[#00a825]' />
											<span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00a825]' />
										</span>
										Available for freelance &amp; full-time
									</a>
									<p className='text-center text-xs text-[#5d5f5f]'>Bangkok, Thailand · warongkon.gen@gmail.com</p>
								</div>
							</div>
						</div>
					</dialog>,
					document.body
				)}
		</div>
	);
}
