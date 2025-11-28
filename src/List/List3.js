import React from "react";
const List3 =(props) => {
    return(
        <div>
            {props.value.map((value,index)=>(
                <li key={index}>{value}</li>
            ))}
        </div>
    )
}
export default List3