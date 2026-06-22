const Profile = () => {
  return (
    <div className="container my-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4">Perfil de usuario</h2>

      <div className="card p-4 shadow-sm">
        <p className="mb-3">
          <strong>Email:</strong> usuario@mammamia.com
        </p>
        <button className="btn btn-dark w-100">Cerrar sesión</button>
      </div>
    </div>
  );
};

export default Profile;
