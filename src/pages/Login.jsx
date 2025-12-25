// pages/Login.jsx
import Subheading from "../components/Subheading";
import Button from "../components/Button";
import Heading from "../components/Heading";
import Input from "../components/Input";
import FloatingMenu from "../components/FloatingMenu";

const Login = () => {
  return (
     <div className="flex items-start justify-center overflow-hidden">
       <FloatingMenu/>
      <div className="w-full max-w-93.75 px-5 pt-8 mx-auto">


        {/* Heading */}
         <Heading>
        Signin to your <br /> PopX account
      </Heading>

        {/* Sub text */}
        <Subheading>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </Subheading>

        {/* Inputs */}
        <div className="mt-6 flex flex-col gap-5">
          <Input
            label="Email Address"
            placeholder="Enter email address"
          />

          <Input
            label="Password"
            autoComplete="current-password"
            placeholder="Enter password"
            type="password"
          />
        </div>

        {/* Button */}
        <Button to="/signup" variant="disabled" className="mt-8 w-full">Login</Button>
      </div>
    </div>
  );
};

export default Login;
