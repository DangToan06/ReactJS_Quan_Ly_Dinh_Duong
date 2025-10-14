import logoLogin from "../assets/logoLogin.png";
import { Button, Form, Input } from "antd";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import type { ValidateErrorEntity } from "rc-field-form/lib/interface";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import { createAccount, getAllAccount } from "../api/account.api";
import type { AccountI } from "../utils/type.util";

export default function Register() {
  const { data: users } = useAppSelector((state) => state.accounts);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getAllAccount());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onFinish = (value: AccountI) => {
    const {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      confirmPassword,
      ...user
    }: { confirmPassword?: string } & AccountI = value;
    const newUser = { ...user, favorite: [] };
    const exist = users.find((u) => u.email === newUser.email);
    setLoading(true);
    if (exist?.email) {
      toast.error("Account exist!", {
        autoClose: 1000,
        closeOnClick: true,
        draggable: true,
        position: "top-left",
        onClose() {
          setLoading(false);
        },
      });
    } else {
      toast.success("Register success!", {
        autoClose: 1000,
        closeOnClick: true,
        draggable: true,
        position: "top-left",
      });
      dispatch(createAccount(newUser));
      setTimeout(() => {
        navigate("/login");
      }, 1200);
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
            <div className="flex items-center">
              <img src={logoLogin} alt="logo" className="w-[189px] h-[44px]" />
            </div>
          </div>

          <h2 className="text-center text-xl font-medium text-gray-800 mb-8">
            Please sign up
          </h2>

          <Form
            name="login"
            initialValues={{ remember: true }}
            onFinish={(newUser) => onFinish(newUser)}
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
                <span className="text-gray-600 font-medium">Username</span>
              }
              name="userName"
              rules={[{ required: true }]}
            >
              <Input
                size="large"
                placeholder="Enter your username"
                className="rounded"
              />
            </Form.Item>

            <Form.Item
              label={
                <span className="text-gray-600 font-medium">Password</span>
              }
              name="password"
              rules={[
                {
                  required: true,
                  pattern:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message:
                    "Password must have at least 8 characters, including uppercase, lowercase, number, and special character",
                },
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Enter your password"
                className="rounded"
              />
            </Form.Item>
            <Form.Item
              label={
                <span className="text-gray-600 font-medium">
                  Confirm password
                </span>
              }
              name="confirmPassword"
              // đảm bảo khi field “password” thay đổi, thì “confirmPassword” sẽ tự động được kiểm tra lại.
              dependencies={["password"]}
              rules={[
                {
                  required: true,
                  message: "Please confirm your password",
                },

                ({ getFieldValue }) => ({
                  //hàm kiểm tra tùy chỉnh, nếu value trùng với password → hợp lệ; ngược lại → báo lỗi.
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      // là cách Ant Design hiển thị lỗi trong form.
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Passwords do not match! Please re-enter.")
                    );
                  },
                }),
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Confirm your password"
                className="rounded"
              />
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
                Sign up
              </Button>
            </Form.Item>

            <div className="text-center text-sm text-gray-600">
              Already have an account,{" "}
              <button
                onClick={() => navigate("/login")}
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
