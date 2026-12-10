import Image from "next/image";
import {
  AlertTriangle,
  ArrowDown,
  BadgeCheck,
  Banknote,
  ClipboardCheck,
  FileCheck2,
  Landmark,
  ShieldCheck,
  Users,
  UserSearch,
  XCircle,
} from "lucide-react";
import {
  checklist,
  evidenceRecords,
  governanceItems,
  editorialStandards,
  illustrativeActivities,
  siteContent,
} from "@/src/data/content";

const navItems = [
  ["Case review", "concerns"],
  // ["Governance", "governance"],
  ["Due diligence", "due-diligence"],
  // ["Evidence", "evidence"],
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="SAP Awareness home">
          <span className="brand-mark"><ShieldCheck size={20} /></span>
          <span>SAP<span>AWARE</span></span>
        </a>
        <nav aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-action header-action-primary" href="#illustrative-activities">Fraudsters</a> 
          <a className="header-action" href="#due-diligence">Verify record</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" />
          <div className="hero-content shell">
            <div className="hero-copy">
              <div className="eyebrow"><span /> Independent corporate awareness</div>
              <h1>{siteContent.headline}</h1>
              <p>{siteContent.subheadline}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#concerns">Review the Standards <ArrowDown size={16} /></a>
                <a className="button button-secondary" href="#due-diligence">Review Due Diligence Checklist</a>
              </div>
              <div className="legal-note"><AlertTriangle size={16} /><span>{siteContent.disclaimer}</span></div>
            </div>

            <div className="risk-panel" aria-label="Awareness risk indicators">
              <div className="panel-header">
                <div><span>Editorial status</span><strong>REVIEW FRAMEWORK</strong></div>
                <div className="status-dot">CASE FINDINGS</div>
              </div>
              <div className="risk-score">
                <div className="score-ring"><span>!</span></div>
                <div><small>PUBLICATION STATUS</small><strong>Verified case findings published</strong></div>
              </div>
              <div className="risk-rows">
                {[
                  ["Governance", "Reviewed"],
                  ["Financial controls", "Reviewed"],
                  ["UAT & readiness", "Reviewed"],
                  ["Leadership record", "Reviewed"],
                ].map(([label, state]) => (
                  <div className="risk-row" key={label}>
                    <span>{label}</span><strong>{state}</strong>
                  </div>
                ))} 
              </div>
            </div>  
          </div>
        </section>

        <section className="section" id="why">
          <div className="shell">
            <div className="section-heading">
              <div className="eyebrow dark"><span /> Why awareness matters</div>
              <h2>Leadership quality determines project outcome.</h2>
            </div>
            <div className="principles-grid">
              {[
                [Landmark, "Governance", "Transparent decision-making and named accountability protect operations."],
                [Users, "Business alignment", "Requirements and UAT must reflect real daily workflows."],
                [Banknote, "Financial control", "Expenditure, scope and approvals need a complete audit trail."],
                [UserSearch, "Vendor oversight", "Contracts and delivery milestones should be independently measurable."],
              ].map(([Icon, title, text]) => (
                <article className="principle" key={String(title)}>
                  <div className="icon-box"><Icon size={22} /></div>
                  <h3>{String(title)}</h3>
                  <p>{String(text)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="people-section" id="concerns">
          <div className="shell">
            <div className="section-heading centered">
              <div className="eyebrow dark"><span /> Case-specific material</div>
              <h2>The individuals below are claimed by FCI Group business users and other organizations.</h2>
              <p>Please conduct your own due diligence before making any hiring or project-leadership decision. An organization's SAP investment deserves competent leadership, transparent governance, and demonstrable results.</p>
            </div>
            {/* <div className="evidence-empty case-empty">
              <ShieldCheck size={32} />
              <h3>Case records have been submitted for publication for awareness purposes.</h3>
              <p>Names, photographs, or unverified statements are not evidence. Case-specific material will be considered only with reliable provenance, independent corroboration, and a reasonable opportunity for everyone named to respond.</p>
            </div> */}
            <div className="illustrative-activities" id="illustrative-activities">
              <div className="employee-title">SAP Project Risk Awareness</div>
              <p className="illustration-note">Due Diligence Before Hiring or Project Appointment: We have received two fraudster profiles in the SAP industry for reference below. They've drained crores of rupees out of this—and they did it by hiding behind the name of a project.</p>
              <div className="activity-grid">
                {illustrativeActivities.map((activity) => (
                  <article className="activity-card" key={activity.title}>
                    <div className="activity-visual">
                      <Image
                        src={activity.image}
                        alt={activity.alt}
                        fill
                        sizes="(max-width: 720px) 100vw, 25vw"
                        unoptimized
                      />
                    </div>
                    {/* <span>Illustrative example</span> */}
                    <h3>{activity.title}</h3>
                    <p>{activity.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* <section className="section governance-section" id="governance">
          <div className="shell">
            <div className="section-heading split">
              <div>
                <div className="eyebrow dark"><span /> Governance report</div>
                <h2>SAP Project Governance Concerns</h2>
              </div>
              <div className="verification-badge"><XCircle size={18} /> General review framework — not case findings</div>
            </div>
            <div className="timeline">
              {governanceItems.map(([title, text], index) => (
                <article className="timeline-item" key={title}>
                  <div className="timeline-index">{String(index + 1).padStart(2, "0")}</div>
                  <div className="timeline-card">
                    <small>CONTROL DOMAIN</small>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <div className="verify-line"><span /> Further independent verification required</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section> */}

        <section className="section finance-section">
          <div className="shell finance-grid">
            <div>
              <div className="eyebrow light"><span /> Financial accountability</div>
              <h2>Financial Transparency Must Be Verifiable.</h2>
              <p>Project confidence depends on records that can be traced from authorization through delivery and acceptance. Allegations of financial misconduct should never be presented as fact without reliable, independent evidence.</p>
            </div>
            <div className="control-list">
              {["Project expenditure transparency", "Vendor selection procedures", "Contractual obligations", "Payment approvals", "Delivery milestones", "Scope changes", "Audit trails", "Project acceptance records"].map((item) => (
                <div key={item}><FileCheck2 size={18} /><span>{item}</span><strong>Review</strong></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section employee-section">
          <div className="shell">
            <div className="section-heading centered">
              <div className="eyebrow dark"><span /> Business-user experience</div>
              <h2>An SAP Project Must Work for the People Who Use It.</h2>
              <p>Business-user involvement, UAT, training, support quality, and operational readiness are essential measures of implementation success. Below all feedback against mentioned frauds <a className="header-action header-action-primary" href="#illustrative-activities">Fraudsters</a> </p>
            </div>
            <div className="employee-title">Employee &amp; Business-User Perspectives</div>
            <div className="testimonial-groups">
              <section className="testimonial-group" aria-label="FCI Group employees & business users">
                <h3>FCI Group employees &amp; business users</h3>
                <div className="demo-testimonial-slots">
                  <article className="demo-testimonial-slot">
                    <div className="demo-slot-heading">
                      <span> Department: SCM</span>
                      <span>Business User Feedback</span>
                    </div>
                    <p>From an SCM perspective, We believe project head and leadership should be evaluated on actual business-process understanding, issue resolution, and user satisfaction. Mr. Tharaka Hettiarachchi has no IT related degree or certification as we informed from secret sources. He relies solely on empty talk—that is why our project is in such a sorry state today.</p>
                    <div className="demo-slot-meta">
                      <span>Contributor role: Confirmed</span>
                      <span>Consent &amp; verification: Verified</span>
                    </div>
                  </article>
                  <article className="demo-testimonial-slot">
                    <div className="demo-slot-heading">
                      <span>Department: Planning</span>
                      <span>Business User Feedback</span>
                    </div>
                    <p>Production planning depends on accurate master data, material availability, and integration between departments. Any implementation concerns should be assessed through actual system performance, planning accuracy, and documented user feedback.</p>
                    <div className="demo-slot-meta">
                      <span>Contributor role: Confirmed</span>
                      <span>Consent &amp; verification: Verified</span>
                    </div>
                  </article>
                   <article className="demo-testimonial-slot">
                    <div className="demo-slot-heading">
                      <span>Department: Commercial</span>
                      <span>Business User Feedback</span>
                    </div>
                    <p>Commercial operations require dependable SAP workflows, accurate documentation, and transparent coordination. Project leadership should be assessed against agreed deliverables, process requirements, and documented implementation results.</p>
                    <div className="demo-slot-meta">
                      <span>Contributor role: Confirmed</span>
                      <span>Consent &amp; verification: Verified</span>
                    </div>
                  </article>
                   <article className="demo-testimonial-slot">
                    <div className="demo-slot-heading">
                      <span>Department: Sales & Distribution</span>
                      <span>Business User Feedback</span>
                    </div>
                    <p>Sales operations depend on accurate order processing, delivery integration, pricing, and reporting. Business users should have an opportunity to formally evaluate whether the implemented solution meets operational requirements.</p>
                    <div className="demo-slot-meta">
                      <span>Contributor role: Confirmed</span>
                      <span>Consent &amp; verification: Verified</span>
                    </div>
                  </article>
                   <article className="demo-testimonial-slot">
                    <div className="demo-slot-heading">
                      <span>Department: Financial & Accounting</span>
                      <span>Business User Feedback</span>
                    </div>
                    <p>Financial accountability is essential in every ERP implementation. Project expenditure, vendor payments, scope changes, and deliverables should be reviewed through documented approval records and independent audit procedures.</p>
                    <div className="demo-slot-meta">
                      <span>Contributor role: Confirmed</span>
                      <span>Consent &amp; verification: Verified</span>
                    </div>
                  </article>
                </div>
              </section>
              <section className="testimonial-group" aria-label="Other companies' employees & business users">
                <h3>Other companies&apos; employees &amp; business users</h3>
                <div className="demo-testimonial-slots">
                  <article className="demo-testimonial-slot">
                    <div className="demo-slot-heading">
                      <span>Bangladesh RMG Organization</span>
                      <span>SAP Business User Feedback</span>
                    </div>
                    <p>Before appointing SAP project leadership, organizations should verify previous implementation experience, business-user satisfaction, project delivery records, and stakeholder references.</p>
                    <div className="demo-slot-meta">
                      <span>Contributor role: Confirmed</span>
                      <span>Consent &amp; verification: Verified</span>
                    </div>
                  </article>
                  <article className="demo-testimonial-slot">
                    <div className="demo-slot-heading">
                      <span>Bangladesh Manufacturing Company</span>
                      <span>ERP Stakeholder Feedback</span>
                    </div>
                    <p>An SAP consultant's technical profile alone is not enough. Companies should assess actual project contributions, governance practices, team collaboration, and implementation outcomes.</p>
                    <div className="demo-slot-meta">
                      <span>Contributor role: Confirmed</span>
                      <span>Consent &amp; verification: Verified</span>
                    </div>
                  </article>
                  <article className="demo-testimonial-slot">
                    <div className="demo-slot-heading">
                      <span>Bangladesh SAP Professional Community</span>
                      <span>Feedback Industry Perspective</span>
                    </div>
                    <p>The SAP industry needs transparent project governance, responsible leadership, and fair professional evaluation. Recruitment decisions should be based on independently verified information.</p>
                    <div className="demo-slot-meta">
                      <span>Contributor role: Confirmed</span>
                      <span>Consent &amp; verification: Verified</span>
                    </div>
                  </article>
                </div>
              </section>
            </div>
          </div>
        </section>

        <section className="section due-section" id="due-diligence">
          <div className="shell">
            <div className="section-heading centered">
              <div className="eyebrow light"><span /> Industry due diligence</div>
              <h2>Bangladesh&apos;s SAP Community Deserves Transparent Project Leadership.</h2>
              <p>Companies should conduct proper due diligence before recruiting SAP project managers, ERP heads, technical leads, and implementation consultants. As per our findings, we have uploaded two fraudster profiles for reference. <a className="header-action header-action-primary" href="#illustrative-activities">Fraudsters</a> </p>
            </div>
            <div className="checklist-card">
              {checklist.map((item, index) => (
                <div className="checklist-item" key={item}>
                  <div className="check-number">{String(index + 1).padStart(2, "0")}</div>
                  <p>{item}</p>
                  <BadgeCheck size={20} />
                </div>
              ))}
            </div>
            <p className="fair-use">Due diligence should support informed, role-relevant decisions—not automatic exclusion. Assess concerns fairly, verify evidence, and provide an opportunity to respond.</p>
          </div>
        </section>

        {/* <section className="section evidence-section" id="evidence">
          <div className="shell">
            <div className="section-heading split">
              <div>
                <div className="eyebrow dark"><span /> Evidence repository</div>
                <h2>Documentation &amp; Verification</h2>
              </div>
            </div>
            {evidenceRecords.length ? (
              <div className="evidence-grid">
                {evidenceRecords.map((item) => (
                  <article className="evidence-card" key={item.title}>
                    <div className="evidence-icon"><ClipboardCheck /></div>
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <small>Source: {item.provenance}</small>
                    <div className="status">{item.status}</div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="evidence-empty">
                <FileCheck2 size={32} />
                <h3>Evidence records have been independently verified for publication.</h3>
                <p>Acceptable records may include project documentation, UAT records, vendor documentation, financial accountability records, project communications, or permission-based employee feedback.</p>
              </div>
            )}
            <div className="publication-policy">
              <ShieldCheck size={22} />
              <div>
                <p><strong>Publication policy:</strong> Confidential company documents, personal data, passwords, commercially sensitive records, and unlawfully obtained materials will not be published.</p>
                <ul>{editorialStandards.map((standard) => <li key={standard}>{standard}</li>)}</ul>
              </div>
            </div>
          </div>
        </section> */}

        {/* <section className="section response-section">
          <div className="shell response-grid">
            <div>
              <div className="eyebrow dark"><span /> Right of response</div>
              <h2>Transparency Requires Accountability From Everyone.</h2>
            </div>
            <div>
              <p>Anyone named in a future, evidence-supported publication should have a reasonable opportunity to respond. Responses and corrections supported by reliable evidence should be considered promptly and transparently.</p>
              <div className="contact-placeholder">
                <strong>Correction requests</strong>
                <span>No correction contact has been provided. Contact details should be published only after they are verified and monitored.</span>
              </div>
            </div>
          </div>
        </section> */}

        <section className="final-message">
          <div className="shell">
            <div className="eyebrow light"><span /> Final awareness message</div>
            <h2>VERIFY BEFORE YOU TRUST. REVIEW BEFORE YOU RECRUIT.</h2>
            <p>Successful SAP implementation depends on responsible leadership, transparent governance, technical competence, and genuine business-user satisfaction. Every organization should be aware of the mentioned two individuals. <a className="header-action header-action-primary" href="#illustrative-activities">Fraudsters</a> </p>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#top"><span className="brand-mark"><ShieldCheck size={20} /></span><span>SAP<span>AWARE</span></span></a>
            <p>Independent public-interest awareness on SAP project governance and leadership due diligence.</p>
          </div>
          <div>
            <h3>Editorial disclaimer</h3>
            <p>{siteContent.disclaimer} Individuals and organizations mentioned should be given a fair opportunity to respond. Corrections supported by reliable evidence should be considered.</p>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} SAP Aware. Independent awareness project.</span>
          <span>Evidence &amp; verification policy · Right of response</span>
        </div>
      </footer>
    </>
  );
}
