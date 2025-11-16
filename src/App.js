import React, { useState } from "react";
import { Layout, Typography, Row, Col, Divider, DatePicker } from "antd";
import AccountForm from "./components/AccountForm";
import AccountList from "./components/AccountList";
import dayjs from "dayjs";

const { Header, Content } = Layout;
const { Title } = Typography;

const App = () => {
  const [accounts, setAccounts] = useState([]);
  const [selectedDate, setSelectedDate] = useState(dayjs().format("DD-MM-YYYY"));

  const addAccount = (name) => {
    const newAccount = {
      name,
      transactions: [],
    };
    setAccounts([...accounts, newAccount]);
  };

  const updateAmount = (name, type, value, date) => {
    setAccounts((prev) =>
      prev.map((acc) =>
        acc.name === name
          ? {
              ...acc,
              transactions: [
                ...acc.transactions,
                { type, value, date: dayjs(date).format("DD-MM-YYYY") },
              ],
            }
          : acc
      )
    );
  };

  return (
    <Layout style={{ padding: "20px", minHeight: "100vh" }}>
      <Header style={{ color: "white", fontSize: "20px" }}>💰 એકાઉન્ટ મેનેજર</Header>
      <Content style={{ padding: "20px" }}>
        <Row justify="center">
          <Col span={12}>
            <Title level={3}>➕ એકાઉન્ટ બનાવો</Title>
            <AccountForm addAccount={addAccount} />
          </Col>
        </Row>
        <Divider />
        <Row justify="center">
          <Col span={12}>
            <Title level={4}>📅 તારીખ પસંદ કરો</Title>
            <DatePicker
              onChange={(date) => setSelectedDate(dayjs(date).format("DD-MM-YYYY"))}
              format="DD-MM-YYYY"
            />
          </Col>
        </Row>
        <Divider />
        <Row>
          <Col span={12}>
            <AccountList accounts={accounts} updateAmount={updateAmount} type="borrowingAmount" title="💸 ઋણ એકાઉન્ટ" selectedDate={selectedDate} />
          </Col>
          <Col span={12}>
            <AccountList accounts={accounts} updateAmount={updateAmount} type="depositAmount" title="🏦 જમા એકાઉન્ટ" selectedDate={selectedDate} />
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default App;
