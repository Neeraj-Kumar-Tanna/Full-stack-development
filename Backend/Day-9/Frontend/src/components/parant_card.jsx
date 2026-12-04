import axios from 'axios';
import React from 'react'


const ParantCard = ({data, onDelete}) => {

    const delete_family = async ()=>{
        try {
            await axios.delete(`https://full-stack-development-lf5q.onrender.com/api/parents/${data._id}`);
            onDelete(data._id);
        } catch {
            console.log("failed to delete data");
        }
    }

  return (
    <article className="parent-card">
      <h2 className="parent-card__title">Family</h2>
      <div className="parent-card__row">
        <span className="parent-card__label">Parent</span>
        <span>{data.father}</span>
      </div>
      <div className="parent-card__row">
        <span className="parent-card__label">Mother</span>
        <span>{data.mother}</span>
      </div>
      <div className="parent-card__row">
        <span className="parent-card__label">Sister</span>
        <span>{data.sister}</span>
      </div>
      <button type="button" onClick={delete_family}>Delete</button>
    </article>
  )
}

export default ParantCard
