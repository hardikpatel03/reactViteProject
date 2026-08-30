import React from 'react'

const App = () => {

  const user = {
    username: 'Sarthak',
    age: 18,
    city: 'Bhopal'
  }

  localStorage.setItem('user', JSON.stringify(user))
  const usera = JSON.parse(localStorage.getItem('user'))
// set/get/remove/clear --only 4 method
  console.log(usera);
  return (
    <div>App</div>
  )
}

export default App