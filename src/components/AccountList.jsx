import React from "react";
import { Card, Input, Row, Col, Typography } from "antd";

const { Title, Text } = Typography;

const AccountList = ({ accounts, updateAmount, type, title, selectedDate }) => {
  return (
    <Card title={title} style={{ marginBottom: "20px" }}>
      {accounts.length === 0 ? (
        <Text>❌ કોઈ એકાઉન્ટ ઉપલબ્ધ નથી</Text>
      ) : (
        accounts.map((acc) => {
          const filteredTransactions = acc.transactions.filter(
            (txn) => txn.date === selectedDate && txn.type === type
          );
          const totalAmount = filteredTransactions.reduce((sum, txn) => sum + txn.value, 0);

          return (
            <Row key={acc.name} gutter={16} style={{ marginBottom: "10px" }}>
              <Col span={6}>
                <Title level={5}>{acc.name}</Title>
              </Col>
              <Col span={6}>
                <Input
                  type="number"
                  placeholder="💰 ડેબિટ"
                  onChange={(e) => updateAmount(acc.name, type, parseFloat(e.target.value) || 0, selectedDate)}
                />
              </Col>
              <Col span={6}>
                <Input
                  type="number"
                  placeholder="💵 ક્રેડિટ"
                  onChange={(e) => updateAmount(acc.name, type, -Math.abs(parseFloat(e.target.value) || 0), selectedDate)}
                />
              </Col>
              <Col span={6}>
                <Text strong>📊 કુલ: {totalAmount}</Text>
              </Col>
            </Row>
          );
        })
      )}
    </Card>
  );
};

export default AccountList;
