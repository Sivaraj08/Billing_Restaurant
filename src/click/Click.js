import { render } from "@testing-library/react";
import React, { Component } from "react";
export default class goal extends Component{
    state={
        goal:0,
        team2:0
    }
    addgoal= () => {
        this.setState({goal:this.state.goal+1})
    }
    teamaddgoal=()=>{
        this.setState({team2:this.state.team2+1})
    }
    render(){
        return(
            <div style={{display:"flex"}}>
                <div>
                <h1>Team A: {this.state.goal}</h1>
                <button onClick={this.addgoal}>+</button>
                </div>
                <div>
                <h1>Team B: {this.state.team2}</h1>
                <button onClick={this.teamaddgoal}>+</button>
                </div>
            </div>
            
        )
    }
}
// export default class ticketcounter extends Component {
//     state = {
//         ticketno:0
//     }
//     handleadd = ()=>{
//         this.setState({ticketno:this.state.ticketno+1})
//     }
//     handlesub = ()=>{
//         this.setState({ticketno:this.state.ticketno-1})
//     }
//   render() {
//     return (
//       <div>
//         <h1>Ticket counter</h1>
//         <button onClick={this.handleadd}>+</button>
//         <h1>{this.state.ticketno}</h1>
//         <button onClick  {this.handlesub}>-</button>
//       </div>
//     )
//   }
// }