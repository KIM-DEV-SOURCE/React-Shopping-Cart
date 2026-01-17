import React,{useState,useEffect} from "react"

const CounterA=()=>{


    const [task,setTask]=useState(()=>{
     const saved=localStorage.getItem("tasks")
    return saved ? JSON.parse(saved):[]});

    const [list,setList]=useState(""); 
    const [editedTaskId, setEditedTaskId] = useState(null); 
    const [editID,setEditID]=useState(null);
    const [editValue,setEditValue]=useState("");
useEffect(()=>{
  localStorage.setItem("tasks",JSON.stringify(task))
},[task])
useEffect(()=>{
  const handleEsc=(e)=>{
    if(e.key==="Escape"){
      cancelEdit();
      setList("");

    }
  }
  window.addEventListener("keydown",handleEsc)
  return ()=>window.removeEventListener("keydown",handleEsc)
},[editID])

 
const addfun=(e)=>{
  if(e) e.preventDefault()
setTask(l=>[...l,list])
setList("");
}


const handelChange=(e)=>{
setList(e.target.value)
}
const deletfun=(index)=>{
setTask(task=> task.filter((_,i)=> !(i===index)))

}
const starEdit =(index)=>{
  setEditID(index);
 setEditedTaskId(index);
setEditValue(task[index]);  // حط التاسك بالـ input

}
const saveEdit=()=>{
  if (!editValue.trim()) return;
setTask(t=>t.map((item,index)=> 
  index===editID ? editValue :item));

setEditID(null)
setEditValue("")
  setEditValue("");
  setList("");
}
const cancelEdit=()=>{
  setEditID(null);
  setEditValue("")
}
const handelEdit=(e)=>{
  setEditValue(e.target.value)
}
const moveUp=(index)=>{
  if(index>0){
  const move=[...task];
  [move[index],move[index-1]]=[move[index-1],move[index]]
  setTask(move);
}
}
const moveDown=(index)=>{
  if(index<task.length-1){
    const  move=[...task];
    [move[index],move[index+1]]=[move[index+1],move[index]]
    setTask(move)
  }
}

    return(<div>

<h1> TO- DO LIST </h1>
<form  onSubmit={addfun}>

<input value={list} onChange={handelChange}/> 
<button type="submit" >{editID !==null ? 'save' : 'add'}</button>

</form>

<>
<ul>
{task.map((item,index)=>(
<li key={index}
style={{backgroundColor:editedTaskId ===index ?'red' :'black', color:"white"}} > {item}
{editID===index ? (<>

<form onSubmit={saveEdit}>
  <input  onChange={handelEdit} autoFocus/>
<button type="submit">SAVE</button>
<button  type="button"onClick={cancelEdit}>cancel</button>
</form>

</>):(<>
<button onClick={()=>deletfun(index)}>delet</button>
<button onClick={()=>moveUp(index)}>Up</button>
<button onClick={()=>moveDown(index)}>DOWN </button>
<button onClick={()=>starEdit(index)}>edit</button>

</>)
}
</li>))}

</ul>
</>
    </div>
   
    )
}
export default CounterA