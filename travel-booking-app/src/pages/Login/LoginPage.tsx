import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { login } from "../../api/auth";
import styles from "./LoginPage.module.css";

const LoginPage = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    onSubmit: async (values) => {
      try {
        const data = await login(values);
        localStorage.setItem("token", data.token);
        localStorage.setItem("userType", data.userType);

        if (data.userType === "Admin") navigate("/admin");
        else navigate("/home");
      } catch (err) {
        alert("Login failed");
      }
    },
  });

  return (
    <div className={styles.loginContainer}>
      <form onSubmit={formik.handleSubmit} className={styles.loginForm}>
        <input
          name="username"
          placeholder="Username"
          value={formik.values.username}
          onChange={formik.handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={formik.values.password}
          onChange={formik.handleChange}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginPage;
