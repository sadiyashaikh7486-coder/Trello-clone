import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import Store from "./Redux/Store";
import { Provider } from "react-redux";

// Third-party styles for date picking and UI resets
import 'react-date-range/dist/styles.css'; // main css file
import 'react-date-range/dist/theme/default.css'; // theme css file
import '@atlaskit/css-reset';

// Custom CSS files
import './Components/Modals/EditCardModal/Popovers/Date/DateRange.css';
import './index.css';

ReactDOM.render(
  <React.StrictMode>
    <Provider store={Store}>
      <App />
    </Provider>
  </React.StrictMode>,
  document.getElementById('root')
);