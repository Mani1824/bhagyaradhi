import { useState, useEffect, useRef } from "react";

const ADMIN_PASSWORD = "Bhagyaradhi@2024";

const defaultData = {
  heroImage: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80",
  heroTitle: "Bhagyaradhi Degree College",
  heroSubtitle: "Empowering Futures Through Excellence in Commerce & Arts Education",
  heroTagline: "Affiliated to Osmania University | NAAC Accredited",
  admissionDate: "2025-05-31",
  examDate: "2025-06-15",
  resultDate: "2025-07-10",
  orientationDate: "2025-07-20",
  aboutImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
  galleryImages: [
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
    "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80",
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80",
  ],
  address: "MPR Complex, Near Hotel Aishwarya Inn, IDPL Colony, Surya Nagar, Chintal Road, Chintal, Hyderabad - 500054, Telangana",
  phone: "+91 040-5413408",
  email: "info@bhagyaradhicollege.ac.in",
  principalMessage: "At Bhagyaradhi Degree College, we are committed to nurturing young minds with quality education, strong values, and practical skills that prepare them for a dynamic world.",
};

const NAV_LINKS = ["Home", "About", "Courses", "Gallery", "Dates", "Contact"];

const COURSES = [
  { name: "B.Com (General)", icon: "ti-briefcase", desc: "3-year undergraduate commerce programme with core business subjects." },
  { name: "B.Com (Computers)", icon: "ti-device-laptop", desc: "Commerce integrated with computer applications for the digital era." },
  { name: "BBA", icon: "ti-chart-bar", desc: "Bachelor of Business Administration – leadership & management focus." },
  { name: "B.Sc (MPC)", icon: "ti-atom", desc: "Maths, Physics & Chemistry – science stream undergraduate degree." },
  { name: "B.A (HEP)", icon: "ti-book", desc: "History, Economics & Political Science for humanities students." },
  { name: "B.Com (Tax)", icon: "ti-receipt", desc: "Specialised commerce programme with taxation & finance electives." },
];

function formatDate(iso) {
  if (!iso) return "TBA";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export default function App() {
  const [data, setData] = useState(defaultData);
  const [activeSection, setActiveSection] = useState("Home");
  const [adminOpen, setAdminOpen] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [pwInput, setPwInput] = useState("");
  const [pwError, setPwError] = useState("");
  const [editData, setEditData] = useState(null);
  const [saved, setSaved] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const sectionRefs = {
    Home: useRef(null),
    About: useRef(null),
    Courses: useRef(null),
    Gallery: useRef(null),
    Dates: useRef(null),
    Contact: useRef(null),
  };

  function scrollTo(section) {
    sectionRefs[section]?.current?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(section);
    setMobileMenu(false);
  }

  function openAdmin() {
    setAdminOpen(true);
    if (authed) setEditData({ ...data });
  }

  function handleLogin(e) {
    e.preventDefault();
    if (pwInput === ADMIN_PASSWORD) {
      setAuthed(true);
      setPwError("");
      setEditData({ ...data });
    } else {
      setPwError("Incorrect password. Please try again.");
    }
  }

  function handleSave() {
    setData({ ...editData });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function updateEdit(field, value) {
    setEditData(prev => ({ ...prev, [field]: value }));
  }

  function updateGallery(idx, value) {
    const imgs = [...editData.galleryImages];
    imgs[idx] = value;
    setEditData(prev => ({ ...prev, galleryImages: imgs }));
  }

  const navStyle = {
    position: "sticky", top: 0, zIndex: 100,
    background: "#0f2a5e", borderBottom: "3px solid #e8b400",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 2rem", height: 64,
  };

  const linkStyle = (active) => ({
    color: active ? "#e8b400" : "#fff",
    fontWeight: active ? 700 : 500,
    fontSize: 14, cursor: "pointer",
    borderBottom: active ? "2px solid #e8b400" : "2px solid transparent",
    paddingBottom: 4, letterSpacing: "0.04em", textTransform: "uppercase",
  });

  const sectionStyle = {
    padding: "60px 5vw",
    maxWidth: 1100, margin: "0 auto",
  };

  const cardStyle = {
    background: "#fff", border: "1px solid #e2e8f0",
    borderRadius: 12, padding: "1.5rem",
    boxShadow: "0 2px 12px rgba(15,42,94,0.08)",
  };

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#f7f8fc", minHeight: "100vh", color: "#1a1a2e" }}>

      {/* NAV */}
      <nav style={navStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => scrollTo("Home")}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#e8b400", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <i className="ti ti-school" style={{ color: "#0f2a5e", fontSize: 20 }} aria-hidden="true" />
          </div>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 18, letterSpacing: "0.01em" }}>Bhagyaradhi</span>
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          {NAV_LINKS.map(l => (
            <span key={l} style={linkStyle(activeSection === l)} onClick={() => scrollTo(l)}>{l}</span>
          ))}
          <button onClick={openAdmin} style={{ background: "#e8b400", color: "#0f2a5e", border: "none", borderRadius: 6, padding: "6px 14px", fontWeight: 700, fontSize: 13, cursor: "pointer", letterSpacing: "0.04em" }}>
            <i className="ti ti-settings" style={{ marginRight: 4, fontSize: 14 }} aria-hidden="true" />ADMIN
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div ref={sectionRefs.Home} style={{ position: "relative", minHeight: "88vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <img src={data.heroImage} alt="Hero" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(15,42,94,0.92) 50%, rgba(15,42,94,0.5))" }} />
        <div style={{ position: "relative", zIndex: 2, padding: "0 8vw", maxWidth: 700 }}>
          <div style={{ display: "inline-block", background: "#e8b400", color: "#0f2a5e", fontSize: 12, fontWeight: 700, padding: "4px 14px", borderRadius: 4, marginBottom: 20, letterSpacing: "0.1em", textTransform: "uppercase" }}>
            {data.heroTagline}
          </div>
          <h1 style={{ color: "#fff", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.2, margin: "0 0 1rem" }}>
            {data.heroTitle}
          </h1>
          <p style={{ color: "#c8d4f0", fontSize: "clamp(1rem, 2vw, 1.25rem)", lineHeight: 1.6, marginBottom: 32 }}>
            {data.heroSubtitle}
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("Courses")} style={{ background: "#e8b400", color: "#0f2a5e", border: "none", borderRadius: 6, padding: "12px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
              Explore Courses
            </button>
            <button onClick={() => scrollTo("Contact")} style={{ background: "transparent", color: "#fff", border: "2px solid #fff", borderRadius: 6, padding: "12px 28px", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>
              Contact Us
            </button>
          </div>
        </div>
        {/* Admission date badge */}
        <div style={{ position: "absolute", bottom: 32, right: "5vw", background: "#e8b400", color: "#0f2a5e", borderRadius: 10, padding: "14px 22px", textAlign: "center", zIndex: 2 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>Admissions Open</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>Apply by {formatDate(data.admissionDate)}</div>
        </div>
      </div>

      {/* ABOUT */}
      <div ref={sectionRefs.About} style={{ background: "#fff" }}>
        <div style={{ ...sectionStyle, display: "flex", gap: 60, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 340px" }}>
            <span style={{ color: "#e8b400", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em" }}>About Us</span>
            <h2 style={{ color: "#0f2a5e", fontSize: "2rem", margin: "8px 0 20px", fontWeight: 700 }}>Shaping Careers Since Decades</h2>
            <p style={{ color: "#444", lineHeight: 1.8, marginBottom: 20 }}>
              {data.principalMessage}
            </p>
            <p style={{ color: "#555", lineHeight: 1.8 }}>
              Located in the heart of Chintal, Hyderabad, Bhagyaradhi Degree College is affiliated to Osmania University and offers a range of undergraduate programmes in Commerce, Arts and Science. Our dedicated faculty, modern infrastructure, and student-centric approach make us a preferred choice for higher education in Telangana.
            </p>
            <div style={{ display: "flex", gap: 32, marginTop: 28 }}>
              {[["2000+", "Alumni"], ["30+", "Faculty"], ["6", "Programmes"], ["98%", "Pass Rate"]].map(([v, l]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 26, fontWeight: 700, color: "#0f2a5e" }}>{v}</div>
                  <div style={{ fontSize: 13, color: "#888", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: "1 1 320px" }}>
            <img src={data.aboutImage} alt="About" style={{ width: "100%", borderRadius: 12, objectFit: "cover", height: 360, boxShadow: "0 8px 32px rgba(15,42,94,0.15)" }} />
          </div>
        </div>
      </div>

      {/* COURSES */}
      <div ref={sectionRefs.Courses} style={{ background: "#f0f4fb" }}>
        <div style={sectionStyle}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <span style={{ color: "#e8b400", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em" }}>Academic Programmes</span>
            <h2 style={{ color: "#0f2a5e", fontSize: "2rem", margin: "8px 0 0", fontWeight: 700 }}>Our Courses</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {COURSES.map(c => (
              <div key={c.name} style={{ ...cardStyle, borderLeft: "4px solid #0f2a5e" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <div style={{ background: "#0f2a5e", width: 40, height: 40, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <i className={`ti ${c.icon}`} style={{ color: "#e8b400", fontSize: 20 }} aria-hidden="true" />
                  </div>
                  <h3 style={{ margin: 0, color: "#0f2a5e", fontSize: 16, fontWeight: 700 }}>{c.name}</h3>
                </div>
                <p style={{ color: "#555", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* GALLERY */}
      <div ref={sectionRefs.Gallery} style={{ background: "#fff" }}>
        <div style={sectionStyle}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <span style={{ color: "#e8b400", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em" }}>Campus Life</span>
            <h2 style={{ color: "#0f2a5e", fontSize: "2rem", margin: "8px 0 0", fontWeight: 700 }}>Gallery</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            {data.galleryImages.map((img, i) => (
              <div key={i} style={{ borderRadius: 10, overflow: "hidden", height: 220 }}>
                <img src={img} alt={`Gallery ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.3s" }}
                  onMouseOver={e => e.currentTarget.style.transform = "scale(1.04)"}
                  onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* IMPORTANT DATES */}
      <div ref={sectionRefs.Dates} style={{ background: "#0f2a5e" }}>
        <div style={sectionStyle}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <span style={{ color: "#e8b400", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em" }}>Academic Calendar</span>
            <h2 style={{ color: "#fff", fontSize: "2rem", margin: "8px 0 0", fontWeight: 700 }}>Important Dates</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
            {[
              { label: "Admission Last Date", date: data.admissionDate, icon: "ti-calendar-plus" },
              { label: "Examination Date", date: data.examDate, icon: "ti-writing" },
              { label: "Results Date", date: data.resultDate, icon: "ti-trophy" },
              { label: "Orientation Day", date: data.orientationDate, icon: "ti-users" },
            ].map(d => (
              <div key={d.label} style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(232,180,0,0.3)", borderRadius: 12, padding: "1.5rem", textAlign: "center" }}>
                <i className={`ti ${d.icon}`} style={{ color: "#e8b400", fontSize: 32, marginBottom: 12, display: "block" }} aria-hidden="true" />
                <div style={{ color: "#c8d4f0", fontSize: 13, marginBottom: 6 }}>{d.label}</div>
                <div style={{ color: "#fff", fontSize: 18, fontWeight: 700 }}>{formatDate(d.date)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CONTACT */}
      <div ref={sectionRefs.Contact} style={{ background: "#f7f8fc" }}>
        <div style={sectionStyle}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <span style={{ color: "#e8b400", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em" }}>Get in Touch</span>
            <h2 style={{ color: "#0f2a5e", fontSize: "2rem", margin: "8px 0 0", fontWeight: 700 }}>Contact Us</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {[
              { icon: "ti-map-pin", label: "Address", value: data.address },
              { icon: "ti-phone", label: "Phone", value: data.phone },
              { icon: "ti-mail", label: "Email", value: data.email },
            ].map(c => (
              <div key={c.label} style={{ ...cardStyle, display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ background: "#0f2a5e", width: 44, height: 44, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <i className={`ti ${c.icon}`} style={{ color: "#e8b400", fontSize: 20 }} aria-hidden="true" />
                </div>
                <div>
                  <div style={{ color: "#888", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>{c.label}</div>
                  <div style={{ color: "#1a1a2e", fontSize: 14, lineHeight: 1.6 }}>{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background: "#071830", color: "#8899bb", textAlign: "center", padding: "24px 20px", fontSize: 13 }}>
        <div style={{ color: "#e8b400", fontWeight: 700, fontSize: 16, marginBottom: 6 }}>Bhagyaradhi Degree College</div>
        © {new Date().getFullYear()} Bhagyaradhi Degree College, Hyderabad. All Rights Reserved.
        <span style={{ margin: "0 8px", color: "#4466aa" }}>|</span>
        <span style={{ cursor: "pointer", color: "#aab8d0" }} onClick={openAdmin}>Admin Panel</span>
      </footer>

      {/* ADMIN MODAL */}
      {adminOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div style={{ background: "#fff", borderRadius: 14, width: "100%", maxWidth: 680, maxHeight: "90vh", overflow: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
            {/* Admin header */}
            <div style={{ background: "#0f2a5e", padding: "18px 24px", borderRadius: "14px 14px 0 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <i className="ti ti-settings" style={{ color: "#e8b400", fontSize: 22 }} aria-hidden="true" />
                <span style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>Admin Panel</span>
              </div>
              <button onClick={() => { setAdminOpen(false); setPwInput(""); setPwError(""); }} style={{ background: "none", border: "none", color: "#aab8d0", cursor: "pointer", fontSize: 22 }}>
                <i className="ti ti-x" aria-hidden="true" />
              </button>
            </div>

            {!authed ? (
              <div style={{ padding: 40, textAlign: "center" }}>
                <i className="ti ti-lock" style={{ fontSize: 48, color: "#0f2a5e", marginBottom: 12, display: "block" }} aria-hidden="true" />
                <h3 style={{ color: "#0f2a5e", marginBottom: 6 }}>Admin Access</h3>
                <p style={{ color: "#777", marginBottom: 24, fontSize: 14 }}>Enter the admin password to continue</p>
                <form onSubmit={handleLogin}>
                  <input type="password" placeholder="Enter password" value={pwInput} onChange={e => setPwInput(e.target.value)}
                    style={{ width: "100%", maxWidth: 320, padding: "10px 16px", borderRadius: 8, border: "1.5px solid #ddd", fontSize: 15, marginBottom: 10, boxSizing: "border-box" }} />
                  {pwError && <div style={{ color: "#c0392b", fontSize: 13, marginBottom: 10 }}>{pwError}</div>}
                  <br />
                  <button type="submit" style={{ background: "#0f2a5e", color: "#fff", border: "none", borderRadius: 8, padding: "10px 32px", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
                    Login
                  </button>
                </form>
              </div>
            ) : (
              <div style={{ padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <span style={{ color: "#0f2a5e", fontWeight: 700, fontSize: 16 }}>Edit Website Content</span>
                  <div style={{ display: "flex", gap: 10 }}>
                    {saved && <span style={{ color: "green", fontSize: 13, fontWeight: 600 }}>✓ Saved!</span>}
                    <button onClick={handleSave} style={{ background: "#0f2a5e", color: "#fff", border: "none", borderRadius: 8, padding: "8px 20px", fontWeight: 700, cursor: "pointer" }}>
                      Save Changes
                    </button>
                    <button onClick={() => { setAuthed(false); setAdminOpen(false); }} style={{ background: "none", border: "1px solid #ddd", borderRadius: 8, padding: "8px 14px", color: "#666", cursor: "pointer" }}>
                      Logout
                    </button>
                  </div>
                </div>

                {/* Section: Hero */}
                <Section title="Hero Section" icon="ti-photo">
                  <Field label="Hero Image URL">
                    <input value={editData.heroImage} onChange={e => updateEdit("heroImage", e.target.value)} style={inputStyle} />
                    {editData.heroImage && <img src={editData.heroImage} alt="preview" style={{ marginTop: 8, width: "100%", height: 120, objectFit: "cover", borderRadius: 6 }} />}
                  </Field>
                  <Field label="Hero Title">
                    <input value={editData.heroTitle} onChange={e => updateEdit("heroTitle", e.target.value)} style={inputStyle} />
                  </Field>
                  <Field label="Hero Subtitle">
                    <input value={editData.heroSubtitle} onChange={e => updateEdit("heroSubtitle", e.target.value)} style={inputStyle} />
                  </Field>
                  <Field label="Tagline (badge text)">
                    <input value={editData.heroTagline} onChange={e => updateEdit("heroTagline", e.target.value)} style={inputStyle} />
                  </Field>
                </Section>

                {/* Section: Dates */}
                <Section title="Important Dates" icon="ti-calendar">
                  <Field label="Admission Last Date">
                    <input type="date" value={editData.admissionDate} onChange={e => updateEdit("admissionDate", e.target.value)} style={inputStyle} />
                  </Field>
                  <Field label="Examination Date">
                    <input type="date" value={editData.examDate} onChange={e => updateEdit("examDate", e.target.value)} style={inputStyle} />
                  </Field>
                  <Field label="Results Date">
                    <input type="date" value={editData.resultDate} onChange={e => updateEdit("resultDate", e.target.value)} style={inputStyle} />
                  </Field>
                  <Field label="Orientation Day">
                    <input type="date" value={editData.orientationDate} onChange={e => updateEdit("orientationDate", e.target.value)} style={inputStyle} />
                  </Field>
                </Section>

                {/* Section: About */}
                <Section title="About Section" icon="ti-info-circle">
                  <Field label="About Image URL">
                    <input value={editData.aboutImage} onChange={e => updateEdit("aboutImage", e.target.value)} style={inputStyle} />
                    {editData.aboutImage && <img src={editData.aboutImage} alt="preview" style={{ marginTop: 8, width: "100%", height: 100, objectFit: "cover", borderRadius: 6 }} />}
                  </Field>
                  <Field label="Principal's Message">
                    <textarea value={editData.principalMessage} onChange={e => updateEdit("principalMessage", e.target.value)} rows={3} style={{ ...inputStyle, resize: "vertical" }} />
                  </Field>
                </Section>

                {/* Section: Gallery */}
                <Section title="Gallery Images" icon="ti-layout-grid">
                  {editData.galleryImages.map((img, i) => (
                    <Field key={i} label={`Gallery Image ${i + 1} URL`}>
                      <input value={img} onChange={e => updateGallery(i, e.target.value)} style={inputStyle} />
                      {img && <img src={img} alt={`gallery ${i}`} style={{ marginTop: 6, width: "100%", height: 80, objectFit: "cover", borderRadius: 6 }} />}
                    </Field>
                  ))}
                </Section>

                {/* Section: Contact */}
                <Section title="Contact Info" icon="ti-map-pin">
                  <Field label="Address">
                    <textarea value={editData.address} onChange={e => updateEdit("address", e.target.value)} rows={2} style={{ ...inputStyle, resize: "vertical" }} />
                  </Field>
                  <Field label="Phone">
                    <input value={editData.phone} onChange={e => updateEdit("phone", e.target.value)} style={inputStyle} />
                  </Field>
                  <Field label="Email">
                    <input value={editData.email} onChange={e => updateEdit("email", e.target.value)} style={inputStyle} />
                  </Field>
                </Section>

                <button onClick={handleSave} style={{ width: "100%", background: "#0f2a5e", color: "#fff", border: "none", borderRadius: 8, padding: "12px", fontSize: 15, fontWeight: 700, cursor: "pointer", marginTop: 8 }}>
                  {saved ? "✓ Saved Successfully!" : "Save All Changes"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "8px 12px", borderRadius: 6,
  border: "1px solid #dde", fontSize: 14, boxSizing: "border-box",
  fontFamily: "inherit",
};

function Section({ title, icon, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ marginBottom: 20, border: "1px solid #e8eef8", borderRadius: 10, overflow: "hidden" }}>
      <div onClick={() => setOpen(o => !o)} style={{ background: "#f0f4fb", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <i className={`ti ${icon}`} style={{ color: "#0f2a5e", fontSize: 18 }} aria-hidden="true" />
          <span style={{ fontWeight: 700, color: "#0f2a5e", fontSize: 14 }}>{title}</span>
        </div>
        <i className={`ti ti-chevron-${open ? "up" : "down"}`} style={{ color: "#666" }} aria-hidden="true" />
      </div>
      {open && <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12 }}>{children}</div>}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#555", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</label>
      {children}
    </div>
  );
}
