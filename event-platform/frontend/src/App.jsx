import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreateEvent from './pages/CreateEvent';
import EditEvent from './pages/EditEvent';
function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/create" element={<CreateEvent />} />
<Route path="/edit/:id" element={<EditEvent />} />
</Routes>
</BrowserRouter>
);
}
export default App;