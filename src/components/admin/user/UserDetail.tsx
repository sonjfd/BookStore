import { Modal, Form, Input, Row, Col, Tag, Avatar } from "antd";

import dayjs from "dayjs";

interface IProps {
  openUserDetailModel: boolean;
  setOpenUserDetailModel: React.Dispatch<React.SetStateAction<boolean>>;
  selectedUser: IUserTable | null;
}

function UserDetail(props: IProps) {
  const { selectedUser, openUserDetailModel, setOpenUserDetailModel } = props;
  return (
    <Modal
      title="Xem chi tiết user"
      closable={{ "aria-label": "Custom Close Button" }}
      open={openUserDetailModel}
      onCancel={() => setOpenUserDetailModel(false)}
      footer={null}
      width={700}
    >
      <div style={{ textAlign: "center", marginBottom: "10px" }}>
        <Avatar
          style={{
            height: "100px",
            width: "100px",
          }}
          src={`${import.meta.env.VITE_BACKEND_URL}/images/avatar/${
            selectedUser?.avatar
          }`}
        ></Avatar>
      </div>

      <Form layout="vertical">
        <Row gutter={[16, 16]}>
          <Col span={8}>
            <Form.Item label="ID">
              <Input readOnly value={selectedUser?._id} />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item label="Tên hiển thị">
              <Input readOnly value={selectedUser?.fullName} />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item label="Email">
              <Input readOnly value={selectedUser?.email} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item label="Số điện thoại">
              <Input readOnly value={selectedUser?.phone} />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item label="Role">
              <Input
                readOnly
                prefix={
                  <Tag
                    color={selectedUser?.role === "ADMIN" ? "blue" : "green"}
                  >
                    {selectedUser?.role}
                  </Tag>
                }
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item label="Created At">
              <Input
                readOnly
                value={
                  selectedUser
                    ? dayjs(selectedUser.createdAt).format("DD-MM-YYYY")
                    : ""
                }
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item label="Updated At">
              <Input
                readOnly
                value={
                  selectedUser
                    ? dayjs(selectedUser.updatedAt).format("DD-MM-YYYY")
                    : ""
                }
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
}

export default UserDetail;
