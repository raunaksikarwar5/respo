 import { auth } from "./firebase";
import { signOut } from "firebase/auth";

function Home({ user, setUser }) {

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <div className="home">

      <h1>Welcome</h1>

      <h2>{user.email}</h2>

      <button onClick={logout}>
        Logout
      </button>

    </div>
  );
}

export default Home;