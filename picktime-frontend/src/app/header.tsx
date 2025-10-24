import styles from './header.module.scss';
import MenuItemLink from '@/ui/header/menu-item-link';
import { House, CalendarPlus, BadgeInfo } from 'lucide-react';
import ThemeSelector from '@/ui/header/theme-selector';
import TitleHeader from '@/ui/header/title-header';
import NotificationHeader from '@/ui/header/notification-header';

export default function Header() {
  return (
    <>
      <div className="is-flex is-flex-direction-row is-justify-content-space-between">
        <TitleHeader />
        <div className={`tabs is-medium is-centered ${styles.navigation}`}>
          <ul>
            <MenuItemLink href="/">
              <House className="mr-2" /> Home
            </MenuItemLink>
            <MenuItemLink href="/make">
              <CalendarPlus className="mr-2" /> Create
            </MenuItemLink>
            <MenuItemLink href="/about">
              <BadgeInfo className="mr-2" /> About
            </MenuItemLink>
          </ul>
        </div>
        <div className="is-flex-grow-1">
          <ThemeSelector />
        </div>
      </div>
      <NotificationHeader />
    </>
  );
}
