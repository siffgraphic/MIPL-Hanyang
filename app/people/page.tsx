import { LabFooter } from "../LabFooter";
import { ConversationNetwork } from "../ConversationNetwork";
import { ScrollCue } from "../ScrollCue";
import { SiteNav } from "../SiteNav";
import { getMembers } from "../../sanity/lib/queries";
import type { Member } from "../../sanity/lib/types";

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

function ProfessorCard({ member }: { member: Member }) {
  const education = member.education ?? [];
  const appointments = member.appointments ?? [];
  const researchInterests = member.researchInterests ?? [];
  const courses = member.courses ?? [];
  const selectedResearch = member.selectedResearch ?? [];

  return (
    <article className="professorCard">
      <aside className="professorAside">
        <div
          className={`memberPortrait professorPortrait${
            member.image ? " hasPhoto" : ""
          }`}
        >
          {member.image && (
            <img
              src={member.image}
              alt={`Professor ${member.name}`}
              width="210"
              height="230"
            />
          )}
        </div>
      </aside>

      <div className="professorProfile">
        <p className="memberRole">{member.role}</p>
        <h3>{member.name}</h3>

        <dl className="professorContact">
          <div>
            <dt>Major</dt>
            <dd>{member.major ?? "To be updated"}</dd>
          </div>
          <div>
            <dt>Telephone</dt>
            <dd>
              {member.contact ? (
                <a href={`tel:${member.contact.replaceAll(/[\s-]/g, "")}`}>
                  {member.contact}
                </a>
              ) : (
                "To be updated"
              )}
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              {member.email ? (
                <a href={`mailto:${member.email}`}>{member.email}</a>
              ) : (
                "To be updated"
              )}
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

export default async function PeoplePage() {
  const members = await getMembers();
  const professor =
    members.find((member) => member.category === "professor") ?? members[0];
  const graduateStudents = members.filter(
    (member) => member.category === "graduate",
  );
  const undergraduateResearchers = members.filter(
    (member) => member.category === "undergraduate",
  );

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
          {professor && <ProfessorCard member={professor} />}
        </div>
      </section>

      <section className="memberSection">
        <header>
          <p className="sectionMark">Graduate students</p>
          <h2>Graduate Researchers</h2>
          <span>{String(graduateStudents.length).padStart(2, "0")} members</span>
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
          <span>
            {String(undergraduateResearchers.length).padStart(2, "0")} members
          </span>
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
