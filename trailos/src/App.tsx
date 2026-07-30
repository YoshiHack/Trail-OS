import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home/Home";
import Vehicle from "./pages/Vehicle/Vehicle";
import Cluster from "./pages/Cluster/Cluster";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="placeholder-page">
      <p className="page-eyebrow">TRAILOS SYSTEM</p>
      <h1>{title}</h1>
      <p>This page is ready for development.</p>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/vehicle" element={<Vehicle />} />

          <Route path="/cluster" element={<Cluster />} />

          <Route
            path="/audio"
            element={<PlaceholderPage title="Audio" />}
          />

          <Route
            path="/carplay"
            element={<PlaceholderPage title="Apple CarPlay" />}
          />

          <Route
            path="/android-auto"
            element={<PlaceholderPage title="Android Auto" />}
          />

          <Route
            path="/cameras"
            element={<PlaceholderPage title="Cameras" />}
          />

          <Route
            path="/off-road"
            element={<PlaceholderPage title="Off-Road" />}
          />

          <Route
            path="/maintenance"
            element={<PlaceholderPage title="Maintenance" />}
          />

          <Route
            path="/settings"
            element={<PlaceholderPage title="Settings" />}
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}