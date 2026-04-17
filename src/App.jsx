import React from 'react'
import StudentCard from './Components/StudentCard'
import ProductCard from './Components/ProductCard'
import Alert from './Components/Alert'
import Button from './Components/Button'
import ProfileCard from './Components/ProfileCard'
import StudentList from './Components/StudentList'
import Card from './Components/Card'
import FuntionalBtn from './Components/FuntionalBtn'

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
    </div>
  )
}

export default App