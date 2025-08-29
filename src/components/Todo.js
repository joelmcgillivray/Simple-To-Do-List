import React, {useState} from 'react';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import {RiDeleteBin2Line} from 'react-icons/ri';
import {FiEdit3} from 'react-icons/fi';

function Todo({handlerToDos, handlerRemoveToDo, handlerUpdateToDo}) {

    const [edit, handleEdit] = useState({
        id: null,
        value: ''
    })

    // handles the updates (edits)
    const submitUpdateHandler = value => {
        handlerUpdateToDo(edit.id, value)
        handleEdit({
            id: null,
            value: ''
        })
    }

    if (edit.id) {
        return <TodoForm edit={edit} onSubmit={submitUpdateHandler} />
    }
    // prints out all the 'todos' in the array with icons
    return (
      <ul className="list-group">
        {handlerToDos.map((todo, index) => (
          <li
            className={`list-group-item d-flex justify-content-between align-items-center ${todo.isComplete ? 'list-group-item-success' : ''}`}
            key={index}
          >
            <span className="fs-5" key={todo.id}>{todo.text}</span>
            <span className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-danger btn-sm px-3 d-flex align-items-center"
                title="Delete"
                onClick={() => handlerRemoveToDo(todo.id)}
                data-bs-toggle="tooltip"
                data-bs-placement="top"
              >
                <RiDeleteBin2Line className="delete-icon me-1" />
                <span className="d-none d-md-inline">Delete</span>
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm px-3 d-flex align-items-center"
                title="Edit"
                onClick={() => handleEdit({id: todo.id, value: todo.text})}
                data-bs-toggle="tooltip"
                data-bs-placement="top"
              >
                <FiEdit3 className="edit-icon me-1" />
                <span className="d-none d-md-inline">Edit</span>
              </button>
            </span>
          </li>
        ))}
      </ul>
    );
}

export default Todo