// src/components/Settings.jsx
import React from 'react';
import { Form, Button } from 'react-bootstrap';

export default function Settings({ config, onChange, onGenerate }) {
  const handleChange = (field) => (e) => {
    const value = e.target.type === 'number'
      ? parseInt(e.target.value, 10)
      : e.target.value;
    onChange({ ...config, [field]: value });
  };

  return (
    <Form>
      {/* 1. Складність (максимум результату) */}
      <Form.Group className="mb-3">
        <Form.Label>Складність (максимум результату)</Form.Label>
        <Form.Select
          value={config.maxResult}
          onChange={handleChange('maxResult')}
        >
          <option value={10}>до 10</option>
          <option value={20}>до 20</option>
          <option value={50}>до 50</option>
          <option value={100}>до 100</option>
        </Form.Select>
      </Form.Group>

      {/* 2. Види арифметичних дій */}
      <Form.Group className="mb-3">
        <Form.Label>Види дій</Form.Label>
        <div>
          <Form.Check
            inline
            type="radio"
            label="Додавання"
            name="operations"
            value="add"
            checked={config.operations === 'add'}
            onChange={handleChange('operations')}
          />
          <Form.Check
            inline
            type="radio"
            label="Віднімання"
            name="operations"
            value="sub"
            checked={config.operations === 'sub'}
            onChange={handleChange('operations')}
          />
          <Form.Check
            inline
            type="radio"
            label="Змішане"
            name="operations"
            value="mixed"
            checked={config.operations === 'mixed'}
            onChange={handleChange('operations')}
          />
        </div>
      </Form.Group>

      {/* 3. Тип написання чисел */}
      <Form.Group className="mb-3">
        <Form.Label>Формат чисел</Form.Label>
        <div>
          <Form.Check
            inline
            type="radio"
            label="Цифри"
            name="numberFormat"
            value="digits"
            checked={config.numberFormat === 'digits'}
            onChange={handleChange('numberFormat')}
          />
          <Form.Check
            inline
            type="radio"
            label="English words"
            name="numberFormat"
            value="en"
            checked={config.numberFormat === 'en'}
            onChange={handleChange('numberFormat')}
          />
          <Form.Check
            inline
            type="radio"
            label="Українською"
            name="numberFormat"
            value="uk"
            checked={config.numberFormat === 'uk'}
            onChange={handleChange('numberFormat')}
          />
        </div>
      </Form.Group>

      {/* 4. Тип написання операцій */}
      <Form.Group className="mb-3">
        <Form.Label>Формат операцій</Form.Label>
        <div>
          <Form.Check
            inline
            type="radio"
            label="Знаки"
            name="operationFormat"
            value="sign"
            checked={config.operationFormat === 'sign'}
            onChange={handleChange('operationFormat')}
          />
          <Form.Check
            inline
            type="radio"
            label="English words"
            name="operationFormat"
            value="en"
            checked={config.operationFormat === 'en'}
            onChange={handleChange('operationFormat')}
          />
          <Form.Check
            inline
            type="radio"
            label="Українською"
            name="operationFormat"
            value="uk"
            checked={config.operationFormat === 'uk'}
            onChange={handleChange('operationFormat')}
          />
        </div>
      </Form.Group>

      {/* 5. Кількість прикладів */}
      <Form.Group className="mb-3">
        <Form.Label>Кількість прикладів</Form.Label>
        <Form.Select
          value={config.count}
          onChange={handleChange('count')}
        >
          <option value={20}>20</option>
          <option value={40}>40</option>
          <option value={80}>80</option>
          <option value={120}>120</option>
        </Form.Select>
      </Form.Group>

      {/* 6. Показувати підказки */}
      <Form.Group className="mb-3">
        <Form.Check
          type="switch"
          label="Показувати підказки"
          checked={config.showHints}
          onChange={(e) =>
            onChange({ ...config, showHints: e.target.checked })
          }
        />
      </Form.Group>

      <Button variant="primary" onClick={onGenerate}>
        Згенерувати
      </Button>
    </Form>
  );
}
