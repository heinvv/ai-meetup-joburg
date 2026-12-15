import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ButtonRow } from './common.styles';

interface ChoiceChipsProps<T extends string> {
  id: string;
  label: string;
  options: readonly { id: T; label: string }[];
  value?: T;
  onChange: (value: T) => void;
}

export default function ChoiceChips<T extends string>({ id, label, options, value, onChange }: ChoiceChipsProps<T>) {
  return (
    <Stack spacing={1}>
      <Typography variant="label" component="p" id={id}>{label}</Typography>
      <ButtonRow role="group" aria-labelledby={id}>
        {options.map((option) => (
          <Chip
            key={option.id}
            label={option.label}
            clickable
            color={value === option.id ? 'primary' : 'default'}
            variant={value === option.id ? 'filled' : 'outlined'}
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
          />
        ))}
      </ButtonRow>
    </Stack>
  );
}
