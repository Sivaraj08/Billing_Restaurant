import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import Bot from './hai/hi';
// import Parent from './Props/Parent';
import Click from './click/Click';
// import List from './List/List.js';
// import List2 from './List/List2.js';
// import Paint from './styling/Paint.js';
// import Calendar from './Calender/Calender.js';
import Navigate from './Router/Navigation.js';
// import Withnav from './IT/Usernav';code 
// import Form from './Form/Form.js'
// import Links from './Linkto/Link.js';
// import Main from './Redux/Main.js';
// import store from './redux/Store.js';
import reportWebVitals from './reportWebVitals';
import { Provider } from 'react-redux';
// import Material from './Material/Material.js'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <List/>
    <Parent/>
    <Bot/> */}
    {/* <Click/>  */}
  {/* <List2/> */}
  {/* <Paint/> */}
  <Navigate/>
  {/* <Withnav/> */}
  {/* <Form/> */}
  {/* <Provider store={store}>
    <Main/>
  </Provider> */}
  {/* <Links/> */}
  {/* <Material /> */}
  {/* <Calendar/> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
     