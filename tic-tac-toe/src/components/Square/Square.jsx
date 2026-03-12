import React from "react";
import { useState } from "react";
import "../Square/square.css";

export default function Square(props) {
  return (
    <input
      type="button"
      className="square"
      onClick={props.onSquareClick}
      value={props.value}
    />
  );
}
