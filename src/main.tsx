import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource/instrument-serif/400-italic.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/shell.css';
import './styles/shared.css';
import './styles/home.css';
import './styles/projects.css';
import './styles/case.css';
import './styles/about.css';
import './styles/contact.css';
import './styles/styleguide.css';
import App from './App';

createRoot(document.getElementById('root')!).render(<App />);
