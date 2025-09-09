import { useState } from "react";
function FavMovie()
{
    const[movie,setMovie]=useState({
        mvname:"salaar",
        mvhero:"prabhas",
        tccost:"500"
    });
    const updateMv=()=>{
        setMovie(cg=>{
            return{...cg,mvname:"salaar2",mvhero:"prabhas",tccost:"700"}
        });
    }
    return(
        <>
        <h2>my favourite movie is {movie.mvname}  and hero is {movie.mvhero} and its cost is {movie.tccost}</h2>
        <button onClick={updateMv}>Movie</button>
        </>

    );
}
export default FavMovie;