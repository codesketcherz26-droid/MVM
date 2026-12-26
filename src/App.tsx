import {Routes,Route,Navigate} from 'react-router-dom';import Login from './Login';import Panel from './Panel';import {ToastProvider} from './toast';
export default function App(){return <ToastProvider><Routes><Route path="/" element={<Login/>}/><Route path="/:role" element={<Panel/>}/><Route path="*" element={<Navigate to="/"/>}/></Routes></ToastProvider>}
