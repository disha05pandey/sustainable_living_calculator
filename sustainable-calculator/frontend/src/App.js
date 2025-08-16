import React, { useState } from 'react';
import CalculatorForm from './components/CalculatorForm';
import ResultDisplay from './components/ResultDisplay';
import './App.css';

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold mb-4 text-green-700">Sustainable Living Calculator</h1>
      <CalculatorForm setResult={setResult} />
      {result && <ResultDisplay result={result} />}
    </div>
  );
}

export default App;
