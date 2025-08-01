import { useState , useCallback,useEffect, useRef} from "react"


function App(){
  const [length,setLength] = useState(8)
  const [numberAllowed,setNumberAllowed] = useState(false)
  const [charAllowed,setCharAllowed] = useState(false)
  const [password,setPassword] = useState("")
  // useRef hook
  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(() =>{
    let password = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed){
      str +="0123456789"
    }
    if(charAllowed){
      str +="@#$%^&*!*"
    }
    for(let i=1;i<=length;i++){
      let char = Math.floor(Math.random() * str.length + 1)
    
    password += str.charAt(char)

  }
 setPassword(password) 
},[length,numberAllowed,charAllowed])
// const passwordGenerator = () =>{
//   let password = ""
//   let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
//   if(numberAllowed){
//       str +="0123456789"
//      }
//      if(charAllowed){
//        str +="@#$%^&*!*"
//      }
//       for(let i=1;i<=length;i++){
//       let char = Math.floor(Math.random() * str.length + 1)
    
//      password += str.charAt(char)

//    }
//   setPassword(password) 



// } // this will create infinite loop so dependencies is required


const copyPasswordToClipboard = useCallback(() => {
  window.navigator.clipboard.writeText(password)

}, [password])

useEffect(() => {passwordGenerator()},[length,numberAllowed,charAllowed,passwordGenerator])

  

  return (
    <>
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800">TEST
      <h1 className="text-white text-center my-3">PASSWORD GENERATOR</h1>
    <div className="flex shadow rounded-lg overflow-hidden mb-4">
      <input type="text" value={password} className="outline-none w-full py-1 px-3"
      placeholder="password" readOnly ref = {passwordRef}  />
      <button className="outline-none bg-blue-700 text-white px-3 py-4" onClick={copyPasswordToClipboard}>copy</button>

    </div>
    <div className="flex text-sm gap-x-2">
      <div className="flex items-center gap-x-1"></div>
      <input type="range" min={6} max={25} value={length} className="cursor-pointer"
      onChange={(e) => {setLength(e.target.value)}} 
       />
       <label> lenght : {length}</label>



    </div>
    <div className="flex items-center gap-x-1"> 
      <input type="checkbox" defaultChecked = {numberAllowed}
      id="numberInput" onChange={() => {setNumberAllowed(!numberAllowed)}} 
       />
       <label htmlFor="numberInput"> : Number</label>
       </div>

       <div className="flex items-center gap-x-1"> 
      <input type="checkbox" defaultChecked = {charAllowed}
      id="charInput" onChange={() => {setCharAllowed(!charAllowed)}} 
       />
       <label htmlFor="CharInput"> Characters</label>
       </div>





    </div>
   


    </>
  )
}

export default App
// usecallback is a react hooke that lets you cache a function defination between re-renders
//useCallback(function,dependencies)
// useEffect is a react hook jab bhi useEffect ki dependencies change hogi tab tab useEffect run hoga
//useCallback(fn, deps) returns a memoized version of the function fn — 
// it only recreates the function if one of the dependencies (deps) changes.
//Even if the logic is the same, React sees it as a new object.

//This can cause problems like:
//Unnecessary executions in useEffect (because React thinks the function is "new").