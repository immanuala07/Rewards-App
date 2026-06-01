import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CustomersDashboard from './components/CustomersDashboard';
import MonthlyBreakdown from './components/MonthlyBreakdown';
import TransactionDetails from './components/TransactionDetails';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomersDashboard />} />
        <Route path="/customer/:id" element={<MonthlyBreakdown />} />
        <Route path="/customer/:id/:month" element={<TransactionDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
