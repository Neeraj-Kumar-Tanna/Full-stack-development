import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react';
import ParantCard from './components/parant_card.jsx';

const App = () => {
  const [parents_data, setParents_data] = useState(null);

  const [father , setFather] = useState("");
  const [mother , setMother] = useState("");
  const [sister , setSister] = useState("");

  const pathis = "https://full-stack-development-lf5q.onrender.com";

  const get_parents_data = async ()=>{
    await axios.get(`${pathis}/api/parents`)
      .then((data)=>{
        setParents_data(data.data);
      })
      .catch(()=>{
        console.log("error occured");
      })
  }

  const post_parents_data = async (e)=>{
    e.preventDefault();
    await axios.post(`${pathis}/api/parents` , {
      father,
      mother,
      sister
    })
      .then(()=>{
        console.log("data posted sucessfullly");
      })
      .catch(()=>{
        console.log("data not fetched");
      })

    get_parents_data();

    setFather("");
    setMother("");
    setSister("");

  } 

  const remove_parent_from_list = (id) => {
    setParents_data((currentParents) =>
      currentParents.filter((parent) => parent._id !== id)
    );
  };

  useEffect(() => {
    get_parents_data();
  }, []);
  

  return (
    <div>
      <form
        onSubmit={(e)=>{
          post_parents_data(e);
        }
        }
      >
        <label>
          Father name
          <input type="text" name="father" 
            value={father}
            onChange={(e)=>{
              setFather(e.target.value);
            }}
          />
        </label>
        <label>
          Mother name
          <input type="text" name="mother" 
            value={mother}
            onChange={(e)=>{
              setMother(e.target.value);
            }}
          />
        </label>
        <label>
          Sister name
          <input type="text" name="sister" 
            value={sister}
            onChange={(e)=>{
              setSister(e.target.value);
            }}
          />
        </label>
        <button>submit</button>
      </form>

      {parents_data && parents_data.map((parent) => (
        <ParantCard
          key={parent._id}
          data={parent}
          onDelete={remove_parent_from_list}
        />
      ))}
    </div>
  )
}

export default App