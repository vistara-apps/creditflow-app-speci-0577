import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { Dashboard } from './pages/Dashboard';
import { Borrow } from './pages/Borrow';
import { Lend } from './pages/Lend';
import { CreditProvider } from './contexts/CreditContext';
import { LoanProvider } from './contexts/LoanContext';

function App() {
  return (
    <CreditProvider>
      <LoanProvider>
        <Router>
          <AppShell>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/borrow" element={<Borrow />} />
              <Route path="/lend" element={<Lend />} />
            </Routes>
          </AppShell>
        </Router>
      </LoanProvider>
    </CreditProvider>
  );
}

export default App;