import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);

  return (
    <div style={{ padding: 20 }}>
      <h2>Iniciar sesión</h2>
      <button onClick={login}>Entrar</button>
    </div>
  );
};

export default Login;
