import { configureStore } from "@reduxjs/toolkit";
import collectionReducer from "./feauters/collectionSlice";
import searchReducer from './feauters/searchSlice'

export const store = configureStore({
    reducer:{
        search:searchReducer,
        collection:collectionReducer
    },
})