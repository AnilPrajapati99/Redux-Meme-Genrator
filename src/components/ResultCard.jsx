import React from 'react'
import { useDispatch } from 'react-redux';
import { addCollection, addedToast } from '../redux/feauters/collectionSlice';

const ResultCard = ({item}) => {
  const dispatch = useDispatch()
  const addToCollect = (item)=>{
    dispatch(addCollection(item))
    dispatch(addedToast())
  }
  console.log(item.title.length);
  return (
    <div className='w-[18vw] h-60 relative bg-white rounded text-black' >
        <a href={item.url} target='_blank' className='h-full'>
        {item.type == 'photo' ? <img loading='lazy' className='h-full w-full object-cover object-center' src={item.src} alt="" /> : ''}
        {item.type == 'video' ? <video className='h-full w-full object-cover object-center' muted autoPlay src={item.src}></video> : ''}
        {item.type == 'gif' ? <img loading='lazy' className='h-full w-full object-cover object-center' src={item.src} alt="" /> : ''}
        </a>
        <div id='bottom' className='p-5 w-full overflow-hidden flex justify-between items-center  h-[35%] text-center absolute bottom-0 text-white'>
            <h2>{item.title.length > 40 ? item.title.slice(0,30)+'...' : item.title}</h2>
            <button 
            onClick={()=>addToCollect(item)}
            className='bg-indigo-600 text-white rounded px-3 py-2 font-medium cursor-pointer' >Save</button>
        </div>
    </div>
  )
}

export default ResultCard