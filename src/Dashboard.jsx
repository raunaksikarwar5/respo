import { signOut } from "firebase/auth";
import { auth } from "./firebase";

function Dashboard({ user, setUser }) {

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <div className="dashboard">

      <div className="dashboard-card">
        <h1>Dashboard</h1>

        <h3>Welcome 👋</h3>

        <p>
          {user.displayName || user.email || user.phoneNumber}
        </p>

        <button onClick={logout}>
          Logout
        </button>
      </div>

    </div>
  );
}

export default Dashboard;