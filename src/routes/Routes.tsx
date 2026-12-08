import { Route, Routes } from 'react-router';
import App from '../App';
import ReactDebugging from '../pages/ReactDebugging/ReactDebugging';
import Training from '../pages/Training';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/training" element={<Training />} />
      <Route path="/react-debugging" element={<ReactDebugging />} />
    </Routes>
  );
};

export default AppRoutes;
