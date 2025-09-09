function Display(props)
{
    return(
        <div style={{backgroundColor:props.bgc}}>
            <p>my favourite car is </p> {props.name}
            <p> and its color is {props.clr}</p>
        </div>
    );
}
export default Display;