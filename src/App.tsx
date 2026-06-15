import { useState } from "react";

export default function App() {
  const [total, setTotal] = useState<number>(0);
  const [query, setQuery] = useState<string>("");

  function romanToInt(s: string): void {
    s = s.toUpperCase();
    let totalRoman: number = 0;
    const keyValuePair: Record<string, number> = {
      I: 1,
      V: 5,
      X: 10,
      L: 50,
      C: 100,
      D: 500,
      M: 1000,
    };

    for (let i = 0; i < s.length; i++) {
      if (!(s[i] in keyValuePair)) {
        alert("Please enter valid Roman Numerals");
        break;
      } else if (keyValuePair[s[i]] < keyValuePair[s[i + 1]]) {
        totalRoman -= keyValuePair[s[i]];
      } else {
        totalRoman += keyValuePair[s[i]];
      }
    }
    setQuery("");
    setTotal(totalRoman);
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          romanToInt(query);
        }}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>
      <h1>{total.toString()}</h1>
    </div>
  );
}
