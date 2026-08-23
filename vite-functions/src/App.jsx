import React from 'react'

const App = () => {
  function btnClicked(){
    console.log('hello');
  }
  return (
    <div>
      <button onClick={btnClicked}>Click</button>
      {/* <button onclick= {function(){
        console.log(btnClicked());
      }}>clicked</button> */}

      {/* <button onclick= {()=>{
        console.log(btnClicked());
      }}>clicked</button> */}
    </div>
  )
}

export default App