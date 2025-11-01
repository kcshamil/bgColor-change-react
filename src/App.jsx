import React, { useState } from 'react'

const Color = () => {

  const [divStyle, setDivStyle] = useState({ height: '100vh', backgroundColor: '' })
  const changeColor = (btnColor) => {
    setDivStyle({ height: '100vh', backgroundColor: btnColor }
    )
  }
  return (




    <div style={divStyle} className='d-flex justify-content-center align-items-center'>
      <div className='d-flex flex-column justify-content-center align-items-center '>
        <h1 className='mb-5 '>Backgorund Color Change</h1>
        <div className='border border-black rounded p-4 bg-black'>
          <button onClick={() => changeColor('red')} className='btn btn-danger '>Red</button>
          <button onClick={() => changeColor('green')} className='btn btn-success mx-5'>Green</button>
          <button onClick={() => changeColor('blue')} className='btn btn-primary'>Blue</button>
          <button onClick={() => changeColor('gray')} className='btn btn-secondary ms-5'>Gray</button>
        </div>
      </div>
    </div>



  )
}
export default Color