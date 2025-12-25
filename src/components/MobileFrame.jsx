// components/MobileFrame.jsx
const MobileFrame = ({ children }) => {
  return (
    <div className="w-screen h-screen flex justify-center items-center bg-[#F7F8F9] overflow-auto">
      <div
        className="w-93.75 h-203 bg-white shadow-lg overflow-y-auto"
        style={{
          minWidth: "375px",
          minHeight: "812px",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default MobileFrame;
