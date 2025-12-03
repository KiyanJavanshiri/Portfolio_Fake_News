import React from "react";
import Header from "./compositions/Header";
import Footer from "./compositions/Footer";
import Container from "./layout/Container";
import RootRoutes from "@/router/index.tsx";
import "@/styles/styles.css";

function App() {
  return (
    <Container>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 pt-25 relative">
          <RootRoutes />
        </main>
        <Footer />
      </div>
    </Container>
  );
}

export default App;
