import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {registerSchema} from "../components/formSchema/registerSchema";
function Register() {

     const { register,handleSubmit,formState:{errors}}=useForm({
        resolver: zodResolver(registerSchema)
    })

    const[formdata,setFormdata]=useState(
        {
            name:"",
            email:"",
            password:"",
            age:"",
            role:""
        }
    )
     const handleChange = (e) => {
        setForm(
            { ...formdata,
            [e.target.name]: e.target.value
            }
            )
    }

    const onsubmit1 = async (e) => {
    e.preventDefault()
    console.log(formdata.name,formdata.email,formdata.password,formdata,age,formdata.role)
}


    return (
<div className="flex flex-col items-center justify-center gap-3 min-h-screen">
    <div className="text-4xl text-shadow-black text-black">REGISTER PAGE</div>
    <form onSubmit={(onsubmit1)} className="bg-gray-200 flex flex-col  border-2 border-black  px-3 py-3">
        <p className="text-2xl text-black">Enter Your Name:</p>
        <input type="text" name="name" value={formdata.name} className="border-2 px-3 py-3 border-black" placeholder="enter your name" {...register("name")}></input>
        <p className="text-2xl text-black">Enter Your Email:</p>
        <input type="text" name="email" value={formdata.email} className="border-2 px-3 py-3 border-black" placeholder="enter your email" {...register("email")}></input>
        <p className="text-2xl text-black">Enter Your Password:</p>
        <input type="text"  name=" password" value={formdata.password} className="border-2 px-3 py-3 border-black" placeholder="enter your password" {...register("password")}></input>
        <p className="text-2xl text-black">Enter Your Age:</p>
        <input type="number" name="age" value={formdata.age} className="border-2 px-3 py-3 border-black" placeholder="enter your age"  {...register("age")}></input>
        <p className="text-2xl text-black">Select Your Role:</p>
        <div className="flex flex-nowrap gap-3 ">
            <button type="button"  name="role" className="border-2 rounded-xl flex-1 bg-blue-300" onClick={() => setFormdata({...formdata,role:"User"})}>USER</button>
            <button type="button"   name="role" className="border-2 rounded-xl flex-1 bg-blue-300" onClick={() => setFormdata({...formdata,role:"Admin"})}>ADMIN</button>
        </div>
        <br></br>
        <button type="submit" className="rounded-2xl bg-green-400 border-black border-2">submit</button>
    </form>


</div>
);
}

export default Register;