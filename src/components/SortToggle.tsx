import { useState } from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { Root } from './SortToggle.styles';

export interface SortOption<T extends string> {
  value: T;
  label: string;
}

interface SortToggleProps<T extends string> {
  options: SortOption<T>[];
  defaultValue: T;
  onChange?: (value: T) => void;
}

export default function SortToggle<T extends string>({ options, defaultValue, onChange }: SortToggleProps<T>) {
  const [value, setValue] = useState(defaultValue);

  const select = (next: T | null) => {
    if (!next) return;
    setValue(next);
    onChange?.(next);
  };

  return (
    <Root>
      <Typography variant="label" id="sort-label">Sort by</Typography>
      <ToggleButtonGroup
        exclusive
        size="small"
        color="primary"
        value={value}
        onChange={(_, next: T | null) => select(next)}
        aria-labelledby="sort-label"
      >
        {options.map((option) => (
          <ToggleButton key={option.value} value={option.value}>{option.label}</ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Root>
  );
}
