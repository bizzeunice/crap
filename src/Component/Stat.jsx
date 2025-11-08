import React, { Component } from "react";

class Statcard extends Component{
    render(){
        const {value, label, icon} = this.props
        return(
            <>
            <div className="statcard">
                <div className="stat-value">{value}</div>
                {label && <div className="stat-label">{label}</div>}
                {icon && <div className="stat-icon">{icon}</div>}
            </div>
            </>
        )
    }
}

export default Statcard