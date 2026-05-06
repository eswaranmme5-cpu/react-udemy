import React from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';

import Navbar from './comonents/Navbar';
import Catagoriey from './comonents/catagories';
import Sale from './comonents/sale';
import Recomented from './comonents/recomented';
import Topic from './comonents/topic';
import Popular from './comonents/popular';

import Foot from './comonents/footerr';




const root = ReactDOM.createRoot(document.getElementById('root'));
root.render();




root.render(
      <div>
        <Navbar></Navbar>
        <Catagoriey></Catagoriey>
        <Sale></Sale>
        <Recomented></Recomented>
        <Topic></Topic>
        <Popular></Popular>
        <Foot></Foot>
        
      </div>
);