import { Outlet } from 'react-router-dom';
import HeaderComponent from './Header';
function App() {
  return (
    <div className="App">
      <HeaderComponent />
      <Outlet />
    </div>
  );
}

export default App;
