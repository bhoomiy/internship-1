import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function Quote() {
  const [quote, setQuote] = useState("");

  const fetchQuote = async (category) => {
  try {
    const res = await axios.get(
      `http://localhost:5000/quotes/${category}`
    );
    console.log(res.data); // important
    setQuote(res.data.quote);
  } catch (err) {
    console.error(err);
    setQuote("Backend not reachable");
  }
};


  return (
    <div className="container">
      <h1>Quote Generator by Bhoomi</h1>

      <div className="btn-box">
        <button onClick={() => fetchQuote("coding")}>Coding Quotes</button>
        <button onClick={() => fetchQuote("happy")}>Happy Quotes</button>
        <button onClick={() => fetchQuote("confidence")}>Confidence Quotes</button>
        <button onClick={() => fetchQuote("work")}>Work Quotes</button>
      </div>

      <div className="quote-box">
        <p>{quote}</p>
      </div>
    </div>
  );
}

export default Quote;