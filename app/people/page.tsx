import { LabFooter } from "../LabFooter";
import { ConversationNetwork } from "../ConversationNetwork";
import { ScrollCue } from "../ScrollCue";
import { SiteNav } from "../SiteNav";

type Member = {
  name: string;
  role: string;
  image?: string;
  email?: string;
  contact?: string;
  research?: string;
};

const education = [
  "B.S., Department of Life Science, Hanyang University, 2000",
  "M.S., College of Medicine, Yonsei University, 2003",
  "Ph.D., Boston University, 2012",
];

const appointments = [
  "Postdoctoral Researcher, UC San Diego, 2013–2017",
  "Assistant Project Scientist, UC San Diego, 2018–2020",
  "Staff Research Associate, UC San Diego, 2021–2022",
];

const researchInterests = [
  "Fatty Liver Diseases",
  "Metabolism",
  "Stress Response",
];

const selectedResearch = [
  {
    title:
      "MASH as an emerging cause of hepatocellular carcinoma: current knowledge and future perspectives.",
    meta: "Molecular Oncology · Corresponding Author · 2024",
  },
  {
    title:
      "PIDDosome-SCAP cross-talk controls fructose diet-dependent transition from simple steatosis to steatohepatitis.",
    meta: "Cell Metabolism · First & Co-corresponding Author · 2022",
  },
  {
    title: "From Liver Fat to Cancer: Perils of the Western Diet.",
    meta: "Cancers · First Author · 2021",
  },
  {
    title:
      "ER Stress Drives Lipogenesis and Steatohepatitis via Caspase-2 Activation of S1P.",
    meta: "Cell · First Author · 2018",
  },
  {
    title:
      "The first luminal loop confers insulin responsiveness to the glucose transporter 4.",
    meta: "Molecular Biology of the Cell · First Author · 2012",
  },
];

const courses = [
  "Molecular Biology",
  "Molecular Biology Techniques",
  "Hormone and Diseases",
];

const graduateStudents: Member[] = [
  {
    name: "Woo Hyeok Yang",
    role: "M.S. Student · 1st Semester",
    email: "whwh7525@hanyang.ac.kr",
    contact: "010-6546-7525",
  },
  {
    name: "Seung Bo Choi",
    role: "M.S. Student · 1st Semester",
    image: "/seung-bo-choi.jpeg",
    email: "seungbo5857@hanyang.ac.kr",
    contact: "010-9428-5857",
  },
  {
    name: "Woo Gyeum Kim",
    role: "M.S. Student · 1st Semester",
    email: "ggyeum@hanyang.ac.kr",
    contact: "010-8529-5605",
  },
];

const undergraduateResearchers: Member[] = [
  {
    name: "Kwan Woo Rhee",
    role: "Undergraduate Researcher",
    image: "/kwan-woo-rhee.jpg",
    email: "smallpaul@hanyang.ac.kr",
    contact: "010-4629-3194",
  },
  {
    name: "Hyun Jin Lee",
    role: "Undergraduate Researcher",
    image: "/hyun-jin-lee.png",
    email: "lhjluj@hanyang.ac.kr",
    contact: "010-6436-1836",
  },
  {
    name: "Dong Hyeok Lee",
    role: "Undergraduate Researcher",
    image: "/dong-hyeok-lee.jpg",
    email: "dhl729@hanyang.ac.kr",
    contact: "010-6239-7480",
  },
];

function MemberCard({
  name,
  role,
  image,
  email,
  contact,
  research,
}: Member) {
  return (
    <article className="memberCard">
      <div
        className={`memberPortrait${image ? " hasPhoto" : ""}`}
        aria-label={image ? undefined : `${name} photo placeholder`}
      >
        {image && (
          <img src={image} alt={name} width="1000" height="1000" />
        )}
      </div>
      <div className="memberProfile">
        <p className="memberRole">{role}</p>
        <h3>{name}</h3>
        <dl className="memberDetails">
          <div>
            <dt>Research</dt>
            <dd>{research ?? "To be updated"}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              {email ? <a href={`mailto:${email}`}>{email}</a> : "To be updated"}
            </dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>
              {contact ? (
                <a href={`tel:${contact.replaceAll("-", "")}`}>{contact}</a>
              ) : (
                "To be updated"
              )}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

function ProfessorCard() {
  return (
    <article className="professorCard">
      <aside className="professorAside">
        <div className="memberPortrait professorPortrait hasPhoto">
          <img
            src="/juyoun-kim.jpg"
            alt="Professor Ju Youn Kim"
            width="210"
            height="230"
          />
        </div>
      </aside>

      <div className="professorProfile">
        <p className="memberRole">Professor · Principal Investigator</p>
        <h3>Ju Youn Kim</h3>

        <dl className="professorContact">
          <div>
            <dt>Major</dt>
            <dd>Molecular Medicine</dd>
          </div>
          <div>
            <dt>Telephone</dt>
            <dd>
              <a href="tel:+82314005517">+82 31-400-5517</a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href="mailto:juyounkim@hanyang.ac.kr">
                juyounkim@hanyang.ac.kr
              </a>
            </dd>
          </div>
        </dl>

        <div className="professorGrid">
          <section className="professorBlock">
            <h4>Education</h4>
            <ol className="profileTimeline">
              {education.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </section>

          <section className="professorBlock">
            <h4>Academic Appointments</h4>
            <ol className="profileTimeline">
              {appointments.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </section>

          <section className="professorBlock">
            <h4>Research Interests</h4>
            <ul className="researchTags">
              {researchInterests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </section>

          <section className="professorBlock">
            <h4>Teaching</h4>
            <ul className="courseList">
              {courses.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </section>

          <section className="professorBlock selectedResearchBlock">
            <div className="professorBlockHeading">
              <h4>Selected Research Activity</h4>
              <a href="/publications">Publication details ↗</a>
            </div>
            <ol className="selectedResearchList">
              {selectedResearch.map((paper) => (
                <li key={paper.title}>
                  <p>{paper.title}</p>
                  <span>{paper.meta}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </article>
  );
}

export default function PeoplePage() {
  return (
    <main className="peoplePage">
      <header className="peopleHero">
        <SiteNav active="people" />
        <div className="peopleHeroCopy">
          <p className="eyebrow">People and culture</p>
          <h1>
            Good Science,
            <br />
            <em>in conversation.</em>
          </h1>
          <p>
            MIPL brings together emerging researchers who share an interest in
            metabolic physiology, liver biology, and careful experimental work.
          </p>
        </div>
        <ConversationNetwork />
        <ScrollCue target="people-content" />
      </header>

      <section
        className="memberSection professorSection"
        id="people-content"
      >
        <header>
          <p className="sectionMark">Principal investigator</p>
          <h2>Professor</h2>
          <span>01 member</span>
        </header>
        <div className="memberList">
          <ProfessorCard />
        </div>
      </section>

      <section className="memberSection">
        <header>
          <p className="sectionMark">Graduate students</p>
          <h2>Graduate Researchers</h2>
          <span>03 members</span>
        </header>
        <div className="memberList">
          {graduateStudents.map((member) => (
            <MemberCard key={member.name} {...member} />
          ))}
        </div>
      </section>

      <section className="memberSection undergraduateSection">
        <header>
          <p className="sectionMark">Undergraduate researchers</p>
          <h2>Undergraduate Researchers</h2>
          <span>03 members</span>
        </header>
        <div className="memberList">
          {undergraduateResearchers.map((member) => (
            <MemberCard key={member.name} {...member} />
          ))}
        </div>
      </section>

      <section className="peopleJoin">
        <p className="sectionMark">Join MIPL</p>
        <h2>
          Curious minds are
          <br />
          always <em>welcome.</em>
        </h2>
        <a className="pill" href="mailto:happymiplab@gmail.com">
          Contact the laboratory <span>↗</span>
        </a>
      </section>

      <LabFooter />
    </main>
  );
}
