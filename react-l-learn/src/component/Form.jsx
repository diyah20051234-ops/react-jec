import React from 'react'

const Form = () => {
  return (
    <>
    <h1><b><u>Form TASk</u>npm i </b></h1>
    <form>
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="email"/>
        <br/>
        <label htmlFor="email">email:</label>
        <input type="email" id="email" name="email"/>
        <br/>
        <label htmlFor="password">password:</label>
        <input type="password" id="password" name="password"/>
        <br/>
        <button type="submit">submit</button>

    </form>
    </>
  )
}

export default Form