import React, { Component } from "react";

class ContactBook extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fname: "",
      lname: "",
      mobile: "",
      contacts: [],
      selected: null
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  addContact = () => {
    const { fname, lname, mobile, contacts } = this.state;
    if (!fname || !lname || !mobile) {
      alert("All fields required");
      return;
    }

    this.setState({
      contacts: [...contacts, { fname, lname, mobile }],
      fname: "",
      lname: "",
      mobile: ""
    });
  };

  render() {
    const { fname, lname, mobile, contacts, selected } = this.state;

    return (
      <div style={{ width: "420px", padding: "20px", fontFamily: "Arial" }}>
        <h2>Contact Book</h2>

        <input
          style={input}
          name="fname"
          placeholder="First Name"
          value={fname}
          onChange={this.handleChange}
        />

        <input
          style={input}
          name="lname"
          placeholder="Last Name"
          value={lname}
          onChange={this.handleChange}
        />

        <input
          style={input}
          name="mobile"
          placeholder="Contact Number"
          value={mobile}
          onChange={this.handleChange}
        />

        <button onClick={this.addContact}>Add</button>

        <hr />

        <ul>
          {contacts.map((c, i) => (
            <li key={i} style={{ marginBottom: "8px" }}>
              👉 {c.fname}
              <button onClick={() => this.setState({ selected: c })}>View</button>
              <button
                onClick={() =>
                  this.setState({
                    contacts: contacts.filter((_, idx) => idx !== i),
                    selected: null
                  })
                }
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {selected && (
          <div style={{ border: "1px solid black", padding: "15px" }}>
            <h3>Contact Details</h3>
            <p><b>First Name:</b> {selected.fname}</p>
            <p><b>Last Name:</b> {selected.lname}</p>
            <p><b>Contact Number:</b> {selected.mobile}</p>
          </div>
        )}
      </div>
    );
  }
}

const input = {
  display: "block",
  width: "100%",
  padding: "6px",
  marginBottom: "10px"
};

export default ContactBook;
