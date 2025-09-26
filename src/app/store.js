import { configureStore } from "@reduxjs/toolkit"
import userReducer from "../slices/dropdown"
import setStudentdata from "../slices/data"
import studentProfileReducer from "../slices/studentprofile"

const Store = configureStore({
  reducer: {
    dropdownoption: userReducer,
    data: setStudentdata,
    StudentProfile: studentProfileReducer, 
  },
})

export default Store
