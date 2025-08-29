import React, {useState} from 'react';
import TodoForm from './TodoForm';
import Todo from './Todo';
import {MdOutlineDeleteSweep} from 'react-icons/md'


function TodoList() {

    let defaultValue = []
    const [handlerToDos, setTodos] = useState([
      {id: 1,
      text: "walk the dog"},
      {id: 2,
      text: "do laundry"},
      {id: 3,
      text: "play zelda"}
    ]);

    // this disables the use of extra white space, or if just whitespace was entered // thanks to youtuber
    const addTodo = todo => {
        if(!todo.text || /^\s*$/.test(todo.text)){
            return;
        }
        const newTodos =[todo, ...handlerToDos];
        setTodos(newTodos);
    };

    // this disables the white space in the edit, or if just whitespace was entered
    // update the to do
    const handlerUpdateToDo = (todoId, newValue) => {
      if(!newValue.text || /^\s*$/.test(newValue.text)){
        return;
    }
      // update the state of the todos
      setTodos(prev => prev.map(item => (item.id === todoId ? newValue : item)))
    }

    // remove all
    const handlerRemoveAll = () => { 
      const erase = [];
      setTodos(erase)
    }

    // remove one
    const handlerRemoveToDo = id => {
      const removeArr = [...handlerToDos].filter(todo => todo.id !== id)
      setTodos(removeArr)
    }

    // shows the inputs, and the array of todos with their handlers
    // below is the delete all button that will set the state back to []
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
              <h1 className="mb-0">To-do List</h1>
              <span className="badge bg-light text-primary fs-6">{handlerToDos.length} tasks</span>
            </div>
            <div className="card-body">
              <TodoForm onSubmit={addTodo} />
              <Todo 
                handlerToDos={handlerToDos}
                handlerRemoveToDo={handlerRemoveToDo}
                handlerUpdateToDo={handlerUpdateToDo}
              />
              <div className="d-flex justify-content-end mt-4">
                <button className="btn btn-danger d-flex align-items-center gap-2" onClick={handlerRemoveAll} disabled={handlerToDos.length === 0}>
                  <MdOutlineDeleteSweep className="delete-all-icon" />
                  <span>Delete All</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TodoList