import Image, { type StaticImageData } from "next/image";
import heroPortrait from "../images/hero-portrait.jpg";
import editorialPortrait from "../images/editorial-portrait.jpg";
import eyeMapping from "../images/eye-mapping.jpg";
import fillerInjection from "../images/filler-injection.jpg";
import hifuTreatment from "../images/hifu-treatment.jpg";
import prpTreatment from "../images/prp-treatment.jpg";
import glowingSkin from "../images/glowing-skin.jpg";
import faceMapping from "../images/face-mapping.jpg";
import botoxLip from "../images/botox-lip.jpg";

type IconName =
  | "arrow"
  | "calendar"
  | "phone"
  | "map"
  | "mail"
  | "plus"
  | "check"
  | "spark"
  | "clock";

type Treatment = {
  name: string;
  tag: string;
  detail: string;
  image: StaticImageData;
  tone: string;
};

const services = [
  "Botox",
  "Dermal Filler",
  "PRP Treatment",
  "Dermal Peel",
  "Laser Hair Removal",
  "Cryolipolysis",
  "HIFU Skin Tightening",
  "HIFU Vaginal Tightening",
  "Hydrafacial",
  "Dermabrasion"
];

const treatments: Treatment[] = [
  {
    name: "Injectables",
    tag: "Botox + filler",
    detail:
      "Subtle softening, contour support, lip definition, and facial balancing planned around your expression.",
    image: fillerInjection,
    tone: "rose"
  },
  {
    name: "Skin Renewal",
    tag: "Peels + Hydrafacial",
    detail:
      "Brightening, texture refinement, pore care, dermabrasion, and hydration rituals for visible surface clarity.",
    image: eyeMapping,
    tone: "blue"
  },
  {
    name: "Regenerative Care",
    tag: "PRP treatment",
    detail:
      "Platelet-rich plasma protocols designed for glow, repair support, and skin quality over time.",
    image: prpTreatment,
    tone: "graphite"
  },
  {
    name: "Lift + Contour",
    tag: "HIFU + cryolipolysis",
    detail:
      "Focused energy and cooling technologies for non-surgical tightening, shaping, and confidence.",
    image: hifuTreatment,
    tone: "amber"
  }
];

const moments = [
  {
    title: "Map the face first",
    text: "Every appointment starts with goals, facial movement, downtime tolerance, and a treatment sequence that makes sense.",
    image: glowingSkin
  },
  {
    title: "Layer results over time",
    text: "Plan skin, injectables, and device-based treatments together so each visit supports the next.",
    image: faceMapping
  },
  {
    title: "Keep the result yours",
    text: "The direction is refreshed, not overdone, with measured recommendations and clear aftercare.",
    image: botoxLip
  }
];

function Icon({ name }: { name: IconName }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true
  };

  switch (name) {
    case "calendar":
      return (
        <svg {...common}>
          <path d="M7 3v4M17 3v4M4.5 9.5h15M6.5 5.5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M7.4 4.5 9.5 8l-1.6 1.7c.8 1.8 2.4 3.4 4.2 4.2l1.7-1.6 3.6 2.1-.7 3.5c-.2 1-1.1 1.6-2.1 1.4C9.2 18.3 5.7 14.8 4.7 9.4c-.2-1 .4-1.9 1.4-2.1l1.3-.3Z" />
        </svg>
      );
    case "map":
      return (
        <svg {...common}>
          <path d="M12 21s6-5.5 6-11a6 6 0 0 0-12 0c0 5.5 6 11 6 11Z" />
          <path d="M12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z" />
        </svg>
      );
    case "mail":
      return (
        <svg {...common}>
          <path d="M4 6.5h16v11H4v-11Z" />
          <path d="m4.5 7 7.5 6 7.5-6" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m5 12.5 4.2 4L19 7" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3.5 14.4 9l5.6 3-5.6 3L12 20.5 9.6 15 4 12l5.6-3L12 3.5Z" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
          <path d="M12 7.5v5l3.5 2" />
        </svg>
      );
    case "arrow":
    default:
      return (
        <svg {...common}>
          <path d="M5 12h13M13 6l6 6-6 6" />
        </svg>
      );
  }
}

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <Image
          src={heroPortrait}
          alt="Smiling client with luminous skin"
          className="heroImage"
          priority
          sizes="100vw"
          fill
        />
        <div className="heroWash" />
        <div className="heroGrid" />

        <header className="siteHeader" aria-label="Primary">
          <a className="brand" href="#top" aria-label="Dermatix home">
            <span className="brandMark">D</span>
            <span>Dermatix</span>
          </a>
          <nav className="navLinks" aria-label="Main navigation">
            <a href="#treatments">Treatments</a>
            <a href="#consult">Consult</a>
            <a href="#location">Location</a>
          </nav>
          <a className="headerCta" href="tel:19056058444">
            <Icon name="phone" />
            Call
          </a>
        </header>

        <div className="heroInner">
          <div className="heroCopy">
            <p className="eyebrow">Dermatix Clinic Woodbridge</p>
            <h1>Medical aesthetics with a lighter touch.</h1>
            <p className="heroLead">
              Personalized injectables, skin renewal, HIFU, PRP, laser hair
              removal, and body contouring in Woodbridge.
            </p>
            <div className="heroActions" aria-label="Booking actions">
              <a className="button primary" href="#book">
                <Icon name="calendar" />
                Book consultation
              </a>
              <a className="button secondary" href="#treatments">
                View treatments
                <Icon name="arrow" />
              </a>
            </div>
          </div>

          <div className="heroPanel" aria-label="Clinic highlights">
            <div className="panelTopline">
              <span>Consult-first planning</span>
              <Icon name="spark" />
            </div>
            <div className="panelMeter">
              <span style={{ width: "28%" }} />
              <span style={{ width: "64%" }} />
              <span style={{ width: "44%" }} />
            </div>
            <div className="panelRows">
              <span>Skin quality</span>
              <span>Facial balance</span>
              <span>Downtime fit</span>
            </div>
          </div>

          <div className="quickBook" id="book">
            <div>
              <span>New patient consultation</span>
              <strong>Call 1-905-605-8444</strong>
            </div>
            <a aria-label="Email Dermatix Clinic" href="mailto:clinic@dermatixclinic.com">
              <Icon name="mail" />
            </a>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Available services">
        {services.map((service) => (
          <a href="#consult" key={service}>
            <Icon name="plus" />
            {service}
          </a>
        ))}
      </section>

      <section className="intro sectionPad">
        <div className="sectionKicker">Aesthetic medicine, edited</div>
        <div className="introGrid">
          <h2>Designed for people who want visible care without looking rewritten.</h2>
          <p>
            Dermatix brings high-touch consultation to high-performance
            treatments. The experience is streamlined, visual, and specific:
            choose a goal, map the plan, then build results with treatments
            that fit your face, schedule, and comfort level.
          </p>
        </div>
      </section>

      <section className="editorialBand">
        <Image
          src={editorialPortrait}
          alt="Editorial beauty portrait"
          className="editorialImage"
          sizes="100vw"
        />
        <div className="editorialOverlay">
          <div className="statTile">
            <strong>10</strong>
            <span>Core treatment pathways</span>
          </div>
          <div className="statTile light">
            <strong>1:1</strong>
            <span>Consultation before plan</span>
          </div>
          <div className="statTile blue">
            <strong>ON</strong>
            <span>Woodbridge, Ontario</span>
          </div>
        </div>
      </section>

      <section className="treatments sectionPad" id="treatments">
        <div className="sectionHead">
          <div>
            <p className="eyebrow">Treatment menu</p>
            <h2>Pick your entry point.</h2>
          </div>
          <a className="textLink" href="#consult">
            Start with a consult
            <Icon name="arrow" />
          </a>
        </div>

        <div className="treatmentGrid">
          {treatments.map((item) => (
            <article className={`treatmentCard ${item.tone}`} key={item.name}>
              <div className="treatmentMedia">
                <Image src={item.image} alt="" fill sizes="(max-width: 900px) 100vw, 25vw" />
                <div className="measureOverlay" />
              </div>
              <div className="treatmentBody">
                <span>{item.tag}</span>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="protocol sectionPad">
        <div className="protocolCopy">
          <p className="eyebrow">The Dermatix sequence</p>
          <h2>Clinical polish, not assembly-line aesthetics.</h2>
          <p>
            The best aesthetic work is rarely one appointment in isolation.
            Dermatix packages services around skin goals, facial harmony, and
            lifestyle timing so the plan feels natural from the first consult.
          </p>
          <div className="proofList" aria-label="Consultation benefits">
            <span>
              <Icon name="check" />
              Goal-led treatment planning
            </span>
            <span>
              <Icon name="check" />
              Clear timing and aftercare
            </span>
            <span>
              <Icon name="check" />
              Skin, injectable, and device options
            </span>
          </div>
        </div>

        <div className="protocolRail">
          {moments.map((moment, index) => (
            <article className="moment" key={moment.title}>
              <Image src={moment.image} alt="" fill sizes="(max-width: 900px) 100vw, 30vw" />
              <div>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{moment.title}</h3>
                <p>{moment.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="consult sectionPad" id="consult">
        <div className="consultShell">
          <div className="consultCopy">
            <p className="eyebrow">Book new patient consultation</p>
            <h2>Tell us what you want to refine.</h2>
            <p>
              Send a quick inquiry or call the clinic. We will help match your
              goal with the right starting point: injectables, skin resurfacing,
              PRP, HIFU, laser hair removal, cryolipolysis, Hydrafacial, or a
              combination plan.
            </p>
            <div className="contactStack">
              <a href="tel:19056058444">
                <Icon name="phone" />
                1-905-605-8444
              </a>
              <a href="mailto:clinic@dermatixclinic.com">
                <Icon name="mail" />
                clinic@dermatixclinic.com
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=10%20-%20110%20Ansley%20Grove%20Rd%20Woodbridge%20ON%20L4L%203R1"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="map" />
                10 - 110 Ansley Grove Rd.
              </a>
            </div>
          </div>

          <form
            className="inquiryForm"
            action="mailto:clinic@dermatixclinic.com"
            method="post"
            encType="text/plain"
          >
            <label>
              Name
              <input name="name" type="text" placeholder="Your name" />
            </label>
            <label>
              Contact
              <input name="contact" type="text" placeholder="Phone or email" />
            </label>
            <label>
              Primary interest
              <select name="service" defaultValue="">
                <option value="" disabled>
                  Choose a treatment
                </option>
                {services.map((service) => (
                  <option key={service}>{service}</option>
                ))}
              </select>
            </label>
            <label>
              Notes
              <textarea name="notes" placeholder="Goals, timing, or questions" />
            </label>
            <button type="submit">
              <Icon name="arrow" />
              Send inquiry
            </button>
          </form>
        </div>
      </section>

      <section className="location sectionPad" id="location">
        <div className="mapPanel">
          <div className="mapSurface">
            <div className="mapLines" />
            <div className="pin">
              <Icon name="map" />
            </div>
          </div>
          <div className="locationDetails">
            <p className="eyebrow">Visit Dermatix</p>
            <h2>Woodbridge clinic location.</h2>
            <address>
              Dermatix Clinic Woodbridge
              <br />
              10 - 110 Ansley Grove Rd.
              <br />
              Woodbridge, ON L4L 3R1
            </address>
            <div className="locationActions">
              <a
                className="button primary"
                href="https://www.google.com/maps/search/?api=1&query=10%20-%20110%20Ansley%20Grove%20Rd%20Woodbridge%20ON%20L4L%203R1"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="map" />
                Open map
              </a>
              <a className="button secondary" href="tel:19056058444">
                <Icon name="phone" />
                Call clinic
              </a>
            </div>
            <p className="finePrint">
              Tel: 1-905-605-8444 | Fax: 1-905-605-2520
            </p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#top" aria-label="Dermatix home">
          <span className="brandMark">D</span>
          <span>Dermatix</span>
        </a>
        <div>
          <a href="mailto:clinic@dermatixclinic.com">clinic@dermatixclinic.com</a>
          <span>Woodbridge, ON</span>
        </div>
      </footer>
    </main>
  );
}
