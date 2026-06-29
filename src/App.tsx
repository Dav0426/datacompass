import { HashRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Overview from "./pages/Overview";
import NewMapping from "./pages/NewMapping";
import Result from "./pages/Result";
import Maps from "./pages/Maps";
import DataFlows from "./pages/DataFlows";
import Demos from "./pages/Demos";
import Insights from "./pages/Insights";
import ResponsibleData from "./pages/ResponsibleData";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="nouvelle" element={<NewMapping />} />
          <Route path="cartographies" element={<Maps />} />
          <Route path="flux" element={<DataFlows />} />
          <Route path="demos" element={<Demos />} />
          <Route path="insights" element={<Insights />} />
          <Route path="cartographie/:id" element={<Result />} />
          <Route path="responsable" element={<ResponsibleData />} />
          <Route path="parametres" element={<Settings />} />
          <Route path="*" element={<Overview />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
