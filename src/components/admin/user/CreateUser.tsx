import { createUserAPI } from "@/services/api";
import { App, Modal, Form, Input } from "antd";
import { FormProps } from "antd/lib";
import { useState } from "react";

interface IProps {
  openCreateUser: boolean;
  setOpenCreateUser: (v: boolean) => void;
  refreshTable: () => void;
}

type FieldType = {
  fullName: string;
  email: string;
  password: string;
  phone: string;
};

const CreateUser = (props: IProps) => {
  const { openCreateUser, setOpenCreateUser, refreshTable } = props;
  const [loading, setLoading] = useState<boolean>(false);
  const { message, notification } = App.useApp();
  const [form] = Form.useForm();
  const onFinish: FormProps<FieldType>["onFinish"] = async (values) => {
    setLoading(true);
    const { fullName, password, email, phone } = values;
    const res = await createUserAPI(fullName, password, email, phone);
    if (res.data) {
      message.success("Tạo mới người dùng thành công");
      form.resetFields();
      refreshTable();
      setOpenCreateUser(false);
    } else {
      notification.error({
        message: "Có lỗi xảy ra",
        description: res.message,
      });
    }
    setLoading(false);
  };

  return (
    <>
      <Modal
        title="Basic Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={openCreateUser}
        onOk={() => {
          form.submit();
        }}
        onCancel={() => {
          setOpenCreateUser(false);
          form.resetFields();
        }}
        okText={"Tạo mới"}
        cancelText={"Huỷ"}
        confirmLoading={loading}
      >
        <Form
          form={form}
          name="basic"
          layout="vertical"
          style={{ maxWidth: 600 }}
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item<FieldType>
            label="Họ và tên"
            name="fullName"
            rules={[{ required: true, message: "Please input your username!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item<FieldType>
            label="Mật khẩu"
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item<FieldType>
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please input your email!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item<FieldType>
            label="Số điện thoại"
            name="phone"
            rules={[
              { required: true, message: "Please input your phone number!" },
            ]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default CreateUser;
