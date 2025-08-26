"use client";
import { Row, Col, Typography, Button } from "antd";

const { Title } = Typography;

export default function Page() {
  return (
    <div style={{ padding: "20px" }}>
      <Row gutter={[16, 16]} align="middle" justify="center">
        {/* Left Column */}
        <Col xs={24} md={12} style={{ textAlign: "center" }}>
          <Title level={2}>Welcome</Title>
        </Col>

        {/* Right Column */}
        <Col xs={24} md={12} style={{ textAlign: "center" }}>
          <Button type="primary">Click Me</Button>
        </Col>
      </Row>
    </div>
  );
}
