import type { ReactNode } from 'react';
import Container from '@mui/material/Container';
import { NAV, SITE } from '../site';
import { Footer, FooterLinks, Header, Logo, LogoImage, NavLink, NavList } from './PageLayout.styles';

interface PageLayoutProps {
  activeNav?: string;
  children: ReactNode;
}

export default function PageLayout({ activeNav, children }: PageLayoutProps) {
  return (
    <>
      <Container>
        <Header>
          <Logo href="/">
            <LogoImage src="/brand/logo-horizontal.svg" alt={SITE.name} width={255} height={80} />
          </Logo>
          <nav aria-label="Main">
            <NavList>
              {NAV.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} aria-current={item.href === activeNav ? 'page' : undefined}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </NavList>
          </nav>
        </Header>
      </Container>

      <main>
        <Container>{children}</Container>
      </main>

      <Container>
        <Footer>
          <span>Johannesburg · {SITE.members} members · ★ {SITE.rating} on Meetup</span>
          <FooterLinks>
            <span>aimeetup.joburg</span>
            <a href={SITE.meetupGroup}>Meetup</a>
            {SITE.linkedin && <a href={SITE.linkedin}>LinkedIn</a>}
            <a href={SITE.github}>GitHub</a>
          </FooterLinks>
        </Footer>
      </Container>
    </>
  );
}
