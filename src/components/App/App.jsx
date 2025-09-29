import { useState } from 'react';
import FileUpload from '../FileUpload/FileUpload';
import PhoneList from '../PhoneList/PhoneList';
import ComparisonMatrix from '../ComparisonMatrix/ComparisonMatrix';
import ExpertProtocol from '../ExpertProtocol/ExpertProtocol';
import './App.css';

const App = () => {
  const [phones, setPhones] = useState([]);
  const [matrix, setMatrix] = useState([]);
  const [protocol, setProtocol] = useState([]);

  const handleDataLoad = (data) => {
    setPhones(data);
    const n = data.length;
    setMatrix(generateInitialMatrix(n));
  };

  const handlePhoneReorder = (reorderedPhones, movedPhone, oldPosition, newPosition) => {
    const protocolEntry = `${movedPhone.phone} переміщений з позиції ${
      oldPosition + 1
    } на позицію ${newPosition + 1}`;
    setProtocol((prevProtocol) => [...prevProtocol, protocolEntry]);

    setPhones(reorderedPhones);
    setMatrix(matrixUpdate(reorderedPhones));
  };

  const matrixUpdate = (newPhones) => {
    const n = newPhones.length;
    const m = [];
    for (let i = 0; i < n; i++) {
      const row = [];
      for (let j = 0; j < n; j++) {
        if (i === j) row.push(0);
        else row.push(1);
      }
      m.push(row);
    }
    for (let i = 0; i < n; i++) {
      for (let k = i; k > 0; k--) {
        m[newPhones[i].id - 1][newPhones[k - 1].id - 1] = -1;
      }
    }
    return m;
  };

  const generateInitialMatrix = (n) => {
    const m = [];
    for (let i = 0; i < n; i++) {
      const row = [];
      for (let j = 0; j < n; j++) {
        if (i === j) row.push(0);
        else if (i < j) row.push(1);
        else row.push(-1);
      }
      m.push(row);
    }
    return m;
  };

  return (
    <div>
      {phones.length === 0 ? (
        <FileUpload onDataLoad={handleDataLoad} />
      ) : (
        <div className='content'>
          <PhoneList phones={phones} onPhoneReorder={handlePhoneReorder} />
          <ComparisonMatrix matrix={matrix} />
          <ExpertProtocol protocol={protocol} />
        </div>
      )}
    </div>
  );
};

export default App;
