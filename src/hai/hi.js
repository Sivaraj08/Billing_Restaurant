import React, { Component } from 'react'
export default class ticketcounter extends Component {
    state = {
        ticketno:0
    }
    handleadd = ()=>{
        this.setState({ticketno:this.state.ticketno+1})
    }
    handlesub = ()=>{
        this.setState({ticketno:this.state.ticketno-1})
    }
  render() {
    return (
      <div> 
        <h1>Ticket counter</h1>w
        <button onClick={this.handleadd}>+</button>
        <h1>{this.state.ticketno}</h1>
        <button onClick = {this.handlesub}>-</button>
      </div>
    )
  }
}