import React from 'react'
import Navbar from './components/Navbar'
import Section from './components/Section'
import Doctorcard from './components/Doctorcard'
import Add from './components/Add Doctor'
import AddNewDoctor from './components/AddNewDoctor'

function App() {
  return (
    <div>
      <Navbar/>
      <Section/>
      <div className='doctorcontainer'>
      <Doctorcard name='Sarath' specialization='Psychology' gender='male'/>
      <Doctorcard name='Lakshmi' specialization='heart' gender='female'/>
      <Doctorcard name='Srinivas Rao' specialization='muscles' gender='male'/>
      <Doctorcard name='Raju' specialization='ENT' gender='male'/>
      <Doctorcard name='Bhanu' specialization='cardio' gender='male'/>
      
      
      </div>
      <AddNewDoctor/>
      
    </div>

  
  )
}

export default App