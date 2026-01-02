import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchGif, fetchPhoto, fetchVideo } from '../api/mediaApi'
import { setQuery , setLoading , setError, setResults } from '../redux/feauters/searchSlice'
import ResultCard from './ResultCard'
const ResultGrid = () => {
    const dispatch = useDispatch()
    const {query,activeTab,results,loading,error} = useSelector(store=>store.search)
    
    

    useEffect(()=>{
        if(!query) return
        const useData = async ()=>{
            try {
                dispatch(setLoading())
                let data = [];
            if(activeTab == 'photos'){
                let res =await fetchPhoto(query)
                data = res.results.map((item)=>({
                    id:item.id,
                    type:'photo',
                    title:item.alt_description,
                    thumbnail:item.urls.small,
                    src:item.urls.full,
                    url:item.links.html
                }))
            }
            if(activeTab=="videos"){
                let res =await fetchVideo(query)
                data = res.videos.map((item)=>({
                    id:item.id,
                    type:'video',
                    title:item.user.name || 'video',
                    thumbnail:item.image,
                    src:item.video_files[0].link,
                    url:item.url
                }))
            }
            if(activeTab=="gif"){
                let res =await fetchGif(query)
                data = res.results.map((item)=>({
                    id:item.id,
                    type:'gif',
                    title:item.title || 'gif',
                    thumbnail:item.media_formats.tinygif.url,
                    src:item.media_formats.gif.url,
                    url:item.url
                }))
            }
            dispatch(setResults(data))
            } catch (error) {
                dispatch(setError(error.message))
            }
        }
        useData()
    },[query,activeTab,dispatch])


    if(error){
        return <h1>Error</h1>
    }
    if(loading) return <h1>Loading</h1>

  return (
    <div className='flex flex-wrap w-full gap-2 overflow-auto px-10 justify-between'> 
        {results.map((item,idx)=>{
            return(
                <div key={idx} >
                    
                        <ResultCard item={item}/>
                    
                </div>
            )
        })}
    </div>
  )
}

export default ResultGrid