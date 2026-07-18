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
    <div className="container sm:w-7/12 w-10/12 mx-auto my-7 rounded-2xl py-5 sm:px-6 px-3.5 bg-emerald-50 min-h-[80vh]">
    <h1 className='font-bold text-pink-950 text-center md:text-2xl my-2 sm:text-xl text-lg'>iTask - Manage your Todos at one place</h1>
      <div className="addTodo my-10">
        <h2 className='text-cyan-950 font-bold my-2 md:text-lg'>Add a Todo</h2>
        <input value={todo} onChange={handleChange} className='bg-emerald-100 text-sm md:rounded-lg md:px-2.5 sm:px-2 md:py-1 md:w-80 w-50 px-1 py-0.5 rounded-sm overflow-hidden' type="text" />
        <button className='mx-2' disabled={todo.length==0} onClick={handleAdd}>
        <Button value="Save"/>
        </button>
      </div>
      <div className='flex items-center gap-3'>
      <input onChange={toggleFinished} type="checkbox" checked={showFinished} /> <span className='md:text-base text-sm '>Show Finished</span></div>
      <h2 className="text-cyan-950 md:text-lg font-bold my-4">Your Todos</h2>
      <div className="todos">
        {todos.length===0 && <div className='md:text-base text-sm'>No Todos to display</div>}
        {todos.map(item=>{
        return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex justify-between items-center md:w-3/4 my-2.5">
          <div className='flex items-center gap-3 md:text-base text-sm'>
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
