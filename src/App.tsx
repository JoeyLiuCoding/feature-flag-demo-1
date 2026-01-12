import React from 'react';
import logo from './logo.svg';
import './App.css';
import { useFlags } from 'launchdarkly-react-client-sdk';

function App() {
  const { featureDemo001 } = useFlags();

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <div>
          <header style={{backgroundColor: featureDemo001? '#00844B' : '#373841'}}>
              <p>The FEATURE_DEMO_001 feature flag evaluates to <b>{featureDemo001 ? 'True' : 'False'}</b></p>
          </header>
        </div>
      </header>
    </div>
  );
}

export default App;
