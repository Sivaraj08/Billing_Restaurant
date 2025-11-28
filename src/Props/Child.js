import React from 'react'
const  Child = (props)  => {
    return (
        <div style={{color:"red"}}>
            <ul>
            <li>Data retrived from parent:{props.data1}</li>
            <li>Data retrived from parent:{props.data2}</li>
            </ul>
        </div>
    )
}
export default Child;