import { useState } from "react";
import { Link } from "react-router-dom";

const MailboxList = ({ mailboxes }) => {
 

  return (
    <>
      <h2>Mailboxes</h2>
      <div style={{ display: "flex", gap: "20px" }}>
  {mailboxes.map((currentMailbox) => (
    <Link
      key={currentMailbox._id}
      to={`/mailboxes/${currentMailbox._id}`}
      style={{ textDecoration: "none" }}
    >
      <div
        style={{
          width: "80px",
          height: "80px",
          border: "2px solid black",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {currentMailbox._id}
      </div>
    </Link>
  ))}
</div>
    </>
  );
};

export default MailboxList;
