import React, { Component } from 'react'
import Exercises01 from './components/PTIT_CNTT4_IT104_SESSION13_bai1/Exercise1'
import Exercises02 from './components/PTIT_CNTT4_IT104_SESSION13_bai2/Exercise2'
import Exercise03 from './components/PTIT_CNTT4_IT104_SESSION13_bai3/Exercise3'
import Parent_Comp from './components/PTIT_CNTT4_IT104_SESSION13_bai4/Parent_Comp'
import ParentComponent from './components/PTIT_CNTT4_IT104_SESSION13_bai5/ParentComponent'
import ListPost from './components/PTIT_CNTT4_IT104_SESSION13_bai6/ListPost'
import AppLangue from './components/PTIT_CNTT4_IT104_SESSION13_bai7/AppLanguage'
import Todolist from './components/PTIT_CNTT4_IT104_SESSION13_bai8/TodoList'
import { UpdateState } from './components/PTIT_CNTT4_IT104_SESSION13_bai9/UpdateState'


export default class App extends Component {
  render() {
    return (
      <div>
        <Exercises01></Exercises01>
        <Exercises02></Exercises02>
        <Exercise03></Exercise03>
        <Parent_Comp></Parent_Comp>
        <ParentComponent></ParentComponent>
        <ListPost></ListPost>
        <AppLangue></AppLangue>
        <Todolist></Todolist>
        <UpdateState></UpdateState>
      </div>
    )
  }
}
