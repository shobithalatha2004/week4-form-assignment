import React, { useState } from "react";
import Form from "./Form";
import Preview from "./Preview";

function App() {
  const [data, setData] = useState(null);

  return (
    <div>
      {data ? (
        <Preview data={data} goBack={() => setData(null)} />
      ) : (
        <Form sendData={setData} />
      )}
    </div>
  );
}

export default App;