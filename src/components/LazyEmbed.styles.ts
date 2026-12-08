import ButtonBase from '@mui/material/ButtonBase';
import { styled } from '@mui/material/styles';

export const Frame = styled('iframe')({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  border: 0,
});

export const Placeholder = styled(ButtonBase)({
  position: 'absolute',
  inset: 0,
  width: '100%',
  color: 'inherit',
});
