import React, { useState, useMemo } from 'react';

// --- Salary Calculation Constants ---
const DA_PERCENT = 0.3;
const HRA_PERCENT = 0.1;
const SPECIAL_ALLOWANCE = 1500;
const BONUS = 1500;

function SalaryCalculator() {
  // --- State Variables ---
  const [basicSalaryInput, setBasicSalaryInput] = useState('30000');
  const [basicSalary, setBasicSalary] = useState(30000);
  const [isCalculated, setIsCalculated] = useState(false);
  const [grade, setGrade] = useState(null);
  const [hasBonus, setHasBonus] = useState(false);

  // --- Derived Calculations ---
  const da = useMemo(() => basicSalary * DA_PERCENT, [basicSalary]);
  const hra = useMemo(() => basicSalary * HRA_PERCENT, [basicSalary]);
  const totalSalary = useMemo(
    () => basicSalary + da + hra + SPECIAL_ALLOWANCE,
    [basicSalary, da, hra]
  );
  const finalSalary = useMemo(
    () => totalSalary + (hasBonus ? BONUS : 0),
    [totalSalary, hasBonus]
  );

  // --- Handlers ---
  const handleInputChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setBasicSalaryInput(value);
  };

  const handleCalculateSalary = () => {
    const salary = parseInt(basicSalaryInput, 10);
    if (!isNaN(salary) && salary > 0) {
      setBasicSalary(salary);
      setIsCalculated(true);
      setGrade(null);
      setHasBonus(false);
    } else {
      alert("Please enter a valid basic salary.");
      setIsCalculated(false);
    }
  };

  const handleCheckGrade = () => {
    // Grading Logic based on the visual output where 43500 results in EXC
    if (totalSalary >= 43000) {
      setGrade('EXC');
    } else if (totalSalary >= 35000) {
      setGrade('Good');
    } else {
      setGrade('Fair');
    }
  };

  const handleCheckForBonus = () => {
    // Bonus Eligibility Logic
    if (grade === 'EXC') {
      setHasBonus(true);
    } else {
      setHasBonus(false);
      alert('You are not eligible for a bonus based on your current grade.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', width: '100%' }}> {/* Constrain width for centering */}
      
      {/* 1. Basic Salary Input and Calculation */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
        Enter you basic salary :
        <input
          type="text"
          value={basicSalaryInput}
          onChange={handleInputChange}
          style={{ width: '80px', margin: '0 5px' }}
        />
        <button onClick={handleCalculateSalary}>
          Calculate Total Salary
        </button>
      </div>

      {/* 2. Calculated Results */}
      {isCalculated && (
        <div style={{ marginTop: '10px' }}>
          {/* Displaying calculated values with aligned text for the plain look */}
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '5px', marginBottom: '10px' }}>
            <span>DA :</span><span>{da.toFixed(0)}</span>
            <span>HRA :</span><span>{hra.toFixed(0)}</span>
            <span>Special_allowance :</span><span>{SPECIAL_ALLOWANCE}</span>
            <span style={{ fontWeight: 'bold' }}>Total Salary :</span><span style={{ fontWeight: 'bold' }}>{totalSalary.toFixed(0)}</span>
          </div>
          
          {/* 3. Grade Check */}
          <button onClick={handleCheckGrade} style={{ display: 'block', marginTop: '10px', marginBottom: '10px' }}>
            Check Grade
          </button>

          {/* 4. Grade Result */}
          {grade && (
            <p>
              Your Grade is {grade}
            </p>
          )}

          {/* 5. Bonus Check */}
          {grade && (
            <button onClick={handleCheckForBonus} style={{ display: 'block', marginTop: '10px' }}>
              Check For Bonus
            </button>
          )}

          {/* 6. Bonus Result */}
          {hasBonus && (
            <p style={{ marginTop: '10px' }}>
              Your Bonus is {BONUS} and you will get salary of {finalSalary.toFixed(0)}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default SalaryCalculator;