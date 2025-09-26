import {createSlice} from "@reduxjs/toolkit"

const initialState = {
  Studentprofile:[]
}

export const  profile = createSlice({
    name:"studentdata",
    initialState,
    reducers:{
        setStudentprofile:(state,action)=>{
            state.Studentprofile  = action.payload
        },
        

    }

})


export const {setStudentprofile} = profile.actions

export default profile.reducer