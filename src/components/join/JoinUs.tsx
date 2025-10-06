import SigninForm from "./SigninForm";

export default function JoinUs(){
    return(
        <div className="grid grid-cols-2 gap-24 my-16 items-center">
            <div className="col-span-1 text-white">
                <h3 className="font-bold text-2xl mb-4">Join Us</h3>
                <p>You can join our platform by signing up and entering a few details, and then enjoy unlimited daily downloads. <br /> If you have already registered on our platform, you can log in again by clicking the login button.</p>
            </div>
            <div className="col-span-1 bg-rose-950 rounded-2xl">
                <div className="justify-center flex gap-8 my-2">
                <button className="focus:border-b-2 text-white focus:text-rose-600 focus:border-rose-600 focus:text-xl" >LOGIN</button>
                <button className="focus:border-b-2 text-white focus:text-rose-600 focus:border-rose-600 focus:text-xl" >SIGN IN</button>
                </div>
                <div>
                <SigninForm/>
                </div>
            </div>
            
            
        </div>
    )
}