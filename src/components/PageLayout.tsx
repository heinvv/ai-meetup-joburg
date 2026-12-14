import type { ReactNode } from 'react';
import Container from '@mui/material/Container';
import { contactUrl } from '../lib/contactOptions';
import { NAV, SITE } from '../site';
import {
  DesktopNav,
  Footer,
  FooterLinks,
  Header,
  Logo,
  LogoImage,
  MenuButton,
  MobileMenu,
  MobileNavList,
  NavLink,
  NavList,
} from './PageLayout.styles';
import { linkTarget } from '../lib/media';

interface PageLayoutProps {
  activeNav?: string;
  children: ReactNode;
}

export default function PageLayout({ activeNav, children }: PageLayoutProps) {
  const navItems = NAV.map((item) => (
    <li key={item.href}>
      <NavLink href={item.href} aria-current={item.href === activeNav ? 'page' : undefined}>
        {item.label}
      </NavLink>
    </li>
  ));

  return (
    <>
      <Container>
        <Header>
          <Logo href="/">
            <LogoImage src="/brand/logo-horizontal.svg" alt={SITE.name} width={311} height={136} />
          </Logo>
          <DesktopNav aria-label="Main">
            <NavList>{navItems}</NavList>
          </DesktopNav>
          <MobileMenu>
            <MenuButton aria-label="Menu">
              <span />
              <span />
              <span />
            </MenuButton>
            <nav aria-label="Main">
              <MobileNavList>{navItems}</MobileNavList>
            </nav>
          </MobileMenu>
        </Header>
      </Container>

      <main>
        <Container>{children}</Container>
      </main>

      <Container>
        <Footer>
          <span>Johannesburg · Monthly meetup for people building with AI</span>
          <FooterLinks>
            <a href={contactUrl()}>Contact</a>
            <a href={contactUrl('sponsor')}>Sponsor us</a>
            <a href="/media-kit/">Media kit</a>
            <a href={SITE.meetupGroup} {...linkTarget(SITE.meetupGroup)}>Also on Meetup</a>
            <a href={SITE.linkedin} {...linkTarget(SITE.linkedin)}>LinkedIn</a>
            <a href={SITE.github} {...linkTarget(SITE.github)}>GitHub</a>
          </FooterLinks>
        </Footer>
      </Container>
    </>
  );
}
