import React, { useState }  from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import InputAdornment from '@mui/material/InputAdornment';
import './App.css';
import AccountCircle from '@mui/icons-material/AccountCircle';
import './button.js';
import { Button } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import logo from  './rain.jpg';
import Hi from './hi.js';
// import { label } from '@mui/icons-material'; 

export default function Combobox(){
  const [phoneNumber, setPhoneNumber] = useState('');
const handleInputChange = (event)=> {
  const inputValue = event.target.value;
  if (/^\d{0,10}$/.test(inputValue)) {
    setPhoneNumber(inputValue);
  }
};
  return(
    <Box
    component="form"
    sx={{
      '& .MuiTextField-root': { m: 1, width: '25ch' },
    }}
    noValidate  
    autoComplete="off"
  >
  <h1 style={{textAlign:"center"}}>Form filling</h1>
  <img src={logo} alt='Rain_image' width={250}></img>
    <div>
       <TextField
          required
          id="filled-required"
          label="First Name"  
          variant="filled"
        />
        <TextField
          required
          id="filled-required"
          label="Last Name"
          variant="filled"
        />
    </div>
    <div  style={{ display: 'flex'}}>
    <TextField
          label="Reg.No"
          variant="outlined"
        />
     <Autocomplete
      disablePortal
      options={qualification}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Qualification" />}
    />
    </div>
    <div style={{ display: 'flex'}}>
     <Autocomplete
      disablePortal
      options={Specialization}
      sx={{ width: 230}}
      renderInput={(params) => <TextField {...params} label="Specialization" />}
    />   
    <Autocomplete
      disablePortal
      options={Sub_Specialization}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Sub Specialization" />}
    />  
    </div>
    <TextField
        id="input-with-icon-textfield"
        label="E-Mail"
        type='emial'
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <AccountCircle />
            </InputAdornment>
          ),
        }}
        variant="standard"
      />
      <div>
      <TextField
          required
          id="phoneNumber"
          label="Mobile.No"
          variant="filled"
          value={phoneNumber}
        onChange={handleInputChange}
        />
    </div>
    <Button variant="contained" endIcon={<SendIcon/>}>Send</Button>
    <Hi/>
    
</Box>
  ) 
}
const qualification=[
  {label: 'MBBS',id:1},
  {label: 'MS',id:2},
  {label: 'MD',id:3},
  {label: 'BAMS',id:4},
  {label: 'BHMS',id:5},
  {label: 'BPT',id:6},
];
const Specialization=[
  {label:'General medicine',id:1}
];
const Sub_Specialization=[
  {label:'A',id:1}
];