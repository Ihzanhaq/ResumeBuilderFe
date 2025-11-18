import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ResumeGenerator from "./pages/ResumeGenerator";
import History from "./pages/History";
import Form from "./pages/Form";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PNF from "./pages/PNF";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" Component={Home} />
        <Route path="/resumeBuilder" Component={ResumeGenerator} />
        <Route path="/history" Component={History} />
        <Route path="/form" Component={Form} />
        <Route path="/*" Component={PNF}/>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
