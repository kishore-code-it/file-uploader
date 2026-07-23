import axios from 'axios';



const API_URL = "http://localhost:3000";

export const uploadFile = async  (data) => {
 try{
    const response = await axios.post( `${API_URL}/uploadFile`, data);
      return response.data;
   
 } catch(err){
    console.error('Error uploading file:', err);
 }
};