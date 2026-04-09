import React, { useState } from 'react';
import Interests from './Interests';

function ProfileAlert() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="w3-container w3-display-container w3-round w3-theme-l4 w3-border w3-theme-border w3-margin-bottom w3-hide-small">
      <button
        onClick={() => setVisible(false)}
        className="w3-button w3-theme-l3 w3-display-topright"
      >
        <i className="fa fa-remove"></i>
      </button>
      <p><strong>Hey!</strong></p>
      <p>People are looking at your profile. Find out who.</p>
    </div>
  );
}

export default function LeftSidebar() {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="w3-col m3">

      {/* Profile */}
      <div className="w3-card w3-round w3-white">
        <div className="w3-container">
          <h4 className="w3-center">My Profile</h4>
          <p className="w3-center">
            <img
              src="https://www.w3schools.com/w3images/avatar3.png"
              className="w3-circle"
              style={{ height: "106px", width: "106px" }}
              alt="Avatar"
            />
          </p>
          <hr />
          <p><i className="fa fa-pencil fa-fw w3-margin-right w3-text-theme"></i> Designer, UI</p>
          <p><i className="fa fa-home fa-fw w3-margin-right w3-text-theme"></i> London, UK</p>
          <p><i className="fa fa-birthday-cake fa-fw w3-margin-right w3-text-theme"></i> April 1, 1988</p>
        </div>
      </div>

      <br />

      {/* Acordeón */}
      <div className="w3-card w3-round">
        <div className="w3-white">

          {/* My Groups */}
          <button
            onClick={() => toggleSection("groups")}
            className="w3-button w3-block w3-theme-l1 w3-left-align"
          >
            <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i> My Groups
          </button>
          {openSection === "groups" && (
            <div className="w3-container">
              <p>Some text..</p>
            </div>
          )}

          {/* My Events */}
          <button
            onClick={() => toggleSection("events")}
            className="w3-button w3-block w3-theme-l1 w3-left-align"
          >
            <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i> My Events
          </button>
          {openSection === "events" && (
            <div className="w3-container">
              <p>Some other text..</p>
            </div>
          )}

          {/* My Photos */}
          <button
            onClick={() => toggleSection("photos")}
            className="w3-button w3-block w3-theme-l1 w3-left-align"
          >
            <i className="fa fa-users fa-fw w3-margin-right"></i> My Photos
          </button>
          {openSection === "photos" && (
            <div className="w3-row-padding">
              <br />
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/lights.jpg" style={{ width: "100%" }} className="w3-margin-bottom" alt="lights" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: "100%" }} className="w3-margin-bottom" alt="nature" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/mountains.jpg" style={{ width: "100%" }} className="w3-margin-bottom" alt="mountains" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/forest.jpg" style={{ width: "100%" }} className="w3-margin-bottom" alt="forest" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: "100%" }} className="w3-margin-bottom" alt="nature" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/snow.jpg" style={{ width: "100%" }} className="w3-margin-bottom" alt="snow" />
              </div>
            </div>
          )}

        </div>
      </div>

      <br />

      {/* Interests — importado del componente que ya hiciste */}
      <Interests />

      {/* Alert */}
      <ProfileAlert />

    </div>
  );
}