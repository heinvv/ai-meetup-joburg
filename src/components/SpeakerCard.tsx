import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import CardActionArea from '@mui/material/CardActionArea';
import Typography from '@mui/material/Typography';
import { brand, withTheme } from './theme';

export interface SpeakerCardProps {
  href: string;
  name: string;
  /** Role and company, e.g. "Principal Consultant, CyberPro Consulting" */
  role?: string;
}

function SpeakerCard({ href, name, role }: SpeakerCardProps) {
  const initial = name.replace(/^Dr\.? /, '').charAt(0);

  return (
    <CardActionArea
      href={href}
      sx={{ display: 'flex', justifyContent: 'flex-start', gap: 1.75, p: 2, bgcolor: brand.tint, borderRadius: '14px' }}
    >
      <Avatar aria-hidden sx={{ width: 52, height: 52, bgcolor: 'primary.main', fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}>
        {initial}
      </Avatar>
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: 15 }}>{name}</Typography>
        {role && <Typography variant="body2" color="text.secondary">{role}</Typography>}
      </Box>
    </CardActionArea>
  );
}

export default withTheme(SpeakerCard);
