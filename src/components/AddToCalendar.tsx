import Button from '@mui/material/Button';
import { ButtonRow } from './common.styles';

interface AddToCalendarProps {
  googleCalendarUrl: string;
  icsUrl: string;
}

export default function AddToCalendar({ googleCalendarUrl, icsUrl }: AddToCalendarProps) {
  return (
    <ButtonRow>
      <Button variant="outlined" size="small" href={googleCalendarUrl} target="_blank" rel="noopener">
        Google Calendar
      </Button>
      <Button variant="outlined" size="small" href={icsUrl} download>
        Apple or Outlook
      </Button>
    </ButtonRow>
  );
}
