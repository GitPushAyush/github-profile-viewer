import React, {useState,useEffect} from "react";
import ReactDOM from "react-dom/client"
 
function Github(){
    const [profile,setprofile]=useState([]);
    const[numberofprofile,setnumberofprofile]=useState("");
    async function generateprofile(count){
        if (!count) return;
         const randomSince = Math.floor(Math.random() * 5000);
          const response = await fetch(`https://api.github.com/users?since=${randomSince}&per_page=${count}`);

            const data=await response.json();
            setprofile(data);
        }
        useEffect(()=>{
            generateprofile(5);
        },[])
    
    return(
        <>
       
    
        <div id="heading">
            <h1>Github profile Viewer</h1>
        </div>
        <div className="but">
            <input type="text" className="input" placeholder="number of profiles" value={numberofprofile}onChange={(e)=>{setnumberofprofile(e.target.value) }}></input>
            <button onClick={()=>{
                generateprofile(Number(numberofprofile));
            }}>search profile</button>
            </div>
        
        <div className="profiles">
            {
                profile.map((value)=>{
                    return(
                    <div key={value.id} className="cards">
                        <img src={value.avatar_url}></img>
                        <h2>{value.login}</h2>
                        <a href={value.html_url}>view profile</a>
                        </div>
                    )
                })
            }
            
        </div>


        </>
    )
}






ReactDOM.createRoot(document.getElementById("root")).render(<Github/>);