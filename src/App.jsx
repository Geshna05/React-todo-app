import { useState } from "react";
import Card from "./Components/Card";
import { useEffect } from "react";

function App() {

  

  const [arr,setArr] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [task, setTask] = useState("")

  
  

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(arr));
  }, [arr]);
  

  function addToArray(){

    if (task==""){
      return
    }

    const newArr={
      id : Date.now(),
      task: task,
      completed:false 
    }

    setArr([...arr, newArr])
    setTask("")
  }

  function removeFromArr(id){
    setArr(arr.filter(elem=> elem.id != id))
    
  }

  function changeStatus(id){

    setArr(arr.map((elem, ind)=>{
      if (elem.id===id){
        return {...elem, completed : !elem.completed}
      }

      return elem;
  }))
  }


  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center">

      <div className="bg-white shadow-lg rounded-xl p-6 w-112.5">

        <h1 className="text-3xl font-bold text-center mb-6">
          📝 Todo App
        </h1>

        <div className="flex gap-2">

          <input
            type="text"
            placeholder="Enter a task..."
            className="flex-1 border rounded-lg px-3 py-2 outline-none"
            value={task}
            onChange={(e)=>{setTask(e.target.value)}}
          />

          <button onClick={addToArray}
            className="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600"
          >
            Add
          </button>

        </div>

        <div className="mt-6 space-y-3">
          {arr.map((todo,index)=>{
            return <Card key={todo.id} taskName={todo.task} taskId={todo.id} deleteTodo={removeFromArr} taskStat={todo.completed} changeStat={changeStatus}/>
          })}

        </div>

      </div>

    </div>
  );
}

export default App;