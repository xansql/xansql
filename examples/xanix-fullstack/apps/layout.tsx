import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return <div style={{ maxWidth: 820, margin: "40px auto", fontFamily: "sans-serif" }}>{children}</div>;
};

export default Layout;
