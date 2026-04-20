import React from "react";
import { NotebookPen } from "lucide-react";

function Header() {
  return (
    <header>
      <h1>
        <NotebookPen size={28} strokeWidth={1.5} />
        Note Stack
      </h1>
    </header>
  );
}

export default Header;
