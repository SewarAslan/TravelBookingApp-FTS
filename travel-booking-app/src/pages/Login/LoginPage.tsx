import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { loginUser } from "../../api/auth";
import InputField from "../../components/UI/InputField";
import styles from "./LoginPage.module.css";

const LoginPage = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      userName: "",
      password: "",
    },
    validationSchema: Yup.object({
      userName: Yup.string().required("Username is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      try {
        const response = await loginUser(values);
        localStorage.setItem("token", response.token);
        localStorage.setItem("userType", response.userType);

        navigate(response.userType === "Admin" ? "/admin" : "/home");
      } catch (error) {
        setErrors({ password: "Invalid credentials" });
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className={styles.container}>
      <form onSubmit={formik.handleSubmit} className={styles.form}>
        <h2>Welcome Back</h2>
        <p>Please enter your credentials to continue</p>

        <InputField
          label="Username"
          name="userName"
          type="text"
          placeholder="Enter your username"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.userName}
          error={formik.touched.userName ? formik.errors.userName : undefined}
        />

        <InputField
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.password}
          error={formik.touched.password ? formik.errors.password : undefined}
        />

        <button type="submit" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
