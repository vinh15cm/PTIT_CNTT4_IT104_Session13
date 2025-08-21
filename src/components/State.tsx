import React, { Component } from 'react'
type InintalState = {
    name: string,
    student: string[],
    isLogin:boolean
}
export default class State extends Component<object,InintalState> {
    constructor(props:object) {
        super(props)
        this.state = {
            name: "Minh Thu",
            student: ["Hoa", "Ngọc", "Lan"],
            isLogin:true
        }
    }
    hanleChangeName = () => {
        this.setState({ name: "Minh Hằng" });
    }
  render() {
    return (
      <div><hr />
            học về state trong reactjs
            <p>Tên sinh viên:{this.state.name}</p>
            <button onClick={this.hanleChangeName}>changName</button>
            <ul>
                {this.state.student.map((item,index) => 
                    <li key={index}>{item}</li>
                )}
            </ul>
      </div>
    )
  }
}