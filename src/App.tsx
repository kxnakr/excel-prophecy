import ExcelGrid from './ExcelGrid'
import './App.css'

function App() {
  const sampleData = [
    ['TEST 1', 'hello', '3', '85'],
    ['TEST2', '2-2', 'this is a test', 'excel example'],
  ];

  return (
    <ExcelGrid 
      initialData={sampleData}
      rows={25}
      columns={20}
    />
  )
}

export default App
