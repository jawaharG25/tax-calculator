import SalaryCalculator from './SalaryCalculator';

function App() {
  return (
    // We add flexbox styles to the root div to center its content horizontally
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      padding: '20px',
      width: '100%', // Ensure it spans the whole width
      boxSizing: 'border-box' 
    }}>
      <SalaryCalculator />
    </div>
  );
}

export default App;