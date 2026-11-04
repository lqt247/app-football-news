import { Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Home from '../pages/Home';
import News from '../pages/News';
import Fixtures from '../pages/Fixtures';
import Login from '../pages/Login';
import Register from '../pages/Register';

export default function Router() {
  return (
    <Routes>
      <Route path="/dang-nhap" element={<Login />} />
      <Route path="/dang-ky" element={<Register />} />

      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/tin-tuc" element={<News />} />
        <Route path="/lich-thi-dau" element={<Fixtures />} />
      </Route>
    </Routes>
  );
}
