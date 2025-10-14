import { useEffect, useState } from "react";
import logoLogin from "../assets/logoLogin.png";
import { Button, Checkbox, Form, Input } from "antd";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import type { ValidateErrorEntity } from "rc-field-form/lib/interface";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import type { AccountI } from "../utils/type.util";
import { getAllAccount } from "../api/account.api";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const { data: users } = useAppSelector((state) => state.accounts);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getAllAccount());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/home");
    }
  }, [navigate]);

  const onFinish = (values: AccountI) => {
    const exist = users.find(
      (u) => u.email === values.email && u.password === values.password
    );
    setLoading(true);
    if (exist) {
      toast.success("Login success!", {
        autoClose: 1000,
        closeOnClick: true,
        draggable: true,
        position: "top-left",
      });

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, email, ...userWithoutSensitive } = exist;
      localStorage.setItem("token", JSON.stringify(userWithoutSensitive));

      setTimeout(() => {
        navigate("/home");
      }, 1200);
    } else {
      toast.error("Account not exist", {
        autoClose: 1000,
        closeOnClick: true,
        draggable: true,
        position: "top-left",
        onClose() {
          setLoading(false);
        },
      });
    }
  };

  const onFinishFailed = (errorInfo: ValidateErrorEntity<AccountI>) => {
    const allErrors = errorInfo.errorFields
      .map((err) => err.errors.join(", "))
      .join("\n");

    if (allErrors) {
      toast.error(
        <div>
          {allErrors.split("\n").map((msg, i) => (
            <div key={i}>{msg}</div>
          ))}
        </div>,
        {
          autoClose: 2500,
          position: "top-left",
        }
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <ToastContainer />
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-center mb-6">
            <img src={logoLogin} alt="logo" className="w-[189px] h-[44px]" />
          </div>

          <h2 className="text-center text-xl font-medium text-gray-800 mb-8">
            Please sign in
          </h2>

          <Form<AccountI>
            name="login"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            layout="vertical"
            requiredMark={false}
          >
            <Form.Item
              label={
                <span className="text-gray-600 font-medium">Email address</span>
              }
              name="email"
              rules={[{ required: true }, { type: "email" }]}
            >
              <Input
                size="large"
                placeholder="Enter your email"
                className="rounded"
              />
            </Form.Item>

            <Form.Item
              label={
                <span className="text-gray-600 font-medium">Password</span>
              }
              name="password"
              rules={[{ required: true }]}
            >
              <Input.Password
                size="large"
                placeholder="Enter your password"
                className="rounded"
              />
            </Form.Item>

            <Form.Item name="remember" valuePropName="checked">
              <Checkbox>
                <span className="text-gray-600">Remember me</span>
              </Checkbox>
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                className="w-full bg-blue-500 hover:bg-blue-600 border-none rounded font-medium"
                style={{ height: "44px" }}
                loading={loading}
                disabled={loading}
              >
                Sign in
              </Button>
            </Form.Item>

            <div className="text-center text-sm text-gray-600">
              Don't have an account,{" "}
              <button
                onClick={() => navigate("/register")}
                className="text-blue-500 hover:text-blue-600 font-medium cursor-pointer"
              >
                click here!
              </button>
            </div>
          </Form>

          <div className="text-center text-xs text-gray-400 mt-8">
            © 2025 - ByDangToan
          </div>
        </div>
      </div>
    </div>
  );
}
