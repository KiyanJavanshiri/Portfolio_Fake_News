import React, { type ReactNode } from "react";

const Container = ({ children }: { children: ReactNode }) => {
  return <div className="mx-auto px-4 max-w-[1352px]">{children}</div>;
};

export default Container;
