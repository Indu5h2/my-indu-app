import { useState } from "react";
function StateChange()
{
    const[laptop,setLaptop]=useState({
        lname:"dell",
        cost:"50000",
        ram:"16gb"

    });
    const updateNm=()=>{
        setLaptop(chng =>
        {
            return{...chng,lname:"Apple",cost:100000,ram:"20gb"}
       })
    }
    return(
        <>
        <h2>my laptop name is{laptop.lname}and its ram is {laptop.ram}
            and its cost is{laptop.cost}</h2>
            <button onClick={updateNm}>Laptop</button>
        </>
    );
    
}
export default StateChange;