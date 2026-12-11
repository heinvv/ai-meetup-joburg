import { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import type { RsvpFormInfo } from '../lib/types';
import RsvpForm from './RsvpForm';
import { ActionButton } from './common.styles';

export default function RsvpDialog(props: RsvpFormInfo) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ActionButton variant="contained" color="secondary" onClick={() => setOpen(true)}>RSVP</ActionButton>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs" aria-label="RSVP">
        <DialogContent>
          <RsvpForm {...props} framed={false} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
