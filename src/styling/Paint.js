import { colors } from "@mui/material";
import { green } from "@mui/material/colors";
import React from "react";
export const Paint=() =>{
    return(
        <>
        <style>
            {`
            .demo{
                color:red;
                background-color:orange;
                text-align:center;
            }
            `}
        </style>
        <h1 style={{color:"green",backgroundColor:"aqua",textAlign:"center"}}>Welcome to SKCET</h1>
        <h2 className="demo">This is a good college</h2>
        </>
    )
}
export default Paint