import { createSlice } from "@reduxjs/toolkit"


const todoSlice = createSlice({
    name : "Todo",
    initialState : [],
    reducers : {
        addTodo: (state, action) => {
            const todo = {
                task : action.payload,
                isCompleted : false,
                id : Date.now()
            }
            state.push(todo)
        },
        toggleTodo : (state, action) => {
            return state.map((todo) => todo.id == action.payload ? {...todo, isCompleted: !todo.isCompleted} : todo) 
        },
        deleteTodo : (state, action) => {
            return state.filter((todo) => todo.id !== action.payload)
        }
    }
})

export const {addTodo, toggleTodo, deleteTodo} = todoSlice.actions

export default todoSlice.reducer