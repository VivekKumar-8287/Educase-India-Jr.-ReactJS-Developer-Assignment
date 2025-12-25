const Input = ({ label, required, placeholder, type = "text" }) => {
  return (
    <div className="relative w-83.75">
      {/* Floating Label */}
      <label className="absolute -top-2.25 left-3 bg-white px-1 text-[13px] font-medium text-[#6C25FF]">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>

      {/* Input */}
      <input
        type={type}
        placeholder={placeholder}
        className="w-full h-10 rounded-md border border-[#CBCBCB] px-3 pt-0.5 text-[15px] text-[#1D2226] focus:outline-none focus:border-[#6C25FF]"
      />
    </div>
  );
};

export default Input;
