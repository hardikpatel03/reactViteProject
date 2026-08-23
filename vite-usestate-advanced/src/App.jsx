import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(10)

  const btnClicked = () => {
    setNum(prev => (prev + 1))
    setNum(prev => (prev + 1))
    setNum(prev => (prev + 1))
  }

  // const [num, setNum] = useState({user:'hardik',age:25})

  // const btnClicked =()=>{
  //  const newNum={...num}
  //  newNum.user='Rohit'
  //  setNum(newNum)
  // }

// const [num, setNum] = useState([10,20,30])
// const btnClicked =()=>{
//    const newNum=[...num]
//    newNum.push(40)
//    setNum(newNum)
//   }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnClicked}>click</button>
    </div>
  )
}

export default App