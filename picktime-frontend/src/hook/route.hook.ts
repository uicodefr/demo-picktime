'use client';

import { usePathname } from 'next/navigation';

export function useIsActive(
  href: string,
  activeClassname = 'is-active'
): string {
  if (href === usePathname()) {
    return activeClassname;
  } else {
    return '';
  }
}
