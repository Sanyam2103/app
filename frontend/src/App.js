import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ProjectsPage from "./components/ProjectsPage";
import OverviewPage from "./components/OverviewPage";
import DataConnectorsPage from "./components/DataConnectorsPage";
import ModelStudioPage from "./components/ModelStudioPage";
import AIChatPage from "./components/AIChatPage";
import DeploymentPage from "./components/DeploymentPage";
import GovernancePage from "./components/GovernancePage";
import SettingsPage from "./components/SettingsPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/data-connectors" element={<DataConnectorsPage />} />
            <Route path="/model-studio" element={<ModelStudioPage />} />
            <Route path="/ai-chat" element={<AIChatPage />} />
            <Route path="/deployment" element={<DeploymentPage />} />
            <Route path="/governance" element={<GovernancePage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
