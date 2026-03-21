import { configureStore } from "@reduxjs/toolkit"

import todoReducer from "./slice"

const todoStore = configureStore({
    reducer:{
        todo : todoReducer
    }
})

export default  todoStore