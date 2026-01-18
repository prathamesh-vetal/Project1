import { useState } from "react";
import { useEffect } from "react";

function Register(){
    const[name,setName] =useState("");
    const[address,setAddress] =useState("");
    const [error, setError] = useState('');
    


    const handlesubmit = (e) => {
        e.preventDefault(); 
        name === "prathamesh" && address==="pune" ? onLogin()
        : setError(" Invalid error or name");
    };

    return(
       <div> 
        <h2>Register Page</h2>
        <form onSubmit={handlesubmit}>
            <input 
              type="text" 
              placeholder="enter your name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required
               /><br/> <br/>
            <input 
              type="text" 
              placeholder="enter address" 
              value={address} 
              onChange={(e) => setAddress(e.target.value)} 
              required 
              /><br/> <br/>
            <button type="sumbit" >Register</button>
        </form>
        {error && <p style={{color:'red'}}>{error}</p>}
       </div>
        
        
        

    )

}


export default Register ;