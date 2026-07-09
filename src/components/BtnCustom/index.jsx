import React from 'react'

const BtnCustom = (props) => {
    const {type="primary" , text="Button"} = props
  return (
    <button className={`btn btn-${type}`}>
    {text}
    {/* <button className={`btn btn-${type || "primary"}`}>
    {text || "Button"} */}
    </button>
    
  )
}

export default BtnCustom