import type { ComponentType } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';

/** Brand colours, kept in sync with the CSS variables in src/styles/global.css. */
export const brand = {
  navy: '#0d002b',
  gold: '#f2b33d',
  violet: '#5b5be6',
  textSoft: '#4a4566',
  textMuted: '#6b6685',
  line: '#e0ddeb',
  tint: '#f7f6fb',
  dots: '#3a2e80',
} as const;

export const theme = createTheme({
  palette: {
    primary: { main: brand.navy, contrastText: '#fff' },
    secondary: { main: brand.gold, contrastText: brand.navy },
    text: { primary: brand.navy, secondary: brand.textMuted },
    divider: brand.line,
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: "'Inter Variable', system-ui, sans-serif",
    h1: { fontFamily: "'Montserrat', system-ui, sans-serif", fontWeight: 800 },
    h2: { fontFamily: "'Montserrat', system-ui, sans-serif", fontWeight: 800 },
    h3: { fontFamily: "'Montserrat', system-ui, sans-serif", fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, padding: '12px 24px' } },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
    },
  },
});

/** Wraps a component in the site theme. Each Astro island renders on its own, so each needs its own provider. */
export function withTheme<P extends object>(Component: ComponentType<P>) {
  function Themed(props: P) {
    return (
      <ThemeProvider theme={theme}>
        <Component {...props} />
      </ThemeProvider>
    );
  }
  Themed.displayName = `withTheme(${Component.displayName ?? Component.name})`;
  return Themed;
}

