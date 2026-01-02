import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/feauters/searchSlice'

const Tabs = () => {
    const tabs = ['photos', 'videos', 'gif']
    const activeTab = useSelector((state)=>state.search.activeTab)
    console.log(activeTab);

    const dispatch = useDispatch()
    return (
        <div className='flex gap-10 p-10 justify-around'>
            {tabs.map((tab, idx) => {
                return (
                    <div>
                        <button onClick={() => {
                        dispatch(setActiveTabs(tab))
                    }} className={`${(activeTab==tab ? 'bg-blue-700' : 'bg-gray-500')}  px-5 py-4 transition rounded uppercase active:scale-95`} key={idx}>{tab}</button>
                    </div>
                )
            })}
        </div>
    )
}

export default Tabs