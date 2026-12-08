import { styled } from '@mui/material/styles';
import { brand } from './theme';

export const Screen = styled('div')({
  position: 'relative',
  overflow: 'hidden',
  aspectRatio: '16 / 9',
  borderRadius: 18,
  backgroundColor: brand.navy,
  backgroundImage: `radial-gradient(${brand.dots} 1.6px, transparent 1.8px)`,
  backgroundSize: '14px 14px',
  color: '#fff',
});

export const CenteredScreen = styled(Screen)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const PlayButton = styled('span')(({ theme }) => ({
  width: 80,
  height: 80,
  borderRadius: '50%',
  backgroundColor: theme.palette.secondary.main,
  color: theme.palette.secondary.contrastText,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

export const Caption = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: theme.spacing(2.5),
  bottom: theme.spacing(2),
  '&& > *': { color: '#fff' },
}));
