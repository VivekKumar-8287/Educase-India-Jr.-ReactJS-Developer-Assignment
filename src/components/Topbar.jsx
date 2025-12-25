const Topbar = ({ title }) => {
  return (
    <div className="w-93.75 h-17 bg-white shadow-[0px_3px_6px_#00000007] flex items-start px-4">
      <h1 className="mt-6.75 text-[18px] leading-5.25 font-normal text-[#1D2226] capitalize">
        {title}
      </h1>
    </div>
  );
};

export default Topbar;
