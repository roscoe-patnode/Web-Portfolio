import Introduction from "./components/Introduction";
import NavigationBar from "./components/NavigationBar";
import Body from "./components/Body"
import CallToAct from "./components/CallToAct";
import Footer from "./components/Footer";
import Skills from "./components/Skills";


function App() {
  return (
    <>
      <NavigationBar />
      <div className="mx-auto lg:w-5xl">
        <Introduction/>
        <Skills/>
        <Body/>
        <CallToAct helpEmail={""}/>
      </div>
      <Footer/>
    </>
  );
}

export default App;