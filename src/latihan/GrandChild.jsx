import React, { useState } from "react";
import GreatGrandChild from "./GreatGrandChild";

// Component GrandChild
function GrandChild(props) {
  return (
    <div className="p-10 bg-green-200">
      <p>Nilai count di GrandChild dari Child: {props.count}</p>
      <GreatGrandChild count={props.count} />
    </div>
  );
}

export default GrandChild;