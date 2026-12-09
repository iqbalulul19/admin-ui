import React, { useState } from "react";
import GrandChild from "./GrandChild.jsx"; 

// Component Child
function Child(props) {
  return (
    <div className="p-10 bg-blue-200">
      <p>Nilai count di Child dari Parent: {props.count}</p> 
      <GrandChild count={props.count} />
    </div>
  );
}

export default Child;