import { styled } from '@mui/material/styles';

export const BannerImage = styled('img')(({ theme }) => ({
  display: 'block',
  width: '100%',
  height: 'auto',
  aspectRatio: '426 / 226',
  objectFit: 'cover',
  borderRadius: theme.shape.borderRadius,
}));
