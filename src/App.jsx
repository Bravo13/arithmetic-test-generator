import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Settings from './components/Settings';
import Sheet from './components/Sheet';
import generateExamples from './utils/generator';

export default function App() {
  const [config, setConfig] = useState({
    maxResult: 10,
    operations: 'add',
    numberFormat: 'digits',
    operationFormat: 'sign',
    count: 10,
    showHints: false
  });
  const [examples, setExamples] = useState([]);

  const handleGenerate = () => {
    setExamples(generateExamples(config));
  };

  return (
    <Container className="my-4">
      <Row>
        <Col md={4}>
          <Settings config={config} onChange={setConfig} onGenerate={handleGenerate} />
        </Col>
        <Col md={8}>
          <Sheet examples={examples} config={config} />
        </Col>
      </Row>
    </Container>
  );
}