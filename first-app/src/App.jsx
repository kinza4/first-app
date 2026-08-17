import React, { useState } from "react"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import "./App.css"
import Card from "./components/Card"
import { useEffect , useRef } from "react"
function App() {
  const [count,setCount] = useState(0)
  const [color, setColor] = useState(0)
  // useEffect(() => {
  //   alert("hey i will work on every render")
  //   },)
  
const a = useRef(0);
const BtnRef = useRef();
  useEffect(() => {
    alert("hey welcome to this page")
    },[])
    useEffect(() => {
      a.current =a.current+1;
     console.log(`rerendering.....${a.current}`);
     BtnRef.current.style.backgroundColor="red";
    }, [count])
//     useEffect(() => {
//  alert("color is updated")
// }, [color])
  
  return (
    <>
      <Navbar color={"navy blue"+color} first="Home" second="About" third="Contact" />

       <div className="value">The value of the counter is: &nbsp;{count}</div>
       <button ref={BtnRef} className="btn" onClick={()=>{
        setCount(count+1);
       }}>Increment</button>

      <Footer />
      <div className="cards">
        <Card title="kinza" desc="kinza is a girl" src="https://img.magnific.com/free-photo/image-icon-front-side-white-background_187299-40166.jpg?semt=ais_test_b&w=740&q=80" />
        <Card title="ifra" desc="kinza is a girl" src="https://img.magnific.com/free-photo/image-icon-front-side-white-background_187299-40166.jpg?semt=ais_test_b&w=740&q=80" />
        <Card title="dania" desc="kinza is a girl" src="https://img.magnific.com/free-photo/image-icon-front-side-white-background_187299-40166.jpg?semt=ais_test_b&w=740&q=80" />
        <Card title="saman" desc="kinza is a girl" src="https://img.magnific.com/free-photo/image-icon-front-side-white-background_187299-40166.jpg?semt=ais_test_b&w=740&q=80" />
        <Card title="zainab" desc="kinza is a girl" src="https://img.magnific.com/free-photo/image-icon-front-side-white-background_187299-40166.jpg?semt=ais_test_b&w=740&q=80" />
        <Card title="kinza" desc="kinza is a girl" src="https://img.magnific.com/free-photo/image-icon-front-side-white-background_187299-40166.jpg?semt=ais_test_b&w=740&q=80" />  <Card title="kinza" desc="kinza is a girl" src="https://img.magnific.com/free-photo/image-icon-front-side-white-background_187299-40166.jpg?semt=ais_test_b&w=740&q=80" />
          <Card title="kinza" desc="kinza is a girl" src="https://img.magnific.com/free-photo/image-icon-front-side-white-background_187299-40166.jpg?semt=ais_test_b&w=740&q=80"/>
            <Card title="kinza" desc="kinza is a girl" src="https://img.magnific.com/free-photo/image-icon-front-side-white-background_187299-40166.jpg?semt=ais_test_b&w=740&q=80"/>
              <Card title="kinza" desc="kinza is a girl" src="https://img.magnific.com/free-photo/image-icon-front-side-white-background_187299-40166.jpg?semt=ais_test_b&w=740&q=80"/>
      </div>
     

    </>
  )

}
export default App
