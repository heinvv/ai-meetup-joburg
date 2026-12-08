import type { ComponentType } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider } from '@mui/material/styles';

export const brand = {
  navy: '#0d002b',
  gold: '#f2b33d',
  violet: '#5b5be6',
  lavender: '#c9c2ff',
  textBody: '#2a2542',
  textSoft: '#4a4566',
  textMuted: '#6b6685',
  line: '#e8e6f0',
  lineStrong: '#e0ddeb',
  tint: '#f7f6fb',
  dots: '#3a2e80',
} as const;

const displayFont = "'Montserrat', system-ui, sans-serif";

export const theme = createTheme({
  palette: {
    primary: { main: brand.navy, contrastText: '#fff' },
    secondary: { main: brand.gold, contrastText: brand.navy },
    text: { primary: brand.navy, secondary: brand.textMuted },
    divider: brand.lineStrong,
    background: { default: '#fff' },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: "'Inter Variable', system-ui, sans-serif",
    h1: { fontFamily: displayFont, fontWeight: 800 },
    h2: { fontFamily: displayFont, fontWeight: 800 },
    h3: { fontFamily: displayFont, fontWeight: 700 },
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
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, padding: '12px 24px', fontSize: 15 } },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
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
