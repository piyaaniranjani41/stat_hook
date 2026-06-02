import './App.css';
import Navbar from './navbar.js'
import textForm from './textform.js'
import { useState } from 'react';
import toggle from './toggle.js'
import PropTypes from 'prop-types';

function App() {

  const [mode, setMode] = useState('light');

  const toggleMode = () => {
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
    }
    else{
      setMode('light');
      document.body.style.backgroundColor = 'white';
    }
  }

  return (
    <>
      <Navbar title="Navbar" mode={mode} toggleMode={toggleMode}/>
      <textForm />
    </>
  );
}

export default App;