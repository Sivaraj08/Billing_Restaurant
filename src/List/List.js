import React from "react";
const List1 = () => {
    const arr=["Sattai","Mathan","Nathan"]
    return(
        <div>
            <h1>List Item</h1>
            <ol>
                {arr.map((value,index)=>(
                    <li key={index}>{value}</li>
                ))}
            </ol>
        </div>
    )
}
export default List1    