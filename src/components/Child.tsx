import React, { Component } from 'react'
type Props = {
    name: string
    age:string
}
export default class Child extends Component<Props> {
    render() {
        console.log("giá trị nhận về componets cha", this.props);
        //dùng destructoring để lấy giá trị
        const { name, age } = this.props;
    return (
      <div>
        Componets con
            <p>giá trị fullName từ compont  cha: {this.props.name}</p>
            <p>Tên:{name}</p>
            <p>Tuổi: {age}</p>
      </div>
    )
  }
}