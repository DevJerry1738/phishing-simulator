import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './components/login/loginPage';
import Dashboard from './components/admin/dashboard/dashboard';
import CreateCampaign from './components/admin/campaigns/createCampaign';
import Users from './components/admin/users/users';
import Results from './components/admin/results/results';
import PhishingPage from './components/user/phishingPage/phishingPage';
import NotFound from './pages/notFound';
import ViewCampaigns from './components/admin/viewCampaigns/viewCampaigns';
import PrivateRoute from './components/auth/PrivateRoute';
import MainLayout from './components/layout/MainLayout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute roles={['Admin']}>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/campaigns/createCampaign"
          element={
            <PrivateRoute roles={['Admin']}>
              <MainLayout>
                <CreateCampaign />
              </MainLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <PrivateRoute roles={['Admin']}>
              <MainLayout>
                <Users />
              </MainLayout>
            </PrivateRoute>
          }
        />

        {/* Shared Routes */}
        <Route
          path="/admin/results"
          element={
            <PrivateRoute roles={['Admin', 'Analyst']}>
              <MainLayout>
                <Results />
              </MainLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/viewCampaigns"
          element={
            <PrivateRoute roles={['Admin', 'Viewer']}>
              <MainLayout>
                <ViewCampaigns />
              </MainLayout>
            </PrivateRoute>
          }
        />

        {/* User Landing */}
        <Route path="/user/phishingPage" element={<PhishingPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
