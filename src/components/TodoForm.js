import React, {useState, useEffect, useRef} from 'react';

function TodoForm(props) {
    // sets to the current value, otherwise empty if not editing
    const [input, setInput] = useState(props.edit ? props.edit.value : ''); 
    const inputRef = useRef(null)
    
    // changes the focus
    useEffect(() => {
        inputRef.current.focus()
    })

    // handles changes
    const handleToDoChange = e => {
        setInput(e.target.value);  
    };

    // handles adds
    const handleAddTodoButton = e => {
        e.preventDefault();

        props.onSubmit({
            id: Math.floor(Math.random() * 100000),
            text: input
        });
        setInput('');
    };

    // if its a new item then add it
    // otherwise if its 'edit' then youre changing the current one
  return (
    <form className='todo-form' onSubmit={handleAddTodoButton}>
        {props.edit ? (<><input type='text'
              placeholder='Edit'
              value={input}
              name='text'
              className='todo-input edit'
              onChange={handleToDoChange}
              ref={inputRef} // sets the focus
          /><button className='todo-button edit'>Edit</button></>) : 
        
        ( <><input type='text'
                  placeholder='Add an item'
                  value={input}
                  name='text'
                  className='todo-input'
                  onChange={handleToDoChange}
                  ref={inputRef} // sets the focus
              /><button className='todo-button'>Add Item</button></>)
        }
    </form>
  )}

export default TodoForm