import { useState } from "react";
import { auth } from "./firebase";

 import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth";

function Login({ setUser }) {

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");



   const sendOTP = async () => {
  try {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {}
      );
    }

    const appVerifier = window.recaptchaVerifier;

    const confirmationResult = await signInWithPhoneNumber(
      auth,
      phone,
      appVerifier
    );

    window.confirmationResult = confirmationResult;

    alert("OTP Sent");
  } catch (error) {
    console.log(error);
    alert(error.code + " : " + error.message);
  }
};
    

    
  const verifyOTP = async () => {

    const result =
      await window.confirmationResult.confirm(otp);

    setUser(result.user);
  };


  const register = async () => {
  try {
    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    setUser(result.user);
  } catch (error) {
    alert(error.message);
  }
};

const loginWithEmail = async () => {
  try {
    const result = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    setUser(result.user);
  } catch (error) {
    alert(error.message);
  }
};

const googleLogin = async () => {
  try {
    const provider = new GoogleAuthProvider();

    const result = await signInWithPopup(
      auth,
      provider
    );

    setUser(result.user);
  } catch (error) {
    alert(error.message);
  }
};

  return (



      <div className="container">
      <div className="card">
      <h2>Login</h2>

      <input
        type="text"
        placeholder="+91XXXXXXXXXX"
        onChange={(e)=>setPhone(e.target.value)}
      />
 
 <button className="otp-btn" onClick={sendOTP}>
        Send OTP
      </button>

      <br/><br/>

      <input
        type="text"
        placeholder="OTP"
        onChange={(e)=>setOtp(e.target.value)}
      />
 

<button className="verify-btn" onClick={verifyOTP}>
        Verify OTP
      </button>

      <div id="recaptcha-container"></div>


      <h3>Email Authentication</h3>

<input
  type="email"
  placeholder="Enter Email"
  onChange={(e) => setEmail(e.target.value)}
/>

<br /><br />

<input
  type="password"
  placeholder="Enter Password"
  onChange={(e) => setPassword(e.target.value)}
/>

<br /><br />

 <button className="register-btn" onClick={register}>
  Register
</button>

 <button className="login-btn" onClick={loginWithEmail}>
  Login
</button>
 
 <button className="google-btn" onClick={googleLogin}>
  Google Login
</button>

<hr />
</div>
    </div>
  );
}

export default Login;