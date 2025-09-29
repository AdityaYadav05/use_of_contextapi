import Child1 from "./components/child1";
import { subjectContext } from "./ContextApi/CreateContext";
import { useContext, useEffect } from "react";
import { useState} from "react";

function PrintContext({subject, setSubject}) {
  return <select
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          className="border-2 rounded-2xl p-2"
        >
          <option value="">Select</option>
          <option value="Maths">Math</option>
          <option value="Physics">Physics</option>
          <option value="Hindi">Hindi</option>
          <option value="S.st">S.st</option>
          <option value="Grammer">Grammer</option>
          <option value="Art">Art</option>
          <option value="Sanskrit">Sanskrit</option>
          <option value="Biology">Biology</option>
          <option value="Game">Game</option>
          <option value="Computer">Computer</option>
          <option value="Chemistry">Chemistry</option>
        </select>;
}

function App() {
  const [subject, setSubject] = useState("");

  return (
    <>
      <div className="bg-[aqua]">
        {/* <select
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          className="border-2 rounded-2xl p-2"
        >
          <option value="">Select</option>
          <option value="Maths">Math</option>
          <option value="Physics">Physics</option>
          <option value="Hindi">Hindi</option>
          <option value="S.st">S.st</option>
          <option value="Grammer">Grammer</option>
          <option value="Art">Art</option>
          <option value="Sanskrit">Sanskrit</option>
          <option value="Biology">Biology</option>
          <option value="Game">Game</option>
          <option value="Computer">Computer</option>
          <option value="Chemistry">Chemistry</option>
        </select> */}
        <button
          onClick={() => setSubject("")}
          className="border m-2 p-2 rounded-2xl "
        >
          delete
        </button>
        <h1 className="text-red-500 p-2 text-2xl">Select Subject</h1>
        <PrintContext subject={subject} setSubject={setSubject} />
    
      </div>
    </>
  );
}

export default App;
