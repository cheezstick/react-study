import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/main.css';
import Effect from './components/effect/effect';
import Parents from './components/ref/Parents';
import Parent from './components/effectAndRef/Parent';
import App from './components/context/App';


const container = document.getElementById('react-app');

if (container) {
  createRoot(container).render(
    <StrictMode>
      {/* <Effect/> */}
      {/* <Parents/> */}
      {/* <Parent/> */}
      <App></App>
    </StrictMode>
  );
} else {
  console.warn('문서에 "#app" 요소가 존재하지 않습니다.');
}
