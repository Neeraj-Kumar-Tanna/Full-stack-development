import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react';
import axios from 'axios'

const App = () => {
  const [std_data, setStd_data] = useState([]);

  const [name, setName] = useState("");
  const [section , setSection] = useState("");
  const [age , setAge] = useState(null);

  async function getData(){
    await axios.get("http://localhost:3000/names")
      .then((respons)=>{
        console.log(respons.data);
        setStd_data(respons.data);
      })
  }

  async function add_student(e){
    e.preventDefault();
    // console.log("name : " , name , "section : " , section , "age " , age);
    await axios.post("http://localhost:3000/names" , {"name":name , "section":section , "age":age})
      .then(()=>{
        console.log("data is posted sucessfully");
      })
      .catch(()=>{
        console.log("data not posted");
      })
    
    getData();
    setName("");
    setSection("");
    setAge("");
  }
 

  useEffect(()=>{
    getData();
  } , []);

  return (
    <div>
      <form 
        onSubmit={
          (e)=>{add_student(e);}
        }
      >
        <input type="text" placeholder='name' 
          value={name}
          onChange={(e)=>{
            setName(e.target.value);
          }}
        />
        <input type="text" placeholder='section'
          value={section}
          onChange={(e)=>{
            setSection(e.target.value);
          }}
        />
        <input type="number" placeholder='age' 
          value={age}
          onChange={
            (e)=>{
              setAge(e.target.value);
            }
          }
        />
        <button>submit</button>
      </form>
      {std_data.map((val)=>{
        return <h1>{val.name}</h1>
      })}
    </div>
  )
}

export default App