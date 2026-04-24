import React, { useState } from 'react'
import StudentCard from './Components/StudentCard'
import ProductCard from './Components/ProductCard'
import Alert from './Components/Alert'
import Button from './Components/Button'
import ProfileCard from './Components/ProfileCard'
import StudentList from './Components/StudentList'
import Card from './Components/Card'
import FuntionalBtn from './Components/FuntionalBtn'
import Testimonial from './Components/Testimonial'
import DashboardStat from './Components/DashboardStat'
import Modal from './Components/Modal'
import User from './Components/User'
import Users from './Components/Users'
import Parent from './Components/Parent'
import Navbar from './Components/Navbar'

const App = () => {

  const user = {
    name: "Fawaz",
    role: "Senior Developer",
    country: "Nigeria"
  };

  const students = [
    {name: "Zainab", grade: "B", class: "Cohort-6"},

    {name: "Fawaz", grade: "C", class: "Cohort-7"},

    {name: "Micheal", grade: "B", class: "Cohort-5"},
  ]

  function greet() {
    alert("Hello students!")
  }

   const data = [
    {id:1, name: '👤Zainab', message: 'Very satisfying🚀'},

    {id:2, name: '👤Micheal', message: 'Very satisfying🥰'},

    {id:3, name: '👤Fawaz', message: 'Amazing🙂'}
   ]

   const [open, setOpen] = useState(true)

   const passedName = "Fawaz"
   const username = "Adamstosho"

  return (
    <div className='p-8'>
      <h1 className="text-3xl font-bold underline">
        PROPS
      </h1>
      <StudentCard name = "Micheal"/>
      <StudentCard name = "Zainab"/>
      <StudentCard name = "Fawaz"/>

      <div className='grid gap-4 p-8'>
        <ProductCard name = "Fawaz" price = "500"/>
        <ProductCard name = "Micheal" price = "700"/>
      </div>

      <div className='p-8 space-y-4'>
        <Alert success={true}/>
        <Alert success={false}/>
      </div>

      <div className='p-8 flex gap-3'>
        <Button text="Save" color="bg-blue-500"/>

        <Button text="Delet" color="bg-red-500"/>

        <Button text="Edit" color="bg-green-500"/>
      </div>

      <div className='p-8'>
        <ProfileCard user={user}/>
      </div>

      <div className='py-8'>
        <StudentList students = {students}/>
      </div>

      <div className='p-6'>
        <Card>
          <h1 className='text-2xl font-bold'>
            WELCOME BACK
          </h1>
          <p>This is cohort 8 session</p>
        </Card>
      </div>

      <div className='p-8'>
        <FuntionalBtn
        text="Click me"
        handleClick={greet}
        />
      </div>

      <div className='grid grid-cols-3 gap-4 p-8'>
        {data.map((item) => (
            <Testimonial
            key={item.id}
            name={item.name}
            message={item.message}
            />
          ))
        }
      </div>

      <div className='grid md:grid-cols-3 gap-4 p-8'>
        <DashboardStat title='Users' value='1200' icon='👥'/>
        <DashboardStat title='Sales' value='$8,500' icon='💰'/>
        <DashboardStat title='Orders' value='320' icon='🍿'/>
      </div>

      <div className=' p-8'>
        {open && (
          <Modal
            title='Login'
            close={() => setOpen(false)}
          >
            <input
            className=' border p-2 w-full mb-2'
            placeholder='Email '
            />

            <input
            className=' border p-2 w-full mb-2'
            placeholder='Full name'
            />

            <input
            className=' border p-2 w-full'
            placeholder='Phone number '
            />

          </Modal>
        )}
      </div>

      <div className=' p-8'>
        <User name='Muiz' age={5}/>
      </div>

      <div>
        <Users/>
      </div>

      <div className=' p-8'>
        <Parent user='Micheal'/>
      </div>

      <div className=' p-8'>
        <Parent user={passedName}/>
      </div>

      <div className=' p-8 min-h-screen bg-gray-100'>
        <Navbar username={username}/>
      </div>
    </div>
  )
}

export default App