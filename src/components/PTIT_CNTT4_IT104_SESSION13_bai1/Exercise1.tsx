import React, { Component } from 'react';
type StateType = {
  name: string;
};

export default class Exercises01 extends Component<object, StateType> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: 'Nguyen Quang Vinh'
    };
  }

  render() {
    return (
      <div style={{ padding: '20px', fontSize: '20px' }}>
        Họ và tên: <strong>{this.state.name}</strong>
      </div>
    );
  }
}