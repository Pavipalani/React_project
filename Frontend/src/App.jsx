import './App.css'
// import React,{Component} from 'react';
// import ContentProps from '../src/components/PropsContent';
// import ClickCount from './components/Count';
// // import Events from './components/Eventexp';
// import Cloth from './components/Cloth';
// import Check from './components/Check';
// import New_Change from './components/Change';
// import Auth from './components/AuthDashboard';

import React,{useState} from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
function App() {
  const [showLogin,setshowlogin] = useState(true);
  return (
    <>
   {/* <ContentProps />
   <ClickCount />
  
   <Cloth Title="Denim" content="3000" content_2="Levis"/>
    <Cloth Title="Denim" content="3000" content_2="Levis"/>

   <Cloth Title="Denim" content="3000" content_2="Levis"/>
   <Cloth  Title="Shorts"/>
   <Check/>
   <New_Change />
   <hr />
   <Auth /> */}
   {showLogin ? (
    <Login switchToSignup={()=> setshowlogin(false)} />
   ): (
    <Signup switchToLogin={()=> setshowlogin(true)}/>
   )}
</>
  );
}

// class App extends React.Component{
//   render(){

//   }
// }

export default App;
