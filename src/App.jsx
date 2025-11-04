import { useState , useCallback, useEffect , useRef} from 'react'



function App() {
  const [length, setLength] = useState(6)
const  [ number, isAllowednumber] = useState(false)
const [symbol, isAllowedsymbol] = useState(false)
const [password, setPassword] = useState("")
const passRef = useRef(null)

const passWordGenerator = useCallback(() =>  {

  let pass = ""
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
  if (number) str += "0123456789"
  if (symbol) str += "!@#$%^&*()_+~`|}{[]:;?><,./-="

  for (let i=1; i<=length; i++){
    let char = Math.floor(Math.random() * str.length + 1 )
    pass += str.charAt(char)
  }


  setPassword(pass)

},[length, number, symbol])


const copyPasswordToClipboard = useCallback(() => {
  passRef.current?.select();
  passRef.current?.setSelectionRange(0,100);
  window.navigator.clipboard.writeText(password)

},[password])

useEffect(() => {passWordGenerator()},[ length,number,symbol,passWordGenerator])

  return (
    <>
    <div className='bg-gray-800 px-10 py-5 fixed top-8 text-center w-full max-w-lg left-1/2 -translate-x-1/2' >
      <p className='text-xl text-amber-200' >Password Generator</p>
      <div className='flex rounded-lg shadow overflow-hidden mb-4' >
        <input 
        type="text" 
        value={password}
        className='outline-none w-full py-1 px-3 bg-white text-gray-800 mt-4 rounded-2xl'
        readOnly
        placeholder='password'
        ref={passRef}/>
        <button onClick={copyPasswordToClipboard} className='mt-4 ml-2 bg-blue-800 rounded-full px-3 py-2 transition-all duration-150 hover:bg-blue-700 hover:scale-105 '>copy</button>
      </div>

      <div className='flex text-sm items-center gap-x-1'>
        <label> Length : {length} </label>
      <input 
      type="range"
      min={6}
      max={50}
      value={length}
      onChange={(e) => {setLength(e.target.value)}}
      className='cursor-pointer'
       />
       <label className='ml-2'>Numbers</label>
       <input 
       className='mt-1'
       type="checkbox"
       defaultValue={isAllowednumber}
       onChange={() => {
        isAllowednumber((prev) => (!prev));
       }}
        />

             <label className='ml-3'>Symbols</label>
       <input 
       className='mt-1'
       type="checkbox"
       defaultValue={isAllowedsymbol}
       onChange={() => {
        isAllowedsymbol((prev) => (!prev));
       }}
        />
        
       </div>

    </div>
    </>
  )
}

export default App
