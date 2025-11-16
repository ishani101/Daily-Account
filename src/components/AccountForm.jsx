import React from "react";
import { Input, Button, Form } from "antd";

const AccountForm = ({ addAccount }) => {
  const [form] = Form.useForm();

  const handleSubmit = (values) => {
    addAccount(values.name);
    form.resetFields();
  };

  return (
    <Form form={form} onFinish={handleSubmit} layout="inline">
      <Form.Item name="name" rules={[{ required: true, message: "🔹 એકાઉન્ટ નામ દાખલ કરો" }]}>
        <Input placeholder="🔤 એકાઉન્ટ નામ" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit">➕ એકાઉન્ટ ઉમેરો</Button>
      </Form.Item>
    </Form>
  );
};

export default AccountForm;
