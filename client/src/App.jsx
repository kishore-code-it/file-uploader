import { useState,useEffect, use } from 'react'
import { useRef } from 'react'
import './index.css'
import  './App.css'
import { uploadFile } from "./services/api";

function App() {
  const fileInputRef = useRef();

  const onUploadClick = () => {
    fileInputRef.current.click();
};

const [files, setfiles] = useState(null);
console.log(files);
  
const onFileChange = (event) => {
  const selectedFiles = event.target.files[0];
  setfiles(selectedFiles);
};

useEffect(() => {

  if (!files) return;
  const getFile= async()=>{
    try{
      const formData = new FormData();
      formData.append('name', files.name);
      formData.append('file', files);

      const response = await uploadFile(formData);
      console.log(response);
    }catch(err){
      console.error('Error uploading file:', err);
    }
  };
  getFile();
}, [files]);

  return (
    <>
      <div className="mainWrapper" >
        <div className="contains">
          <div className="wrapper">
            <h1>Welcome to the File Upload App</h1>
            <p>Upload your files securely and get the download link.</p>
            <button className="uploadButton" onClick={onUploadClick}>Upload Files</button>
            <input type="file" className="fileInput" ref={fileInputRef} style={{ display: 'none' }} onChange={onFileChange} />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
