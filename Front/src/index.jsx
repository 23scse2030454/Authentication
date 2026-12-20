import axios from "axios";

 function Signup({onSignupSuccess}){
    let Mainsignup=(e)=>{
        e.preventDefault();

        let fromdata={
        name:e.target.name.value,
        email:e.target.email.value,
        password:e.target.password.value
    }
    axios.post("http://localhost:2000/api/auth/signup",fromdata).then((res)=>{
        console.log(res.data)
        e.target.reset();
        
        // 2. Signup hote hi Login page par bhej dega!
        onSignupSuccess();

    })
    .catch((err)=>{
        console.log("ye error hai bhai yha pr",err)
    })
    }

    
    return(
        <>
        <div className="flex items-center justify-center bg-amber-400 py-7">
            <div className="bg-gray-500 rounded-2xl p-4">
                <form action="" onSubmit={Mainsignup}>
                    <div className="  flex flex-col gap-3">
                     <label htmlFor="" className="font-bold text-black  ">Name</label>
                    <input type="text" className="bg-white  text-black"  placeholder="Write Name here"  name="name"/>
                    </div>
                    
                    <div className="  flex flex-col gap-3">
                     <label htmlFor="" className="font-bold text-black  ">Email</label>
                    <input type="text" className="bg-white text-black"  placeholder="Write Email here" name="email"/>
                    </div>

                   < div className="  flex flex-col gap-3">
                     <label htmlFor="" className="font-bold text-black  ">Password</label>
                    <input type="text" className="bg-white text-black"  placeholder="Write Passsword here" name="password"/>
                    </div>
                    <div className="center justify-center flex flex-col p-3">
                        <button className="bg-blue-700">Submit </button>
                    </div>

                    
                </form>

            </div>

        </div>
        
        </>
    )



}
export default  Signup;