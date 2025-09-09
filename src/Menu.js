function Menu()
{
    const mystyle={
        color:"red",
        background:"blue",
        padding:"20px",
        border:"5px solid red",
    }
    return(
        <div>
            <p style={mystyle}>this is the internal style</p>
            <p style={mystyle}>we have a css </p>
            <p style={mystyle}>we have global css also</p>
        </div>
    );
}
export default Menu;