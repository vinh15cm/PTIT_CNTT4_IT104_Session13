import React, { Component } from 'react'
import Child from './Child'

export default class Parent extends Component {
    render() {
    return (
      <div>
            Componets cha
            <Child name="Minh Thu" age="25"></Child>
      </div>
    )
  }
}