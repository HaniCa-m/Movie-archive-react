

const SigninForm = () => {
  return (
    <div className="w-full mx-auto p-6 rounded-xl shadow-md space-y-6">

      <div className="flex gap-4">
        <div className="relative w-1/2">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <div className="w-5 h-5 text-gray-400">{/* icon */}</div>
          </div>
          <input
            type="text"
            placeholder="First & Last Name"
            className="w-full border-1 border-white text-white pl-10 pr-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-600"
          />
        </div>

        <div className="relative w-1/2">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <div className="w-5 h-5 text-gray-400">{/* icon */}</div>
          </div>
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full border-1 border-white text-white pl-10 pr-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-600"
          />
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
          <div className="w-5 h-5 text-gray-400">{/* icon */}</div>
        </div>
        <input
          type="email"
          placeholder="Email"
          className="w-full border-1 border-white text-white pl-10 pr-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-600"
        />
      </div>

      <button className="w-full bg-rose-600 text-white py-2 rounded-md focus:ring-rose-700 transition">
        Sign Up
      </button>
      <div className="flex items-center gap-2 text-white">
        <hr className="flex-grow border-white" />
        <span className="text-sm">or</span>
        <hr className="flex-grow border-white" />
      </div>

      <button className="w-full border border-white text-white py-2 rounded-md hover:bg-rose-700 transition flex items-center justify-center gap-2">
        
        <div className="w-5 h-5">{/* icon */}</div>
        Continue with Google
      </button>
    </div>
  );
};

export default SigninForm;
