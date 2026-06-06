import './App.css'
import { useState,useEffect } from 'react'
import Navbar from './components/Navbar'
import Button from './components/Button'
import {v4 as uuidv4} from 'uuid';

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState(() => {
  const savedTodos = localStorage.getItem("todos");
  return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [showFinished,setShowFinished] = useState(true);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
    console.log(JSON.parse(localStorage.getItem("todos")));
  }, [todos]);

  const handleEdit =(e,id) =>{
    let index = todos.findIndex(item=>{
      return item.id===id;
    })
    let newTodos = [];
    let i=0;
    for(let j=0;j<todos.length;j++){
      if(j==index){
        setTodo(todos[j].todo)
        continue;
      }
      newTodos[i]=todos[j];
      i++;
    }
    setTodos(newTodos);
  }
  const handleDelete = (e,id) =>{
    let index = todos.findIndex(item=>{
      return item.id===id;
    })
    let newTodos = [];
    let i=0;
    for(let j=0;j<todos.length;j++){
      if(j==index){
        continue;
      }
      newTodos[i]=todos[j];
      i++;
    }
    setTodos(newTodos);
  }

  const handleAdd =() =>{
    setTodos([...todos,{id:uuidv4(),todo,isCompleted: false}])
    setTodo("")
  }

  const handleChange = (e) =>{
    setTodo(e.target.value)
  }

  const handleChange2 = (e) =>{
    let id = e.target.name;
    let index = todos.findIndex(item=>{
      return item.id===id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
  }

  const toggleFinished = () =>{
    setShowFinished(!showFinished)
  }

  return (
    <>
    <Navbar/>
    <div className="container sm:w-7/12 w-9/12 mx-auto my-5 rounded-2xl py-2 px-6 bg-rose-100 min-h-[80vh]">
    <h1 className='font-bold text-pink-950 text-center md:text-xl my-5 sm:text-lg text-base'>iTask - Manage your Todos at one place</h1>
      <div className="addTodo my-4">
        <h2 className='text-pink-900 font-bold my-2 md:text-lg sm:text-base text-sm'>Add a Todo</h2>
        <input value={todo} onChange={handleChange} className='bg-fuchsia-200 md:text-sm text-xs md:rounded-lg md:px-2.5 sm:px-2 md:py-1 md:w-80 sm:w-60 w-30 px-1 py-0.5 rounded-sm overflow-hidden' type="text" />
        <button className='mx-2' disabled={todo.length==0} onClick={handleAdd}>
        <Button value="Save"/>
        </button>
      </div>
      <input onChange={toggleFinished} type="checkbox" checked={showFinished} /> <span className='mx-2 md:text-base sm:text-sm text-xs '>Show Finished</span>
      <h2 className="text-pink-900 md:text-lg sm:text-base text-sm font-bold my-2">Your Todos</h2>
      <div className="todos">
        {todos.length===0 && <div className='md:text-base sm:text-sm text-xs'>No Todos to display</div>}
        {todos.map(item=>{
        return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex justify-between items-center md:w-3/4 my-2.5">
          <div className='flex items-center gap-3 md:text-base sm:text-sm text-xs'>
            <input type="checkbox" name={item.id} checked={item.isCompleted} onChange={handleChange2} />
            <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
          </div>
          <div className="buttons flex h-full gap-2.5">
            <button onClick={(e)=>handleEdit(e,item.id)}><Button value="Edit"/></button>
            <button onClick={(e)=>handleDelete(e,item.id)}><Button value="Delete"/></button>
          </div>
        </div>
        })}
      </div>
    </div>
    </>
  )
}

export default App
