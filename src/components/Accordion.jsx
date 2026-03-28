import { useState } from 'react';

export default function Accordion() {
  const [openedSections, setOpenedSections] = useState({});

  const toggleSection = (sectionId) => {
    setOpenedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  return (
    <div className="w3-card w3-round">
      <div className="w3-white">
        <button
          onClick={() => toggleSection('Demo1')}
          className={`w3-button w3-block w3-theme-l1 w3-left-align ${openedSections['Demo1'] ? 'w3-theme-d1' : ''}`}
        >
          <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i> My Groups
        </button>
        {openedSections['Demo1'] && (
          <div className="w3-container">
            <p>Some text..</p>
          </div>
        )}

        <button
          onClick={() => toggleSection('Demo2')}
          className={`w3-button w3-block w3-theme-l1 w3-left-align ${openedSections['Demo2'] ? 'w3-theme-d1' : ''}`}
        >
          <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i> My Events
        </button>
        {openedSections['Demo2'] && (
          <div className="w3-container">
            <p>Some other text..</p>
          </div>
        )}

        <button
          onClick={() => toggleSection('Demo3')}
          className={`w3-button w3-block w3-theme-l1 w3-left-align ${openedSections['Demo3'] ? 'w3-theme-d1' : ''}`}
        >
          <i className="fa fa-users fa-fw w3-margin-right"></i> My Photos
        </button>
        {openedSections['Demo3'] && (
          <div className="w3-container">
            <div className="w3-row-padding">
              <br />
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/lights.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Photo" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Photo" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/mountains.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Photo" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/forest.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Photo" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Photo" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/snow.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Photo" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
