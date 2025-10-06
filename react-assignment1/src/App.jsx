/*function App(){
  return <>hello world</>
};
export default App
*/

import H1 from "./assets/components/h1"
import H2 from "./assets/components/h2"
import P1 from "./assets/components/p1"
import Ul from "./assets/components/ul"
import SPAN from "./assets/components/span"
import Button from "./assets/components/button"
import Form from "./assets/components/form"






 /*const App = () => {
  return (
    <>
    <h1>hello world</h1>
    </>
  )
}

export default App
*/
const App = () => {
  return (
    <> 
    <H1 name = "Urfa" />
    <H2 tittle = "Software Engineer" />
    <P1 name = "Bangladesh Army International University of Science and Technology" />
    <Ul cgpa = "3.84" />
    <SPAN skill = "Front-End Development"/>
    <Form />
    <Button some ="Me"/>

    
    </>
  )
};

export default App; 


