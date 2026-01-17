import React, { useState } from "react";

const CounterA = () => {
    const [list, setList] = useState([]);
    const [li, setLi] = useState("");
    const [editingIndex, setEditingIndex] = useState(null);
    const [editValue, setEditValue] = useState("");

    const startEdit = (index) => {
        setEditingIndex(index);
        setEditValue(list[index]);
    };

    const saveEdit = () => {
        setList(list => list.map((task, i) => 
            i === editingIndex ? editValue.trim() : task
        ));
        setEditingIndex(null);
        setEditValue("");
    };

    const cancelEdit = () => {
        setEditingIndex(null);
        setEditValue("");
    };

    const handchange = (e) => {
        setLi(e.target.value);
    };

    const handleEditChange = (e) => {
        setEditValue(e.target.value);
    };

    const addfun = () => {
        if (li.trim()) {
            setList(l => [...l, li.trim()]);
            setLi("");
        }
    };

    const deletfun = (index) => {
        setList(list => list.filter((_, i) => i !== index));
    };

    return (
        <div>
        <ul>
            {list.map((item, index) => (  <li key={index}>
                    {editingIndex === index ? (
                        <>
                        <input value={editValue} onChange={handleEditChange} autoFocus/>
                        <button onClick={saveEdit}>✅ Save</button>
                        <button onClick={cancelEdit}>❌ Cancel</button>
                        </>
                    ) : (
                        <>
                            <span style={{backgroundColor:"black"}}>{item}</span>
                            <button onClick={() => startEdit(index)}>✏️ Edit</button>
                            <button onClick={() => deletfun(index)}>🗑️ Delete</button>
                        </>
                    )}
                </li>
            ))}
        </ul>
        <div >
            <input 
                type="text" 
                placeholder="Enter a task..." 
                value={li}
                onChange={handchange}
            />
            <button onClick={addfun}>➕ Add</button>
        </div>
    </div>
);
 }

export default CounterA;
