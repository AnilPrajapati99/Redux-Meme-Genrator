import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/feauters/searchSlice'

const SearchBar = () => {
  const [value,setValue] = useState('')
  const dispatch = useDispatch()
  const submitHandler = (e)=>{
    e.preventDefault()
    dispatch(setQuery(value))
    setValue('')
  }

  return (
    <div className=''>
      <form onSubmit={(e)=>submitHandler(e)} className='flex gap-5 p-10 bg-gray-900'>
        <input type="text" placeholder='Search anything...' 
        value={value}
        onChange={(e)=>{setValue(e.target.value)}}
        required
        className='border-1 p-2 rounded outline-none w-full'
        />
        <button  className='active:scale-95 border-1 py-2 px-4 cursor-pointer  rounded outline-none'>Search</button>
      </form>
    </div>
  )
}

export default SearchBar