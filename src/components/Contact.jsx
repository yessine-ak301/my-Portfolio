// import { profile } from "../data/content";

// export default function Contact() {
//   return (
//     <section id="contact" className="contact-section">
//       <div className="wrap">
//         <div className="contact-box">
//           <div className="eyebrow">get in touch</div>
//           <h2 className="contact-title">
//             Let's build something
//             <br />
//             that doesn't fall over.
//           </h2>
//           <p className="contact-desc">
//             Open to new roles and freelance work. The fastest way to reach me is email -
//             I usually reply within a day.
//           </p>

//           <div className="contact-links">
//             <a href={`mailto:${profile.email}`} className="contact-link">
//               <span className="cl-label">email</span>
//               <span className="cl-value">{profile.email}</span>
//             </a>
//             <a href={`tel:${profile.phoneHref}`} className="contact-link">
//               <span className="cl-label">phone</span>
//               <span className="cl-value">{profile.phone}</span>
//             </a>
//             <a
//               href={profile.linkedinHref}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="contact-link"
//             >
//               <span className="cl-label">linkedin</span>
//               <span className="cl-value">{profile.linkedin}</span>
//             </a>
//             <a
//               href={profile.githubHref}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="contact-link"
//             >
//               <span className="cl-label">github</span>
//               <span className="cl-value">{profile.github}</span>
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="wrap">
        <div className="contact-box">
          <div className="eyebrow">open to opportunities</div>

          <h2 className="contact-title">
            Let's build something
            <br />
            great together.
          </h2>

          <p className="contact-desc">
            I'm always interested in new challenges, meaningful projects, and
            opportunities to collaborate. I enjoy turning ideas into reliable
            software and finding practical solutions to technical problems.
          </p>

          <div className="contact-links">
            <div className="contact-link">
              <span className="cl-label">availability</span>
              <span className="cl-value">Open to new opportunities</span>
            </div>

            <div className="contact-link">
              <span className="cl-label">collaboration</span>
              <span className="cl-value">Available on Upwork</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
