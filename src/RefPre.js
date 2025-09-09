import { useEffect, useRef, useState } from "react";
function RefPrev()
{
    const[inputV,setinputV]=useState("");
    const prevInput=useRef("");
    useEffect(()=>{
        prevInput.current=inputV;
    },[inputV]);
return(
    <>
    <p>Enter input</p>
<input type="text" value={inputV} onChange={(e) => setinputV(e.target.value)} ></input>
<h2>Current Value: {inputV}</h2>
<h2>Prevoius value: {prevInput.current}</h2>
    </>
)
}
export default RefPrev;