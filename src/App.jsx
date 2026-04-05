import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import BalanceTrendChart from './components/BalanceTrendChart';
import ExpensesPieChart from './components/ExpensesPieChart';
import InsightsSection from './components/InsightsSection';
import TransactionsTable from './components/TransactionsTable';

function Dashboard() {
  return (
    <div className="layout">
      <Header />
      <main className="main-content">
        <SummaryCards />
        <div className="charts-row">
          <BalanceTrendChart />
          <ExpensesPieChart />
        </div>
        <InsightsSection />
        <TransactionsTable />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}
