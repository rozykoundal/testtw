import React from 'react'

function Home() {
  return (
    <>
    <h2>Welcome to home page</h2>
    </>
  )
}

*--------------------------------------------------------------*
import React, { useState } from "react";
 
export default function App() {
  const [items, setItems] = useState([]); // List of items
  const [text, setText] = useState("");   // Input value
  const [editIndex, setEditIndex] = useState(null); // Which item we are editing
 
  // Add or Update
  const saveItem = () => {
    if (text.trim() === "") return;
 
    if (editIndex !== null) {
      // Update existing item
      const updated = [...items];
      updated[editIndex] = text;
      setItems(updated);
      setEditIndex(null); // Exit edit mode
    } else {
      // Add new item
      setItems([...items, text]);
    }
 
    setText(""); // Clear input
  };
 
  // Delete
  const deleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };
 
  // Edit
  const editItem = (index) => {
    setText(items[index]);   // Fill input with item text
    setEditIndex(index);     // Remember which one is being edited
  };
 
  return (
<div style={{ padding: "20px" }}>
<h2>Simple CRUD</h2>
 
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />
<button onClick={saveItem}>
        {editIndex !== null ? "Update" : "Add"}
</button>
 
      <ul>
        {items.map((item, i) => (
<li key={i}>
            {item}{" "}
<button onClick={() => editItem(i)}>Edit</button>
<button onClick={() => deleteItem(i)}>Delete</button>
</li>
        ))}
</ul>
</div>
  );
}
