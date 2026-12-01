'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV } from '@/lib/content';

function normalizePath(p: string) {
  if (!p) return '/';
  return p.endsWith('/') ? p : `${p}/`;
}

export default function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const lastCollapsedWidthRef = useRef<number>(0);

  const [isWide, setIsWide] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const supportsPopover = () =>
    typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');

  // Measure whether the inline navigation row fits without wrapping/overflow
  useLayoutEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const measure = () => {
      const currentWidth = header.clientWidth;
      const currentlyWide = header.classList.contains('is-wide');

      // Avoid thrashing: when collapsed, only re-measure if header width grew
      if (!currentlyWide && currentWidth <= lastCollapsedWidthRef.current && lastCollapsedWidthRef.current > 0) {
        return;
      }

      const wasOpen = supportsPopover()
        ? menu.matches(':popover-open')
        : menu.classList.contains(':popover-open');

      header.classList.add('is-measuring');
      if (wasOpen && supportsPopover()) {
        try {
          menu.hidePopover();
        } catch {}
      }

      menu.removeAttribute('popover');
      header.classList.add('is-wide');

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (fits) {
        lastCollapsedWidthRef.current = 0;
        setIsWide(true);
        setIsOpen(false);
        menu.classList.remove(':popover-open');
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        lastCollapsedWidthRef.current = currentWidth;
        setIsWide(false);
        if (wasOpen) {
          if (supportsPopover()) {
            try {
              menu.showPopover();
            } catch {}
          } else {
            menu.classList.add(':popover-open');
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    measure();

    const ro = new ResizeObserver(() => {
      measure();
    });
    ro.observe(header);
    ro.observe(menu);

    return () => ro.disconnect();
  }, []);

  // Sync aria-expanded with native popover toggle events
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const onToggle = (e: Event) => {
      const toggleEvent = e as ToggleEvent;
      setIsOpen(toggleEvent.newState === 'open');
    };

    menu.addEventListener('toggle', onToggle);
    return () => menu.removeEventListener('toggle', onToggle);
  }, []);

  // Fallback click/Escape/outside-click handling only when native Popover API is unavailable
  useEffect(() => {
    if (supportsPopover() || !isOpen || isWide) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        menuRef.current?.classList.remove(':popover-open');
        setIsOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        !(target instanceof Element && target.closest('.menu-button'))
      ) {
        menuRef.current.classList.remove(':popover-open');
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [isOpen, isWide]);

  const closeMenu = () => {
    const menu = menuRef.current;
    if (!menu || isWide) return;
    if (supportsPopover()) {
      try {
        if (menu.matches(':popover-open')) menu.hidePopover();
      } catch {}
    } else {
      menu.classList.remove(':popover-open');
    }
    setIsOpen(false);
  };

  // Close menu when route changes
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  const handleFallbackToggle = () => {
    if (supportsPopover()) return;
    const menu = menuRef.current;
    if (!menu) return;
    const next = !isOpen;
    menu.classList.toggle(':popover-open', next);
    setIsOpen(next);
  };

  const currentPath = normalizePath(pathname || '/');

  return (
    <header ref={headerRef} className="site-header bg-forest text-chalk sticky top-0 z-40 shadow-sm">
      <div
        ref={innerRef}
        className="header-inner mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4"
      >
        <Link
          href="/"
          className="font-display text-xl sm:text-2xl font-extrabold whitespace-nowrap text-chalk hover:text-sun transition-colors"
        >
          The Africhild Initiative
        </Link>

        <nav className="site-nav flex items-center" aria-label="Main">
          <button
            type="button"
            className="menu-button inline-flex h-11 w-11 items-center justify-center rounded-lg border border-chalk/30 text-chalk hover:bg-chalk/10 transition-colors cursor-pointer"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="site-menu"
            onClick={handleFallbackToggle}
            {...({ popovertarget: 'site-menu', popovertargetaction: 'toggle' } as any)}
          >
            {isOpen ? (
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className="site-menu rounded-xl border border-chalk/20 bg-forest p-3 text-base text-chalk shadow-2xl"
            {...(!isWide ? ({ popover: 'auto' } as any) : {})}
          >
            {NAV.map(([label, href]) => {
              const isCurrent = currentPath === normalizePath(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={closeMenu}
                    aria-current={isCurrent ? 'page' : undefined}
                    className="block rounded-lg px-3 py-2.5 whitespace-nowrap hover:text-sun hover:underline underline-offset-4 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
