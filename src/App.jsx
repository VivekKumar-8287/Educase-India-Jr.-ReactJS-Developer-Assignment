import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import MobileFrame from "./components/MobileFrame";

const Landing = lazy(() => import("./pages/Landing"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const Profile = lazy(() => import("./pages/Profile"));

function App() {
  return (
    <BrowserRouter>
      <MobileFrame>
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center">
              <span className="text-sm text-gray-500">Loading...</span>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Suspense>
      </MobileFrame>
    </BrowserRouter>
  );
}

export default App;
