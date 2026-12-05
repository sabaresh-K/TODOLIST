import { useState } from "react";
function Register() {

    const[name,setName]=useState("")
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const[age,setAge]=useState("")
    const[role,setRole]=useState("")

    const onsubmit1 = async (e) => {
    e.preventDefault()
    console.log(name, email, password, age, role)
}


    return (
<div className="flex flex-col items-center justify-center gap-3 min-h-screen">
    <div className="text-4xl text-shadow-black text-black">REGISTER PAGE</div>
    <form onSubmit={onsubmit1} className="bg-gray-200 flex flex-col  border-2 border-black  px-3 py-3">
        <p className="text-2xl text-black">Enter Your Name:</p>
        <input type="text" value={name} className="border-2 px-3 py-3 border-black" placeholder="enter your name" onChange={(e)=>{setName(e.target.value)}}></input>
        <p className="text-2xl text-black">Enter Your Email:</p>
        <input type="text" value={email} className="border-2 px-3 py-3 border-black" placeholder="enter your email"  onChange={(e)=>{setEmail(e.target.value)}}></input>
        <p className="text-2xl text-black">Enter Your Password:</p>
        <input type="text" value={password} className="border-2 px-3 py-3 border-black" placeholder="enter your password" onChange={(e)=>{setPassword(e.target.value)}}></input>
        <p className="text-2xl text-black">Enter Your Age:</p>
        <input type="number" value={age} className="border-2 px-3 py-3 border-black" placeholder="enter your age"  onChange={(e)=>{setAge(e.target.value)}}></input>
        <p className="text-2xl text-black">Select Your Role:</p>
        <div className="flex flex-nowrap gap-3 ">
            <button type="button" className="border-2 rounded-xl flex-1 bg-blue-300" onClick={() => setRole("User")}>USER</button>
            <button type="button" className="border-2 rounded-xl flex-1 bg-blue-300" onClick={() => setRole("Admin")}>ADMIN</button>
        </div>
        <br></br>
        <button type="submit" className="rounded-2xl bg-green-400 border-black border-2">submit</button>
    </form>


</div>
);
}

export default Register;