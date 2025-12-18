import React from 'react'
import { AppContainer } from 'react-hot-loader'
import App from './App'

// Import ReactDOM - React 17.0.2 should have render
const ReactDOMModule = require('react-dom');

// Get ReactDOM - handle both CommonJS and ES6 module formats
const ReactDOM = ReactDOMModule.default || ReactDOMModule;

const render = Component => {
  if (!ReactDOM || !ReactDOM.render) {
    console.error('ReactDOM.render not found. Attempting workaround...');
    
    // Last resort: Try to use the render function directly if it exists
    const ReactDOMModule = require('react-dom');
    
    // Check if render is a separate export
    if (ReactDOMModule.render && typeof ReactDOMModule.render === 'function') {
      ReactDOMModule.render(
        <AppContainer>
          <Component />
        </AppContainer>,
        document.getElementById('app'),
      );
      console.log('Rendered using ReactDOMModule.render directly');
      return;
    }
    
    // Try default.render
    if (ReactDOMModule.default && ReactDOMModule.default.render) {
      ReactDOMModule.default.render(
        <AppContainer>
          <Component />
        </AppContainer>,
        document.getElementById('app'),
      );
      console.log('Rendered using ReactDOMModule.default.render');
      return;
    }
    
    console.error('All methods failed. ReactDOM structure:', {
      hasDefault: !!ReactDOMModule.default,
      hasRender: !!ReactDOMModule.render,
      keys: Object.keys(ReactDOMModule),
      defaultKeys: ReactDOMModule.default ? Object.keys(ReactDOMModule.default) : []
    });
    return;
  }
  
  try {
    ReactDOM.render(
      <AppContainer>
        <Component />
      </AppContainer>,
      document.getElementById('app'),
    )
    console.log('Component rendered successfully');
  } catch (error) {
    console.error('Error rendering component:', error);
  }
}

render(App)

// Webpack Hot Module Replacement API
if (module.hot) {
  module.hot.accept('./App', () => { render(App) })
}
