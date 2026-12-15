import type { ComponentType, CSSProperties } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    display: CSSProperties;
    lead: CSSProperties;
    meta: CSSProperties;
    label: CSSProperties;
    eyebrow: CSSProperties;
  }
  interface TypographyVariantsOptions {
    display?: CSSProperties;
    lead?: CSSProperties;
    meta?: CSSProperties;
    label?: CSSProperties;
    eyebrow?: CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    display: true;
    lead: true;
    meta: true;
    label: true;
    eyebrow: true;
  }
}

export const brand = {
  navy: '#0d002b',
  gold: '#e0a12e',
  logoGold: '#f2b33d',
  violet: '#5b5be6',
  lavender: '#c9c2ff',
  dotsBright: '#6d5df5',
  dots: '#3a2e80',
  textBody: '#2a2542',
  textSoft: '#4a4566',
  textMuted: '#6b6685',
  line: '#e8e6f0',
  lineStrong: '#e0ddeb',
  tint: '#f7f6fb',
} as const;

const displayFont = "'Montserrat', system-ui, sans-serif";
const bodyFont = "'Inter Variable', system-ui, sans-serif";

export const theme = createTheme({
  palette: {
    primary: { main: brand.navy, contrastText: '#fff' },
    secondary: { main: brand.gold, dark: brand.gold, contrastText: brand.navy },
    text: { primary: brand.navy, secondary: brand.textMuted },
    divider: brand.lineStrong,
    background: { default: '#fff' },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: bodyFont,
    display: { fontFamily: displayFont, color: brand.navy, fontWeight: 800, fontSize: 'clamp(36px, 6vw, 60px)', lineHeight: 1.04, letterSpacing: '-0.02em' },
    h1: { fontFamily: displayFont, color: brand.navy, fontWeight: 800, fontSize: 'clamp(32px, 5vw, 48px)', lineHeight: 1.1, letterSpacing: '-0.02em' },
    h2: { fontFamily: displayFont, color: brand.navy, fontWeight: 800, fontSize: 28, lineHeight: 1.15 },
    h3: { fontFamily: displayFont, color: brand.navy, fontWeight: 700, fontSize: 22, lineHeight: 1.25 },
    h4: { fontFamily: displayFont, color: brand.navy, fontWeight: 700, fontSize: 18, lineHeight: 1.3 },
    h5: { fontFamily: displayFont, color: brand.navy, fontWeight: 700, fontSize: 15, lineHeight: 1.4 },
    lead: { fontFamily: bodyFont, fontSize: 18, lineHeight: 1.6, color: brand.textSoft, maxWidth: 640 },
    body1: { fontSize: 17, lineHeight: 1.7, color: brand.textBody },
    body2: { fontSize: 15, lineHeight: 1.6, color: brand.textSoft },
    meta: { fontFamily: bodyFont, fontSize: 14, lineHeight: 1.5, color: brand.textMuted },
    label: { fontFamily: bodyFont, fontSize: 14, fontWeight: 600, lineHeight: 1.5, color: brand.textMuted },
    eyebrow: { fontFamily: bodyFont, fontSize: 14, fontWeight: 600, lineHeight: 1.5, color: brand.textMuted },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        a: { color: brand.navy },
        'a:hover': { color: brand.violet },
        ':focus-visible': { outline: `3px solid ${brand.violet}`, outlineOffset: 2 },
        img: { maxWidth: '100%', height: 'auto', display: 'block' },
      },
    },
    MuiTypography: {
      defaultProps: {
        variantMapping: { display: 'h1', lead: 'p', meta: 'span', label: 'span', eyebrow: 'span' },
      },
      variants: [
        {
          props: { variant: 'eyebrow' },
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            '&::before': { content: '""', display: 'block', width: 56, height: 6, backgroundColor: brand.gold },
          },
        },
      ],
    },
    MuiContainer: {
      defaultProps: { maxWidth: 'lg' },
      styleOverrides: { maxWidthLg: { '@media (min-width: 1200px)': { maxWidth: 1080 } } },
    },
    MuiLink: {
      defaultProps: { color: 'inherit' },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, padding: '12px 24px', fontSize: 15 } },
      variants: [
        {
          props: { variant: 'contained', color: 'secondary' },
          style: { '&:hover': { backgroundColor: brand.navy, color: brand.gold } },
        },
      ],
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
    },
    MuiCardContent: {
      styleOverrides: { root: { padding: 28, '&:last-child': { paddingBottom: 28 } } },
    },
    MuiRating: {
      styleOverrides: { iconFilled: { color: brand.gold }, iconHover: { color: brand.gold }, iconEmpty: { color: brand.textMuted } },
    },
    MuiDivider: {
      styleOverrides: { root: { borderColor: brand.line } },
    },
  },
});

export function withTheme<P extends object>(Component: ComponentType<P>) {
  function Themed(props: P) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...props} />
      </ThemeProvider>
    );
  }
  Themed.displayName = `withTheme(${Component.displayName ?? Component.name})`;
  return Themed;
}
