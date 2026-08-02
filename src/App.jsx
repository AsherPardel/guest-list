import { useState, useEffect } from "react";
const COHORT = "/2603-FTB-CT-WEB-PT";
const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const RESOURCE = "/guests";
const API = `${BASE}${COHORT}${RESOURCE}`;
//import { GUESTS } from "./guest-list";
//
//
async function fetchGuests() {
  const response = await fetch(API);
  const result = await response.json();
  return result.data;
}

async function fetchGuest(id) {
  const response = await fetch(`${API}/${id}`);
  const result = await response.json();
  return result.data;
}

export default function App() {
  const [selected, setSelected] = useState();
  const [guests, setGuests] = useState([]);

  useEffect(() => {
    fetchGuests()
      .then(setGuests)
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="everything">
      <h1>Guest List</h1>
      {selected ? (
        <div>
          <div className="tableContents">
            <h3>Name</h3>
            <h3>Email</h3>
            <h3>Phone</h3>
            <h3>Bio</h3>
            <h3>Job</h3>
          </div>
          <div className="guest">
            <p>{selected.name}</p>
            <p>{selected.email}</p>
            <p>{selected.phone}</p>
            <p>{selected.bio}</p>
            <p>{selected.job}</p>
          </div>
          <button onClick={() => setSelected(undefined)}>Back</button>
        </div>
      ) : (
        <div className="sections">
          <div className="tableContents">
            <h3>Name</h3>
            <h3>Email</h3>
            <h3>Phone</h3>
          </div>
          {guests.map((guest) => (
            <div
              className="guest"
              key={guest.id}
              onClick={async () => {
                const guestDetails = await fetchGuest(guest.id);
                setSelected(guestDetails);
              }}
            >
              <p>{guest.name}</p>
              <p>{guest.email}</p>
              <p>{guest.phone}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
