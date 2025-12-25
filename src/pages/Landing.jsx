import Button from "../components/Button";
import FloatingMenu from "../components/FloatingMenu";
import Heading from "../components/Heading";
import Subheading from "../components/Subheading";

const Landing = () => {
  return (
    <div className="h-full flex flex-col justify-end px-6 pb-12">
      <FloatingMenu/>
 
      {/* Text Section */}
      <div className="mb-8">
        
        <Heading>
          Welcome to PopX
        </Heading>
           {/* Sub text */}
        <Subheading>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </Subheading>
       
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-4">
        <Button to="/signup" variant="primary"> Create Account</Button>
        <Button  to="/login" variant="secondary">Already Registered? Login</Button>
      </div>
   
    </div>
  );
};

export default Landing;
