import React from 'react';
import { Button, Stack } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import IconButton from '@mui/material/IconButton';
import AlarmIcon from '@mui/icons-material/Alarm';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import Fingerprint from '@mui/icons-material/Fingerprint';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { styled } from '@mui/material/styles';
import ButtonGroup from '@mui/material/ButtonGroup';
import LoadingButton from '@mui/lab/LoadingButton';
import SaveIcon from '@mui/icons-material/Save';

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
  });

export default function BasicButton(){
    return(
        <div>
        <Stack spacing={3} direction="row">
            <Button variant="text" disabled>text</Button>
            <Button variant="contained"color="success" size="small">contained</Button>
            <Button variant="outlined" color="error" size="medium">outlined</Button>
            <Button variant="outlined" startIcon={<DeleteIcon />}>Delete</Button>
            <Button variant="contained" endIcon={<SendIcon/>}>Send</Button>
            <IconButton aria-label="delete">
            <DeleteIcon />
            </IconButton>
            <IconButton aria-label="delete" disabled color="primary">
            <DeleteIcon />
            </IconButton>
            <IconButton color="secondary" aria-label="add an alarm">
            <AlarmIcon />
            </IconButton>
            <IconButton color="primary" aria-label="add to shopping cart">
            <AddShoppingCartIcon />
            </IconButton>
        </Stack>
        <Stack>
        <IconButton aria-label="fingerprint" color="secondary"><Fingerprint /></IconButton>
        <IconButton aria-label="fingerprint" color="success"><Fingerprint /></IconButton>
        <Button component="label" role={undefined} variant="contained" tabIndex={-1} startIcon={<CloudUploadIcon />}>Upload file
        <VisuallyHiddenInput type="file" />
            </Button>
            <ButtonGroup variant="outlined" aria-label="Loading button group">
  <Button>Submit</Button>
  <LoadingButton>Fetch data</LoadingButton>
  <LoadingButton loading loadingPosition="start" startIcon={<SaveIcon />}>
    Save
  </LoadingButton>
</ButtonGroup>
        </Stack>
        </div>
 );
}