import { useState, useRef} from "react";
import { IoClose } from "react-icons/io5";

import roomLight from "./assets/room-light.jpg";
import clickSound from "./assets/sounds/click.mp3";
import clickSoundBg from "./assets/sounds/ghibli.mp3";
import clickSoundpopUp from "./assets/sounds/popup.mp3";
import aboutNote from "./assets/sticky/about.png";
import experienceNote from "./assets/sticky/experience.png";
import skillsNote from "./assets/sticky/skills.png";
import contactNote from "./assets/sticky/contact.png";
import { FaLinkedin, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function App() {
  const [lightOn, setLightOn] = useState(false);
  const [selectedModal, setSelectedModal] = useState(null);
  const [aboutTab, setAboutTab] = useState("story");

  const audioRef = useRef(new Audio(clickSound));
  const audioBg = useRef(new Audio(clickSoundBg));
  const popUp = useRef(new Audio(clickSoundpopUp));

  const handleLampClick = () => {
    audioRef.current.currentTime = 0;
    audioRef.current.play();
    audioBg.current.currentTime = 0;
    audioBg.current.play();
    setLightOn(true);
  };

  const stickyNotes = [
    {
      id: "about",
      image: aboutNote,
      position: "left-[47%] top-[57%]",
    },
    {
      id: "experience",
      image: experienceNote,
      position: "left-[51%] top-[57%]",
    },
    {
      id: "skills",
      image: skillsNote,
      position: "left-[58%] top-[57%]",
    },
    {
      id: "contact",
      image: contactNote,
      position: "left-[63%] top-[57%]",
    },
  ];

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black">

      {/* Room */}
      <img
        src={roomLight}
        alt="Room"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div
        className={`
          absolute inset-0 bg-black
          transition-all duration-1000
          ${lightOn ? "opacity-0" : "opacity-75"}
        `}
      />

      {/* Click Area Lamp */}
      {!lightOn && (
        <button
          onClick={handleLampClick}
          className="
            group
            absolute
            right-[18%]
            top-[35%]
            w-[180px]
            h-[180px]
            cursor-pointer
            flex
            items-center
            justify-center
          "
        >
          {/* Hover Circle Glow */}
          <div
            className="
              absolute
              w-24
              h-24
              rounded-full
              bg-yellow-300/20
              blur-xl
              opacity-0
              scale-75
              transition-all
              duration-300
              group-hover:opacity-100
              group-hover:scale-110
            "
          />

          {/* Click Here */}
          <div className="float-animation flex flex-col items-center relative z-10">

            <p className="text-yellow-200 text-3xl font-semibold rotate-[-8deg] drop-shadow-lg">
              click here
            </p>

            {/* <div className="text-yellow-200 text-5xl rotate-[40deg]">
              ↘
            </div> */}

          </div>
        </button>
      )}
       {/* Sticky Notes */}
      {lightOn &&
        stickyNotes.map((note) => (
          <button
            key={note.id}
            onMouseEnter={() => {
              popUp.current.currentTime = 0;
              popUp.current.play();
            }}
            onClick={() => {
              audioRef.current.currentTime = 0;
              audioRef.current.play();

              setSelectedModal(note.id);
            }}
            className={`
              group
              absolute
              ${note.position}
              opacity-0
              hover:opacity-100
              transition-all
              duration-300
              hover:scale-110
              cursor-pointer
            `}
          >
            {/* Sticky Glow */}
            <div
              className="
                absolute
                inset-0
                rounded-full
                bg-yellow-200/20
                blur-lg
                opacity-0
                transition-all
                duration-300
                group-hover:opacity-100
              "
            />

            <img
              src={note.image}
              alt={note.id}
              className="relative z-10 w-20"
            />
          </button>
      ))}

      {/* Modal */}
      {selectedModal && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="bg-[#1e1e1e] text-white p-8 rounded-3xl w-[1000px] relative shadow-2xl">

            <button
              onClick={() => setSelectedModal(null)}
              className="absolute top-4 right-4 text-3xl"
            >
              <IoClose />
            </button>

            {selectedModal === "about" && (
              <div className="space-y-6">

                {/* Header */}
                <div>
                  <h1 className="text-4xl font-bold text-white">
                    Hi, Welcome To My Desk 🪴
                  </h1>

                  <p className="text-amber-300 text-lg mt-2">
                    I’m Devi. Nice to meet you 👋
                  </p>
                </div>

                {/* Tabs */}
                <div className="flex gap-3 border-b border-white/10 pb-3">

                  <button
                    onClick={() => setAboutTab("story")}
                    className={`
                      px-5 py-2 rounded-full transition-all
                      ${
                        aboutTab === "story"
                          ? "bg-amber-300 text-black font-medium"
                          : "bg-white/5 text-gray-400 hover:text-white"
                      }
                    `}
                  >
                    A Little Story
                  </button>

                  <button
                    onClick={() => setAboutTab("education")}
                    className={`
                      px-5 py-2 rounded-full transition-all
                      ${
                        aboutTab === "education"
                          ? "bg-amber-300 text-black font-medium"
                          : "bg-white/5 text-gray-400 hover:text-white"
                      }
                    `}
                  >
                    Education
                  </button>

                </div>

                {/* STORY TAB */}
                {aboutTab === "story" && (
                  <div className="space-y-4 text-gray-300 leading-8 text-[16px]">

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
                      <p>
                        For the past{" "}
                        <span className="text-amber-300 font-medium">
                          5 years
                        </span>
                        , life hasn’t been too far from a computer screen —
                        whether it’s learning something new, exploring ideas,
                        or building small things that randomly come to mind.
                      </p>

                      <p className="mt-4">
                        Maybe that’s why technology has always felt familiar to me.
                      </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
                      <p>
                        For almost{" "}
                        <span className="text-amber-300 font-medium">
                          2 years now
                        </span>
                        , I’ve been working as a web developer, and I genuinely
                        enjoy the process of how systems are built, improved,
                        and eventually become useful for people.
                      </p>

                      <p className="mt-4">
                        I’m also interested in{" "}
                        <span className="text-amber-300 font-medium">
                          design & creativity
                        </span>{" "}
                        — to me, technology becomes more meaningful when
                        something not only works well, but also feels enjoyable
                        to use.
                      </p>
                    </div>

                    <div className="bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-300/10 rounded-3xl p-5 italic text-amber-100">
                      <p>
                        I may not be an expert yet, but I’m always trying to grow and keep learning. Because for me, learning isn’t about who moves the fastest — it’s about who keeps moving forward.
                      </p>
                    </div>

                  </div>
                )}

                {/* EDUCATION TAB */}
                {aboutTab === "education" && (
                  <div className="space-y-4">

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-5">

                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <h2 className="text-xl font-semibold text-white">
                            D3 Informatics Engineering
                          </h2>

                          <p className="text-amber-300">
                            Batam State Polytechnic
                          </p>
                        </div>

                        <span className="text-sm text-gray-400">
                          2021 — 2024
                        </span>
                      </div>

                      <div className="mt-5 grid md:grid-cols-2 gap-4">

                        <div className="bg-black/20 rounded-2xl p-4">
                          <p className="text-gray-400 text-sm">
                            GPA / IPK
                          </p>

                          <h3 className="text-2xl font-semibold text-white">
                            3.81
                          </h3>
                        </div>

                        <div className="bg-black/20 rounded-2xl p-4">
                          <p className="text-gray-400 text-sm">
                            Major
                          </p>

                          <h3 className="text-lg font-semibold text-white">
                            Informatics Engineering
                          </h3>
                        </div>

                      </div>

                      <div className="mt-5">
                        <h3 className="text-white font-medium mb-3">
                          During College
                        </h3>

                        <ul className="space-y-3 text-gray-300 leading-7">
                          <li>
                            • Joined the <span className="text-amber-300">MBKM Kampus Merdeka Program</span> at 
                            <span className="text-amber-300"> Infinite Learning</span> as a 
                            <span className="text-amber-300"> Web Developer</span> for 6 months, 
                            where I experienced learning in a collaborative and professional environment while improving my web development skills.
                          </li>

                          <li>
                            • Served as <span className="text-amber-300">Vice Division of Media & Information</span> at 
                            <span className="text-amber-300"> BLUG (Batam Linux User Group)</span>, 
                            responsible for planning content, facilitating discussions with members, and ensuring team responsibilities were carried out properly.
                          </li>

                        </ul>
                      </div>

                    </div>

                  </div>
                )}

              </div>
            )}

            {selectedModal === "experience" && (
              <>
                <h1 className="text-3xl font-bold mb-6">
                  Experience 👩🏻‍💻
                </h1>

                <div className="space-y-5">

                  {/* Experience 1 */}
                  <div className="border border-white/10 rounded-2xl p-5 bg-white/5">

                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h2 className="text-xl font-semibold">
                          PT. AYO KREASI TEKNOLOGI
                        </h2>

                        <p className="text-yellow-300 text-sm">
                          Web Developer
                        </p>
                      </div>

                      <span className="text-sm text-gray-400">
                        2024 — Present
                      </span>
                    </div>

                    <ul className="list-disc list-inside text-gray-300 space-y-2 text-sm leading-relaxed">
                      <li>
                        Developed and maintained internal web systems using Laravel to support daily operational workflows.
                      </li>

                      <li>
                        Developed and supported REST APIs for mobile developers to integrate backend services with mobile applications.
                      </li>

                      <li>
                        Implemented feature improvements and bug fixes based on QA findings and user feedback.
                      </li>

                      <li>
                        Created system documentation and assisted in organizing feature requirements for better team collaboration.
                      </li>

                      <li>
                        Collaborated with frontend and backend teams to ensure smooth feature implementation and system functionality.
                      </li>

                    </ul>

                    <div className="flex gap-2 mt-4 flex-wrap">
                      <span className="bg-yellow-500/20 text-yellow-300 text-xs px-3 py-1 rounded-full">
                        Laravel
                      </span>
                      <span className="bg-yellow-500/20 text-yellow-300 text-xs px-3 py-1 rounded-full">
                        HTML,CSS,Javascript
                      </span>
                      <span className="bg-yellow-500/20 text-yellow-300 text-xs px-3 py-1 rounded-full">
                        jQuery
                      </span>
                      <span className="bg-yellow-500/20 text-yellow-300 text-xs px-3 py-1 rounded-full">
                        PostgreeSQL
                      </span>
                      <span className="bg-yellow-500/20 text-yellow-300 text-xs px-3 py-1 rounded-full">
                        Vue.Js
                      </span>
                      <span className="bg-yellow-500/20 text-yellow-300 text-xs px-3 py-1 rounded-full">
                        Figma
                      </span>
                    </div>
                  </div>

                  {/* Experience 2 */}
                  <div className="border border-white/10 rounded-2xl p-5 bg-white/5">

                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h2 className="text-xl font-semibold">
                          Internship
                        </h2>

                        <p className="text-yellow-300 text-sm">
                          Web Developer Intern
                        </p>
                      </div>

                      <span className="text-sm text-gray-400">
                        2023 - 2024
                      </span>
                    </div>

                    <ul className="list-disc list-inside text-gray-300 space-y-2 text-sm">
                      <li>
                        Assisted in web system development and UI implementation.
                      </li>

                      <li>
                        Learned collaboration workflow within development teams.
                      </li>

                      <li>
                        Participated in testing and feature improvements.
                      </li>
                    </ul>
                    <div className="flex gap-2 mt-4 flex-wrap">
                      <span className="bg-yellow-500/20 text-yellow-300 text-xs px-3 py-1 rounded-full">
                        Laravel
                      </span>
                      <span className="bg-yellow-500/20 text-yellow-300 text-xs px-3 py-1 rounded-full">
                        HTML,CSS,Javascript
                      </span>
                      <span className="bg-yellow-500/20 text-yellow-300 text-xs px-3 py-1 rounded-full">
                        PostgreeSQL
                      </span>
                    </div>
                  </div>

                </div>
              </>
            )}

            {selectedModal === "skills" && (
              <div className="space-y-6">

                {/* Header */}
                <div>
                  <h1 className="text-4xl font-bold text-white">
                    Skills & Tools ⚒️
                  </h1>

                  <p className="text-amber-300 mt-2">
                    Technologies I’ve been working with
                  </p>
                </div>

                {/* Skills */}
                <div className="space-y-5">

                  {[
                    { name: "Laravel", value: 85 },
                    { name: "HTML,CSS,Javascript", value: 70 },
                    { name: "PostgreSQL", value: 80 },
                    { name: "Figma", value: 80 },
                  ].map((skill) => (
                    <div
                      key={skill.name}
                      className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-medium text-white">
                          {skill.name}
                        </h3>

                        <span className="text-amber-300 text-sm font-medium">
                          {skill.value}/100
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">

                        <div
                          className="
                            h-full
                            rounded-full
                            bg-gradient-to-r
                            from-amber-300
                            to-orange-400
                            transition-all
                            duration-1000
                          "
                          style={{
                            width: `${skill.value}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}

                </div>

                {/* Other Tools */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-5">

                  <h2 className="text-white font-medium mb-4">
                    Other Tools
                  </h2>

                  <div className="flex flex-wrap gap-3">

                    {[
                      "jQuery",
                      "React.js",
                      "Vue.js",
                      "MySQL",
                      "Git",
                      "REST API",
                    ].map((tool) => (
                      <span
                        key={tool}
                        className="
                          px-4 py-2
                          rounded-full
                          bg-amber-400/10
                          border border-amber-300/10
                          text-amber-200
                          text-sm
                        "
                      >
                        {tool}
                      </span>
                    ))}

                  </div>
                </div>

              </div>
            )}

            {selectedModal === "contact" && (
              <div className="space-y-6">

                {/* Header */}
                <div>
                  <h1 className="text-4xl font-bold text-white">
                    Let’s Connect ☕
                  </h1>

                  <p className="text-amber-300 mt-2">
                    Feel free to reach out anytime
                  </p>
                </div>

                {/* Contact Cards */}
                <div className="space-y-4">

                  {/* Email */}
                  <a
                    href="mailto:yourmail@gmail.com"
                    className="
                      flex items-center gap-4
                      bg-white/5
                      border border-white/10
                      rounded-3xl
                      p-5
                      hover:bg-white/10
                      transition-all
                      duration-300
                      hover:scale-[1.02]
                    "
                  >
                    <div className="bg-amber-300/10 p-4 rounded-2xl">
                      <FaEnvelope className="text-amber-300 text-2xl" />
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm">
                        Email
                      </p>

                      <h2 className="text-white text-lg font-medium">
                        puspitadevi2002@gmail.com
                      </h2>
                    </div>
                  </a>

                  {/* Phone */}
                  <a
                    href="tel:+628123456789"
                    className="
                      flex items-center gap-4
                      bg-white/5
                      border border-white/10
                      rounded-3xl
                      p-5
                      hover:bg-white/10
                      transition-all
                      duration-300
                      hover:scale-[1.02]
                    "
                  >
                    <div className="bg-amber-300/10 p-4 rounded-2xl">
                      <FaPhoneAlt className="text-amber-300 text-2xl" />
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm">
                        Phone Number
                      </p>

                      <h2 className="text-white text-lg font-medium">
                        +62 812 686 3588
                      </h2>
                    </div>
                  </a>

                  {/* Linkedin */}
                  <a
                    href="https://linkedin.com/in/yourlinkedin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex items-center gap-4
                      bg-white/5
                      border border-white/10
                      rounded-3xl
                      p-5
                      hover:bg-white/10
                      transition-all
                      duration-300
                      hover:scale-[1.02]
                    "
                  >
                    <div className="bg-amber-300/10 p-4 rounded-2xl">
                      <FaLinkedin className="text-amber-300 text-2xl" />
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm">
                        LinkedIn
                      </p>

                      <a
                        href="https://www.linkedin.com/in/devi-puspita-p-2b0543268/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          text-white
                          text-lg
                          font-medium
                          hover:text-amber-300
                          transition-colors
                          break-all
                        "
                      >
                        linkedin.com/in/devi-puspita-p-2b0543268
                      </a>
                    </div>
                  </a>

                </div>

                {/* Footer text */}
                <p className="text-center text-sm text-gray-500 italic">
                  Thanks for stopping by my desk 🌱
                </p>

              </div>
            )}

          </div>
        </div>
      )}
    </main>
  );
}