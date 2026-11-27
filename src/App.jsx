// import Watches from "./components/Watches";
// import Mobiles from "./components/Mobiles";
import { useState } from "react";

function App(){
  let[student,setStudent]=useState("Menaka");
  let[age,setAge]=useState("40")
  let name="Karnika";
  function Change(){
    setStudent("Kaviya");
    setAge("18");
    name="Kavss";
    console.log(name);
  }
  return(
    <>
    {/* <h1>Welcome You</h1>
    <h2>Karnika</h2>
    <h3>Lets Explore!!</h3>
    <Watches/>
    <Mobiles/> */}
    <h1>{student}</h1>
    <h1>{age}</h1>
    <h1>{name}</h1>
    <button onClick={Change}>Change Name</button>
    <button onClick={Change}>Change Age</button>
    </>
  )

}

export default App;