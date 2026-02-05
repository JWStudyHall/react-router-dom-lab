import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import MailboxDetails from "./MailboxDetails.jsx";
import MailboxForm from "./MailboxForm.jsx";
import MailboxList from "./MailboxList.jsx";
import NavBar from "./NavBar.jsx";
import "./App.css";

const initialState = [
  {
    _id: 1,
    boxSize: "Small",
    boxOwner: "Alex",
  },
];

function App() {
  const [mailboxes, setMailboxes] = useState(initialState);

  const addBox = (newMailboxData) => {
    newMailboxData._id = Date.now();
    setMailboxes((prevMailboxes) => {
      return [...prevMailboxes, newMailboxData];
    });
  };

  return (
    <>
      <NavBar />
      
      <Routes>
        <Route
          path="/"
          element={
            <main>
              <h1>Welcome to the Post Office</h1>
            </main>
          }
        />
        <Route
          path="/mailboxes"
          element={<MailboxList mailboxes={mailboxes} />}
        />
        <Route
          path="/new-mailbox"
          element={<MailboxForm addBox={addBox} />}
        />
        <Route
          path="/mailboxes/:mailboxId"
          element={<MailboxDetails mailboxes={mailboxes} />}
        />
        <Route
          path="*"
          element={
            <main>
              <h1>Whoops,something went wrong!</h1>
            </main>
          }
        />
      </Routes>
    </>
  );
}

export default App;
