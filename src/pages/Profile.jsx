import Topbar from "../components/Topbar";
import DottedLine from "../components/DottedLine";
import FloatingMenu from "../components/FloatingMenu";

const Profile = () => {
  return (
    <div className="w-93.75 h-full bg-[#F7F8F9] flex flex-col">
       <FloatingMenu/>
      <Topbar title="Account Settings" />

      {/* Profile Card - 30px margin after Topbar */}
      <div className="flex items-start px-5 mt-7.5">
        {/* Avatar */}
        <div className="relative w-19 h-19">
          <img
            src="/Ellipse114.png"
            alt="Profile"
            className="w-full h-full rounded-full object-cover"
          />
          <img
            src="/Group1585.svg"
            alt="Edit"
            className="absolute bottom-0 right-0 w-5.25 h-5.75 cursor-pointer"
          />
        </div>

        {/* Name & Email */}
        <div className="ml-5 mt-0.5">
          <h2 className="text-[15px] leading-4.75 font-medium text-[#1D2226] text-left capitalize">
            Marry Doe
          </h2>
          <p className="text-[14px] leading-4.75 text-[#1D2226] text-left capitalize mt-1">
            Marry@Gmail.Com
          </p>
        </div>
      </div>

      {/* Paragraph - 30px margin after Profile Card */}
      <div className="px-5 mt-7.5">
        <p className="w-84.25 h-15.75 text-[14px] leading-5.5 text-[#1D2226] text-left font-normal">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr. Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat. Sed Diam
        </p>
      </div>

      {/* First Dotted Line - 30px margin after Paragraph */}
      <div className="mt-7.5 mb-5">
        <DottedLine />
      </div>

      {/* Bottom Dotted Line (same style as first one, with bottom spacing) */}
      <div className="mt-auto mb-10">
        <DottedLine />
      </div>
    </div>
  );
};

export default Profile;