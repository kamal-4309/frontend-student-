import {createSlice} from "@reduxjs/toolkit"

const initialState = {
    gender:[],
    degree:[],
    course:[]
}

export const  options = createSlice({
    name:"clientdata",
    initialState,
    reducers:{
        setGender:(state,action)=>{
            state.gender = action.payload
        },
        setDegree:(state,action)=>{
            state.degree = action.payload
        },
        setCourse:(state,action)=>{
            state.course = action.payload
        }

    }

})


export const {setGender,setDegree,setCourse} = options.actions

export default options.reducer