import { useState } from "react";
import { useEffect } from "react";

function Login(){
    const[email,setEmail] =useState("");
    const[password,setPassword] =useState("");
    const [error, setError] = useState('');


    const handlesubmit = (e) => {
        e.preventDefault(); 
        email === "vetalprathamesh@gmail.com" && password ==="123456" ? onLogin()
        : setError(" Invalid error or password");
    };

    return(
       <div> 
        <h2>Login Page</h2>
        <form onSubmit={handlesubmit}>
            <input 
              type="email" 
              placeholder="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required
               /><br/> <br/>
            <input 
              type="password" 
              placeholder="passsword" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              /><br/> <br/>
            <button type="sumbit" >Login</button>
        </form>
        {error && <p style={{color:'red'}}>{error}</p>}
       </div>
        
        
        

    )

}


export default Login;