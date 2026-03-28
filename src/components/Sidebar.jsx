import Profile from './Profile';
import Accordion from './Accordion';
import Interests from './Interests';
import AlertBox from './AlertBox';

export default function Sidebar() {
  return (
    <div className="w3-col m3">
      {/* Profile */}
      <Profile />
      <br />

      {/* Accordion */}
      <Accordion />
      <br />

      {/* Interests */}
      <Interests />
      <br />

      {/* Alert Box */}
      <AlertBox />
    </div>
  );
}
