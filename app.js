import "./App.css";

import college1 from "./images/image ep1.jpg";
import college2 from "./images/image ep2.jpg";
import myphoto from "./images/imageml.jpg";

function App() {
  return (
    <div className="container">

      {/* ======== HEADER ======== */}

      <div className="topHeader">

        <div className="logoBox">
          <img src={college1} alt="College" className="collegeLogo" />
        </div>

        <div className="collegeDetails">

          <h1>EAST POINT COLLEGE OF ENGINEERING AND TECHNOLOGY</h1>

          <h3>Department of Computer Science and Engineering</h3>

          <p>Jnana Prabha Campus</p>

          <p>Virgo Nagar Post</p>

          <p>Avalahalli</p>

          <p>Bengaluru - 560049</p>

        </div>

        <div className="logoBox">
          <img src={college2} alt="College" className="collegeLogo" />
        </div>

      </div>

      <hr />

      <div className="resumeBar">
        <h2>RESUME</h2>
      </div>

      {/* ======== BODY ======== */}

      <div className="mainSection">

        {/* LEFT */}

        <div className="leftPanel">

          <img src={myphoto} alt="Student" className="profileImage" />

          <h3>CONTACT</h3>

          <p><b>Name</b></p>
          <p>Meghana L L</p>

          <p><b>Address</b></p>
          <p>Chikkamagaluru, Karnataka</p>

          <p><b>Phone</b></p>
          <p>6361257391</p>

          <p><b>Email</b></p>
          <p>meghanackm98@gmail.com</p>

          <h3>TECHNICAL SKILLS</h3>

          <ul>

            <li>C Language</li>
            <li>C++</li>
            <li>Java</li>
            <li>Python</li>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React JS</li>
            <li>Flutter</li>
            <li>MongoDB</li>
            <li>SQL</li>
            <li>Communication Skill</li>
            <li>Full stack development</li>

          </ul>

        </div>

        {/* RIGHT */}

        <div className="rightPanel">

          <h1>MEGHANA L L</h1>

          <h3>CAREER OBJECTIVE</h3>

          <p>
            Dedicated Computer Science Engineering student with strong
            programming knowledge in Java, Python, React JS and MongoDB.
            Looking for an opportunity to enhance my technical skills and
            contribute effectively to an organization.
          </p>

          <h3>EDUCATION DETAILS</h3>

          <table>

            <thead>

              <tr>

                <th>Qualification</th>
                <th>Institution</th>
                <th>Year</th>
                <th>Result</th>

              </tr>

            </thead>

            <tbody>

              <tr>

                <td>SSLC</td>
                <td>State Board</td>
                <td>2021</td>
                <td>93%</td>

              </tr>

              <tr>

                <td>PUC</td>
                <td>State Board</td>
                <td>2023</td>
                <td>92%</td>

              </tr>

              <tr>

                <td>B.E (CSE)</td>
                <td>East Point College</td>
                <td>2023-2027</td>
                <td>8.9 CGPA</td>

              </tr>

            </tbody>

          </table>

          <h3>PROJECTS</h3>

          <ol>

            <li>Inventory Management System using Python & MongoDB</li>

            <li>Student Management System</li>

            <li>React Resume Website</li>

            <li>Virtual herbal garden</li>

            <li>Image encryption using pixel shuffling</li>

            <li>Sports Management System</li>

            <li>Rice yield prediction using Deep learning</li>

          </ol>

          <h3>DECLARATION</h3>

          <p>
            I hereby declare that the above information is true and correct to
            the best of my knowledge.
          </p>

          <br />

          <h4 style={{ textAlign: "right" }}>
            (MEGHANA L L)
          </h4>

        </div>

      </div>

    </div>
  );
}

export default App;
