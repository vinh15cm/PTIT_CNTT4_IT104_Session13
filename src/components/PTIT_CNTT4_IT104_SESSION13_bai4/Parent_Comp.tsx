import React, { Component } from 'react';
import Children_Comp from '../PTIT_CNTT4_IT104_SESSION13_bai4/Children_Comp';

type StateType = {
  name: string;
};

export default class Parent_Comp extends Component<object, StateType> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: 'Nguyen Quang Vinh'
    };
  }

  render() {
    return (
      <div>
        <h1>Component Cha</h1>
        Họ và tên từ bên cha: <strong>{this.state.name}</strong>
        <Children_Comp name={this.state.name} />
      </div>
    );
  }
}