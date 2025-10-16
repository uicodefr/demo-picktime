'use client';

import type { ReactNode } from 'react';
import type { LinkProps } from 'next/link';
import { useIsActive } from '@/hook/route.hook';
import Link from 'next/link';

type MenuItemLinkProps = LinkProps & {
  children?: ReactNode;
};

export default function MenuItemLink(props: MenuItemLinkProps) {
  return (
    <li className={useIsActive(props.href.toString())}>
      <Link href={props.href}>{props.children}</Link>
    </li>
  );
}
