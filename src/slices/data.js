import {createSlice} from "@reduxjs/toolkit"

const initialState ={
    studentdata:[]
}

export const data = createSlice({
    name:"formadata",
    initialState,
    reducers:{
        setStudentdata:(state,action)=>{
            state.studentdata = action.payload
        }
    }

})

export const {setStudentdata} = data.actions


export default data.reducer