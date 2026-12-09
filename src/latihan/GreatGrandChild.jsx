import React, { useState } from "react";

// Component GreatGrandChild
function GreatGrandChild(props) {
  return (
    <div className="p-10 bg-amber-200">
      <p>Nilai count di GreatGrandChild dari GrandChild: {props.count}</p>
    </div>
  );
}

export default GreatGrandChild;