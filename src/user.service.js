import axios from "axios";

const baseURL = "http://localhost:3000"

const register = async ({name ,email, contact, password ,numofGuests,numofTables, dob}) =>{
    try {
        const response = await axios.post(baseURL+"/auth/register",{name ,email, contact, password ,numofGuests,numofTables, dob})
        const message = await response.data;
        return message;
    } catch(error){
        console.log(error);
        
    }
}

export { register }