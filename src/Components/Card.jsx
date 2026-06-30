import { useState } from "react";


function Card({taskName, taskId, deleteTodo, taskStat, changeStat}){
    
    return(
        <div className="flex justify-between items-center border rounded-lg p-3">

            <div className="flex items-center gap-3">

              <input type="checkbox" checked={taskStat} onChange={()=>{changeStat(taskId)}}/>

              <span>{taskName}</span>

            </div>

            <button onClick={()=>deleteTodo(taskId)} className="text-red-500 text-xl">
              🗑
            </button>

        </div>
    )
}

export default Card;