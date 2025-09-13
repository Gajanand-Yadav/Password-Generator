import { useCallback, useState , useEffect, useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [length ,setLength ]=useState(8)
  const [num ,setNum]=useState(true)
  const [character, setCharacter]=useState(true)
  const [password, setPassword]=useState("")
   
  // refrence hook
  const passwordRef=useRef(null)
  const copyToClip = useCallback(()=>{
    passwordRef.current.select()
        window.navigator.clipboard.writeText(password)
  }, [password])


  const passGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (num) str += "0123456789"
    if (character) str += "!@#$%^&*(){}`~+="

    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length +1) 
      pass += str.charAt(charIndex)
    }

    setPassword(pass)
  }, [length, num, character])


  useEffect(() => {
    passGenerator()
  }, [length, num, character, passGenerator])


  return (
    <>
     <div className="w-full shadow-md rounded-lg px-4 py-3 my-8 text-orange-600 bg-gray-800">
        <h1 className="text-white text-center overflow-hidden">Password Generator</h1> 
   <div className="flex items-center gap-2 w-full max-w-md bg-gray-800 p-2 rounded-xl shadow-md">
  <input
    type="text"
    placeholder="Password"
    value={password}
    readOnly
    ref={passwordRef}
    className="w-full px-3 py-2 rounded-lg bg-gray-900 text-white text-sm focus:outline-none border border-gray-700"
  />
  <button 
  onClick={copyToClip}
    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 active:scale-95 transition"
  >
    Copy
  </button>
</div>


      <div className='flex text-sm gap-x-4'>
          <div className='flex items-center gap-x-2'>
             <input type="range"
             min={6}
             max={100}
             value={length}
             className='cursor-pointer'
             onChange={(e)=>{setLength(e.target.value)}}></input>
            <label>Length:{length}</label>
          </div> 

          <div  className="flex item-center gapx-1">
       <input type="checkbox"
                  defaultChecked="num"
                  onChange={()=> {
                    setNum((prev)=> !prev)
                  }}></input> 
            <label> Numbers</label>
          </div>

           <div  className="flex item-center gapx-1">
       <input type="checkbox"
                  defaultChecked="character"
                  onChange={()=> {
                    setCharacter((prev)=> !prev)
                  }}></input> 
            <label> Characters</label>
          </div>
   
        </div>
    </div> 
    </>
  )
}

export default App
