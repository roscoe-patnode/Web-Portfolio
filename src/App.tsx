import Introduction from "./components/Introduction";
import NavigationBar from "./components/NavigationBar";
import MobileNotice from "./components/MobileNotice";
import Body from "./components/Body"
import CallToAct from "./components/CallToAct";
import Footer from "./components/Footer";
import Skills from "./components/Skills";


function App() {
  return (
    <>
      <NavigationBar />
      <MobileNotice />
      <div className="mx-auto lg:w-6xl max-w-screen">
        <Introduction />
        <Skills />
        <Body />
        <CallToAct />
      </div>
      <Footer />
    </>
  );
}

export default App;