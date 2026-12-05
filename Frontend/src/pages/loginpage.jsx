import { useState } from "react";
function Login() {

    const[form,setForm]=useState({
        email:"",
        password:"",
        role:""
    })
     const handleChange = (e) => {
        setForm(
            { ...form, 
            [e.target.name]: e.target.value 
        })
    }

    const onsubmit1 = async (e) => {
    e.preventDefault()
    console.log(form.email,form.password,form.role)
}

    return (
    <div className="flex flex-col items-center justify-center gap-3 min-h-screen">
    <div className="text-4xl text-shadow-black text-BLACK">LOGIN PAGE</div>
    <form onSubmit={(onsubmit1)} className="bg-gray-100 flex flex-col  border-2 border-black  gap-3 px-3 py-3">
        <p className="text-2xl text-black">Enter Your Email:</p>
        <input type="text" name="email" value={form.email} className="border-2 px-3 py-3 border-black" placeholder="enter your email"  onChange={handleChange}></input>
        <p className="text-2xl text-black">Enter Your Password:</p>
        <input type="text"  name="password" value={form.password} className="border-2 px-3 py-3 border-black" placeholder="enter your password" onChange={handleChange}></input>
        <p className="text-2xl text-black">Select Your Role:</p>
        <div className="flex flex-nowrap gap-3 ">
            <button type="button" name="role" className="border-2 rounded-xl flex-1 bg-blue-300" onClick={() => setForm({...form,role:"User"})}>USER</button>
            <button type="button"  name="role" className="border-2 rounded-xl flex-1 bg-blue-300" onClick={() => setForm({...form,role:"Admin"})}>ADMIN</button>
        </div>
        <br></br>
        <button type="submit" className="rounded-2xl bg-green-400 border-black border-2">submit</button>
    </form>


</div>
);
}

export default Login;

