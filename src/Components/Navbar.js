function Navbar({ user, setUser }) {
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <div className="navbar">
      👤 {user}
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;