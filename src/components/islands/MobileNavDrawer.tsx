import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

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
	const panelRef = useRef<HTMLElement>(null);

	useEffect(() => {
		if (!open) return;

		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				setOpen(false);
				triggerRef.current?.focus();
			}
		};
		const onPointerDown = (e: PointerEvent) => {
			const target = e.target as Node;
			if (panelRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
			setOpen(false);
		};
		// The panel is fixed under the 60px header, so it must close when the
		// desktop navigation takes over at the same 810px breakpoint.
		const desktop = window.matchMedia('(min-width: 810px)');
		const onDesktop = () => {
			if (desktop.matches) setOpen(false);
		};

		document.addEventListener('keydown', onKeyDown);
		document.addEventListener('pointerdown', onPointerDown);
		desktop.addEventListener('change', onDesktop);
		return () => {
			document.removeEventListener('keydown', onKeyDown);
			document.removeEventListener('pointerdown', onPointerDown);
			desktop.removeEventListener('change', onDesktop);
		};
	}, [open]);

	return (
		<div className='min-[810px]:hidden flex items-center'>
			<button
				ref={triggerRef}
				type='button'
				onClick={() => setOpen((value) => !value)}
				aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
				aria-expanded={open}
				aria-controls='mobile-nav-panel'
				className='inline-flex h-10 w-10 items-center justify-center border-0 bg-transparent text-[#5d5f5f] transition-colors hover:text-[#1a1c1c]'
			>
				{open ? <X size={22} strokeWidth={1.5} aria-hidden='true' /> : <Menu size={24} strokeWidth={1.5} aria-hidden='true' />}
			</button>

			{open &&
				createPortal(
					<nav
						ref={panelRef}
						id='mobile-nav-panel'
						aria-label='Mobile navigation'
						className='fixed inset-x-0 top-[60px] z-40 border-x border-b border-[#c6c6c6] bg-[#faf9f5] min-[810px]:hidden'
					>
						<ul className='flex flex-col'>
							{links.map((item) => {
								const isActive = currentPath === item.href || (item.href !== '/' && currentPath.startsWith(item.href));
								return (
									<li key={item.href} className='border-b border-[#e2e2e2]'>
										<a
											href={item.href}
											aria-current={isActive ? 'page' : undefined}
											onClick={() => setOpen(false)}
											className={`flex h-[60px] items-center justify-between px-6 text-[16px] leading-[24px] no-underline transition-colors ${
												isActive ? 'text-[#c45600]' : 'text-[#1a1c1c] hover:text-[#c45600]'
											}`}
										>
											<span>{item.label}</span>
											<ArrowUpRight
												size={16}
												strokeWidth={1.5}
												aria-hidden='true'
												className={isActive ? 'shrink-0 text-[#c45600]' : 'shrink-0 text-[#909191]'}
											/>
										</a>
									</li>
								);
							})}
							<li>
								<a
									href='/#contact-form'
									onClick={() => setOpen(false)}
									className='flex h-[60px] items-center justify-center gap-2.5 text-[16px] leading-[24px] text-[#1a1c1c] no-underline transition-colors hover:text-[#c45600]'
								>
									<span className='relative flex h-2.5 w-2.5' aria-hidden='true'>
										<span className='avail-halo-ring absolute inline-flex h-full w-full rounded-full bg-[#00a825]' />
										<span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00a825]' />
									</span>
									Available for freelance &amp; full-time
								</a>
							</li>
						</ul>
					</nav>,
					document.body
				)}
		</div>
	);
}
