import React from "react";
import { InCrease,DeCrease } from "./Action";
const Main=({count,InCrease,DeCrease}) => {
    return (
        <div>
            <center>
                <h1>Count: {count}</h1>
                <button onClick={InCrease}>+</button>
                <button onClick={DeCrease}>-</button>
            </center>
        </div>
    )
};
const mapStateToProps=state=>{
    return{
        count:state.count
    }
}
const mapDispatchToProps={
    InCrease,
    DeCrease
}
export default connect(mapStateToProps,mapDispatchToProps)(Main);
