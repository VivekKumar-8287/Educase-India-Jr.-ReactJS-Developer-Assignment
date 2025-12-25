import Input from "../components/Input";
import Button from "../components/Button";
import FloatingMenu from "../components/FloatingMenu";

const Signup = () => {
  return (
    <div className="h-full flex flex-col px-5 pt-8 pb-6">
       <FloatingMenu/>
      {/* Heading */}
      <h2 className="text-[20px] font-medium text-[#1D2226] leading-7 mb-6">
        Create your <br /> PopX account
      </h2>

      {/* Form */}
      <div className="flex flex-col gap-5">
        <Input
          label="Full Name"
          required
          placeholder="Marry Doe"
        />

        <Input
          label="Phone number"
          required
          placeholder="Marry Doe"
        />

        <Input
          label="Email address"
          required
          placeholder="Marry Doe"
        />

        <Input
          label="Password"
          required
          type="password"
          placeholder="Marry Doe"
        />

        <Input
          label="Company name"
          placeholder="Marry Doe"
        />

        {/* Agency Radio */}
        <div className="mt-1">
          <p className="text-[13px] font-medium mb-2">
            Are you an Agency?<span className="text-red-500">*</span>
          </p>

          <div className="flex gap-6 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="agency"
                defaultChecked
              />
              Yes
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="agency"
              />
              No
            </label>
          </div>
        </div>
      </div>

      {/* Button pinned bottom */}
      <div className="mt-auto pt-6">
        <Button className="bg-[#6C25FF] text-white">
          Create Account
        </Button>
      </div>
    </div>
  );
};

export default Signup;
