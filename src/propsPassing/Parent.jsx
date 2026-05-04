import Child from "./Child";

const Parent = () => {
  const fullname = "Bhavesh";
  const age = 18;
    return (
        <>
        <div>
            <h1>Parent Component:{fullname} {age}</h1>
            <Child name={fullname} age={age}/>
        </div>
        </>
    )
}

export default Parent