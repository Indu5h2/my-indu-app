import { useEffect, useRef, useState } from "react";
function Ref()
{
    const[inputVal,setInputVal]=useState("");
    const count= useRef(0);
    useEffect(()=>{
        count.current=count.current+1;
    });
return(
<>
<p>Enter input</p>
<input type="text" value={inputVal} onChange={(e) => setInputVal(e.target.value)} ></input>
<h1>Render Display:{count.current}</h1>
</>
);
}
export default Ref;