import {React,useState,useEffect} from 'react'
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import StudentCard from './StudentCard';
import StudentList from './StudentList';
import axios from 'axios'
const App = () => {
  const[data,setData]=useState([])
  const[students, setStudents] = useState([
    {
      name: "nandha",
      age: 20,
      skills: ["HTML", "CSS"],
      address: { city:"Attur" }
    }
  ]);
  
  
  const [input, setInput] = useState('');
  const [age, setAge] = useState('');
  useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/users")
        .then((res)=>setData(res.data))

  })
  const submitForm = (e) => {
    e.preventDefault();

  return (
  <>
  <form>
            <h3>Welcome!!</h3>
            <input type='text' placeholder='Name' required/>
            <input type='age' placeholder='Age'required/>

            <button>Sign Up</button>
             
        </form>
  {/* <h1>Student Dashboard</h1>
  <form onSubmit={submitForm}>
        <input type="text" value={input} onChange={(e)=>setInput(e.target.value)}placeholder="Name"/>
        <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" />
        <button type="submit">Add</button>
      </form> */}
   <StudentList/>
   <StudentCard/>
   
    </>
    
  )
}
 }

export default App;
