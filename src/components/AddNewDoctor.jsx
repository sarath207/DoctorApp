import React from 'react'
import { useState } from 'react'
import Home from './Home'

function AddNewDoctor() {
    const [name,setName]=useState('')
    const [age,setAge]=useState('')
    const [gender,setGender]=useState('')
    const [specialization,setSpecialization]=useState('')
    const [salary,setSalary]=useState('')
    const [newdoctor,setNewdoctor]=useState(null)


    function handleform(e){
        e.preventDefault()
        const formdata={
            name,age,gender,specialization,salary
        }
        setNewdoctor(formdata)
        console.log(formdata)
        setName('')
        setAge('')
        setGender('')


    }
    
  return (
    <div className='formcontainer'>

        <form onSubmit={handleform}>
            <input type="text" className='textfield' value={name}
            placeholder='Enter Doctor Name' onChange={e=>setName(e.target.value)}/>
            <input type="number" className='textfield' value={age}
            placeholder='Enter Age' onChange={e=>setAge(e.target.value)}/>
            
            <select name="" className="textfield" value={gender}
            onChange={e=>setGender(e.target.value)}>
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                

            </select>
            
            <input type="text" className='textfield' value={specialization}
            placeholder='Enter specialization' onChange={e=>setSpecialization(e.target.value)}/>
            <input type="number" className='textfield' value={age}
            placeholder='Enter Salary' onChange={e=>setAge(e.target.value)}/>
            <button type='submit'>ADD</button>
        </form>
        
        <Home newdoctor={newdoctor}/>

    </div>
  )
}

export default AddNewDoctor