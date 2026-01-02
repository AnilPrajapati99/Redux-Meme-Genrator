import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearCollection, removeCollection, removeToast } from '../redux/feauters/collectionSlice';

const CollectionPage = () => {
  const collection = useSelector(state=>state.collection.items)
  console.log(collection);
  const dispatch = useDispatch();
  
  const removeFromCollection=(item)=>{
    dispatch(removeCollection(item.id))
    dispatch(removeToast())
  }
  
  const removeAllCollection = (item)=>{
    dispatch(clearCollection(item))
  }

  return (
   <div>
     <h2 className='p-4'>Your Collection</h2>
      <div className='flex justify-around'>
      {collection.map((item,idx)=>{
        return(
          <div key={idx}>
            <div  className='w-[18vw] h-60 relative bg-white rounded text-black' >
          <a href={item.url} target='_blank' className='h-full'>
          {item.type == 'photo' ? <img loading='lazy' className='h-full w-full object-cover object-center' src={item.src} alt="" /> : ''}
          {item.type == 'video' ? <video className='h-full w-full object-cover object-center' muted autoPlay src={item.src}></video> : ''}
          {item.type == 'gif' ? <img loading='lazy' className='h-full w-full object-cover object-center' src={item.src} alt="" /> : ''}
          </a>
          <div id='bottom' className='p-5 w-full overflow-hidden flex justify-between items-center  h-[35%] text-center absolute bottom-0 text-white'>
              <h2>{item.title.length > 40 ? item.title.slice(0,30)+'...' : item.title}</h2>
              <button 
              onClick={()=>removeFromCollection(item)}
              className='bg-indigo-600 text-white rounded px-3 py-2 font-medium cursor-pointer' >Remove</button>
          </div>
          </div>
          </div>
        )
      })}
    </div>
    {collection.length > 0 ? (<button onClick={()=>removeAllCollection(collection)} className='p-4 m-4 rounded py-2 px-4 bg-red-600 text-[15px]' >Clear All</button>) : ''}
   </div>
  )
}
export default CollectionPage