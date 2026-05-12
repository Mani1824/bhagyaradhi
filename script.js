/* =========================================================
   Bhagyaradhi Degree College — App Script
   Requires React 18 + ReactDOM 18 (loaded via index.html)
   ========================================================= */

const { useState, useRef, useEffect } = React;

// ── Constants ───────────────────────────────────────────
const ADMIN_PASSWORD = "Bhagyaradhi@2024";
const STORAGE_KEY    = "bhagyaradhi_data";

const defaultData = {
  heroImage:    "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80",
  heroTitle:    "Bhagyaradhi Degree College",
  heroSubtitle: "Empowering Futures Through Excellence in Commerce & Arts Education",
  heroTagline:  "Affiliated to Osmania University | NAAC Accredited",
  admissionDate:   "2025-05-31",
  examDate:        "2025-06-15",
  resultDate:      "2025-07-10",
  orientationDate: "2025-07-20",
  aboutImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
  galleryImages: [
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
    "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80",
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80",
  ],
  address: "MPR Complex, Near Hotel Aishwarya Inn, IDPL Colony, Surya Nagar, Chintal Road, Chintal, Hyderabad - 500054, Telangana",
  phone:   "+91 040-5413408",
  email:   "info@bhagyaradhicollege.ac.in",
  principalMessage:
    "At Bhagyaradhi Degree College, we are committed to nurturing young minds with quality education, strong values, and practical skills that prepare them for a dynamic world.",
};

const NAV_LINKS = ["Home", "About", "Courses", "Gallery", "Dates", "Contact"];

const COURSES = [
  { name: "B.Com (General)",   icon: "ti-briefcase",     desc: "3-year undergraduate commerce programme with core business subjects." },
  { name: "B.Com (Computers)", icon: "ti-device-laptop", desc: "Commerce integrated with computer applications for the digital era." },
  { name: "BBA",               icon: "ti-chart-bar",     desc: "Bachelor of Business Administration – leadership & management focus." },
  { name: "B.Sc (MPC)",        icon: "ti-atom",          desc: "Maths, Physics & Chemistry – science stream undergraduate degree." },
  { name: "B.A (HEP)",         icon: "ti-book",          desc: "History, Economics & Political Science for humanities students." },
  { name: "B.Com (Tax)",       icon: "ti-receipt",       desc: "Specialised commerce programme with taxation & finance electives." },
];

// ── Helpers ──────────────────────────────────────────────
function formatDate(iso) {
  if (!iso) return "TBA";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = e => resolve(e.target.result);
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaultData, ...JSON.parse(raw) };
  } catch (_) {}
  return defaultData;
}

// ── Main App ─────────────────────────────────────────────
function App() {
  const [data,          setData]          = useState(loadData);
  const [activeSection, setActiveSection] = useState("Home");
  const [adminOpen,     setAdminOpen]     = useState(false);
  const [authed,        setAuthed]        = useState(false);
  const [pwInput,       setPwInput]       = useState("");
  const [pwError,       setPwError]       = useState("");
  const [editData,      setEditData]      = useState(null);
  const [saved,         setSaved]         = useState(false);

  const sectionRefs = {
    Home:    useRef(null),
    About:   useRef(null),
    Courses: useRef(null),
    Gallery: useRef(null),
    Dates:   useRef(null),
    Contact: useRef(null),
  };

  function scrollTo(section) {
    sectionRefs[section]?.current?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(section);
  }

  function openAdmin() {
    setAdminOpen(true);
    if (authed) setEditData({ ...data, galleryImages: [...data.galleryImages] });
  }

  function handleLogin(e) {
    e.preventDefault();
    if (pwInput === ADMIN_PASSWORD) {
      setAuthed(true);
      setPwError("");
      setEditData({ ...data, galleryImages: [...data.galleryImages] });
    } else {
      setPwError("Incorrect password. Please try again.");
    }
  }

  function handleSave() {
    setData({ ...editData });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(editData)); } catch (_) {}
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function updateEdit(field, value) {
    setEditData(prev => ({ ...prev, [field]: value }));
  }

  async function handleSingleFileUpload(field, file) {
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataURL(file);
      setEditData(prev => ({ ...prev, [field]: dataUrl }));
    } catch (_) {}
  }

  function updateGalleryUrl(idx, value) {
    const imgs = [...editData.galleryImages];
    imgs[idx] = value;
    setEditData(prev => ({ ...prev, galleryImages: imgs }));
  }

  async function handleGalleryFileUpload(idx, file) {
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataURL(file);
      const imgs = [...editData.galleryImages];
      imgs[idx] = dataUrl;
      setEditData(prev => ({ ...prev, galleryImages: imgs }));
    } catch (_) {}
  }

  function addGallerySlot() {
    setEditData(prev => ({ ...prev, galleryImages: [...prev.galleryImages, ""] }));
  }

  function removeGallerySlot(idx) {
    setEditData(prev => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== idx),
    }));
  }

  return (
    <div>

      {/* ── NAV ─────────────────────────────────────── */}
      <nav className="nav">
        <div className="nav-logo" onClick={() => scrollTo("Home")}>
          <div className="nav-logo-icon">
            <i className="ti ti-school" aria-hidden="true" />
          </div>
          <span className="nav-logo-text">Bhagyaradhi</span>
        </div>
        <div className="nav-links">
          {NAV_LINKS.map(l => (
            <span key={l} className={`nav-link${activeSection === l ? " active" : ""}`} onClick={() => scrollTo(l)}>
              {l}
            </span>
          ))}
          <button className="btn-admin" onClick={openAdmin}>
            <i className="ti ti-settings" aria-hidden="true" />ADMIN
          </button>
        </div>
      </nav>

      {/* ── HERO ────────────────────────────────────── */}
      <div ref={sectionRefs.Home} className="hero">
        <img src={data.heroImage} alt="Hero" className="hero-img" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">{data.heroTagline}</div>
          <h1 className="hero-title">{data.heroTitle}</h1>
          <p className="hero-subtitle">{data.heroSubtitle}</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => scrollTo("Courses")}>Explore Courses</button>
            <button className="btn-outline"  onClick={() => scrollTo("Contact")}>Contact Us</button>
          </div>
        </div>
        <div className="hero-admission-badge">
          <div className="hero-admission-label">Admissions Open</div>
          <div className="hero-admission-date">Apply by {formatDate(data.admissionDate)}</div>
        </div>
      </div>

      {/* ── ABOUT ───────────────────────────────────── */}
      <div ref={sectionRefs.About} className="about-section">
        <div className="section about-inner">
          <div className="about-text">
            <span className="section-eyebrow">About Us</span>
            <h2>Shaping Careers Since Decades</h2>
            <p className="p1">{data.principalMessage}</p>
            <p className="p2">
              Located in the heart of Chintal, Hyderabad, Bhagyaradhi Degree College is affiliated
              to Osmania University and offers a range of undergraduate programmes in Commerce, Arts
              and Science. Our dedicated faculty, modern infrastructure, and student-centric approach
              make us a preferred choice for higher education in Telangana.
            </p>
            <div className="about-stats">
              {[["2000+","Alumni"],["30+","Faculty"],["6","Programmes"],["98%","Pass Rate"]].map(([v,l]) => (
                <div key={l} className="stat">
                  <div className="stat-value">{v}</div>
                  <div className="stat-label">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-img-wrap">
            <img src={data.aboutImage} alt="About" className="about-img" />
          </div>
        </div>
      </div>

      {/* ── COURSES ─────────────────────────────────── */}
      <div ref={sectionRefs.Courses} className="courses-section">
        <div className="section">
          <div className="section-header">
            <span className="section-eyebrow">Academic Programmes</span>
            <h2 className="section-title">Our Courses</h2>
          </div>
          <div className="courses-grid">
            {COURSES.map(c => (
              <div key={c.name} className="card course-card">
                <div className="course-header">
                  <div className="course-icon-wrap">
                    <i className={`ti ${c.icon}`} aria-hidden="true" />
                  </div>
                  <h3 className="course-name">{c.name}</h3>
                </div>
                <p className="course-desc">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── GALLERY ─────────────────────────────────── */}
      <div ref={sectionRefs.Gallery} className="gallery-section">
        <div className="section">
          <div className="section-header">
            <span className="section-eyebrow">Campus Life</span>
            <h2 className="section-title">Gallery</h2>
          </div>
          <div className="gallery-grid">
            {data.galleryImages.filter(Boolean).map((img, i) => (
              <div key={i} className="gallery-item">
                <img src={img} alt={`Gallery ${i + 1}`} className="gallery-img" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── IMPORTANT DATES ─────────────────────────── */}
      <div ref={sectionRefs.Dates} className="dates-section">
        <div className="section">
          <div className="section-header">
            <span className="section-eyebrow">Academic Calendar</span>
            <h2 className="section-title section-title-white">Important Dates</h2>
          </div>
          <div className="dates-grid">
            {[
              { label: "Admission Last Date", date: data.admissionDate,   icon: "ti-calendar-plus" },
              { label: "Examination Date",    date: data.examDate,        icon: "ti-writing"       },
              { label: "Results Date",        date: data.resultDate,      icon: "ti-trophy"        },
              { label: "Orientation Day",     date: data.orientationDate, icon: "ti-users"         },
            ].map(d => (
              <div key={d.label} className="date-card">
                <i className={`ti ${d.icon} date-icon`} aria-hidden="true" />
                <div className="date-label">{d.label}</div>
                <div className="date-value">{formatDate(d.date)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CONTACT ─────────────────────────────────── */}
      <div ref={sectionRefs.Contact} className="contact-section">
        <div className="section">
          <div className="section-header">
            <span className="section-eyebrow">Get in Touch</span>
            <h2 className="section-title">Contact Us</h2>
          </div>
          <div className="contact-grid">
            {[
              { icon: "ti-map-pin", label: "Address", value: data.address },
              { icon: "ti-phone",   label: "Phone",   value: data.phone   },
              { icon: "ti-mail",    label: "Email",   value: data.email   },
            ].map(c => (
              <div key={c.label} className="card contact-card">
                <div className="contact-icon-wrap">
                  <i className={`ti ${c.icon}`} aria-hidden="true" />
                </div>
                <div>
                  <div className="contact-label">{c.label}</div>
                  <div className="contact-value">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FOOTER ──────────────────────────────────── */}
      <footer>
        <div className="footer-name">Bhagyaradhi Degree College</div>
        {new Date().getFullYear()} Bhagyaradhi Degree College, Hyderabad. All Rights Reserved.
        <span className="footer-divider">|</span>
        <span className="footer-admin-link" onClick={openAdmin}>Admin Panel</span>
      </footer>

      {/* ── ADMIN MODAL ─────────────────────────────── */}
      {adminOpen && (
        <div className="modal-overlay">
          <div className="modal-box">

            <div className="modal-header">
              <div className="modal-header-left">
                <i className="ti ti-settings" aria-hidden="true" />
                <span className="modal-title">Admin Panel</span>
              </div>
              <button className="modal-close" onClick={() => { setAdminOpen(false); setPwInput(""); setPwError(""); }}>
                <i className="ti ti-x" aria-hidden="true" />
              </button>
            </div>

            {!authed ? (
              <div className="login-body">
                <i className="ti ti-lock login-icon" aria-hidden="true" />
                <h3>Admin Access</h3>
                <p>Enter the admin password to continue</p>
                <form onSubmit={handleLogin}>
                  <input type="password" placeholder="Enter password" value={pwInput}
                    onChange={e => setPwInput(e.target.value)} className="login-input" />
                  {pwError && <div className="login-error">{pwError}</div>}
                  <br />
                  <button type="submit" className="btn-login">Login</button>
                </form>
              </div>

            ) : (
              <div className="editor-body">
                <div className="editor-top">
                  <span className="editor-heading">Edit Website Content</span>
                  <div className="editor-actions">
                    {saved && <span className="saved-msg">✓ Saved!</span>}
                    <button className="btn-save" onClick={handleSave}>Save Changes</button>
                    <button className="btn-logout" onClick={() => { setAuthed(false); setAdminOpen(false); }}>Logout</button>
                  </div>
                </div>

                {/* Hero */}
                <Section title="Hero Section" icon="ti-photo">
                  <Field label="Hero Image">
                    <ImageUploadField
                      value={editData.heroImage}
                      onUrlChange={v => updateEdit("heroImage", v)}
                      onFileChange={f => handleSingleFileUpload("heroImage", f)}
                      previewClass="img-preview"
                    />
                  </Field>
                  <Field label="Hero Title">
                    <input className="input-field" value={editData.heroTitle} onChange={e => updateEdit("heroTitle", e.target.value)} />
                  </Field>
                  <Field label="Hero Subtitle">
                    <input className="input-field" value={editData.heroSubtitle} onChange={e => updateEdit("heroSubtitle", e.target.value)} />
                  </Field>
                  <Field label="Tagline (badge text)">
                    <input className="input-field" value={editData.heroTagline} onChange={e => updateEdit("heroTagline", e.target.value)} />
                  </Field>
                </Section>

                {/* Dates */}
                <Section title="Important Dates" icon="ti-calendar">
                  <Field label="Admission Last Date">
                    <input type="date" className="input-field" value={editData.admissionDate} onChange={e => updateEdit("admissionDate", e.target.value)} />
                  </Field>
                  <Field label="Examination Date">
                    <input type="date" className="input-field" value={editData.examDate} onChange={e => updateEdit("examDate", e.target.value)} />
                  </Field>
                  <Field label="Results Date">
                    <input type="date" className="input-field" value={editData.resultDate} onChange={e => updateEdit("resultDate", e.target.value)} />
                  </Field>
                  <Field label="Orientation Day">
                    <input type="date" className="input-field" value={editData.orientationDate} onChange={e => updateEdit("orientationDate", e.target.value)} />
                  </Field>
                </Section>

                {/* About */}
                <Section title="About Section" icon="ti-info-circle">
                  <Field label="About Image">
                    <ImageUploadField
                      value={editData.aboutImage}
                      onUrlChange={v => updateEdit("aboutImage", v)}
                      onFileChange={f => handleSingleFileUpload("aboutImage", f)}
                      previewClass="img-preview img-preview-about"
                    />
                  </Field>
                  <Field label="Principal's Message">
                    <textarea rows={3} className="input-field" value={editData.principalMessage}
                      onChange={e => updateEdit("principalMessage", e.target.value)} />
                  </Field>
                </Section>

                {/* Gallery */}
                <Section title="Gallery Images" icon="ti-layout-grid">
                  <div className="gallery-editor-grid">
                    {editData.galleryImages.map((img, i) => (
                      <GallerySlot
                        key={i}
                        index={i}
                        value={img}
                        onUrlChange={v => updateGalleryUrl(i, v)}
                        onFileChange={f => handleGalleryFileUpload(i, f)}
                        onRemove={() => removeGallerySlot(i)}
                      />
                    ))}
                  </div>
                  <button className="btn-add-gallery" onClick={addGallerySlot}>
                    <i className="ti ti-plus" /> Add New Image
                  </button>
                </Section>

                {/* Contact */}
                <Section title="Contact Info" icon="ti-map-pin">
                  <Field label="Address">
                    <textarea rows={2} className="input-field" value={editData.address} onChange={e => updateEdit("address", e.target.value)} />
                  </Field>
                  <Field label="Phone">
                    <input className="input-field" value={editData.phone} onChange={e => updateEdit("phone", e.target.value)} />
                  </Field>
                  <Field label="Email">
                    <input className="input-field" value={editData.email} onChange={e => updateEdit("email", e.target.value)} />
                  </Field>
                </Section>

                <button className="btn-save-full" onClick={handleSave}>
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

// ── GallerySlot ───────────────────────────────────────────
function GallerySlot({ index, value, onUrlChange, onFileChange, onRemove }) {
  const fileRef = useRef(null);
  const [drag, setDrag] = useState(false);
  const [tab,  setTab]  = useState("upload");

  function handleDrop(e) {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) onFileChange(file);
  }

  function handleFileInput(e) {
    const file = e.target.files[0];
    if (file) onFileChange(file);
    e.target.value = "";
  }

  const isUploaded = value && value.startsWith("data:");
  const isUrl      = value && value.startsWith("http");

  return (
    <div className="gallery-slot">
      <div className="gallery-slot-header">
        <span className="gallery-slot-label">Image {index + 1}</span>
        <button className="gallery-slot-remove" onClick={onRemove} title="Remove image">
          <i className="ti ti-trash" />
        </button>
      </div>

      <div className="upload-tabs">
        <button className={`upload-tab${tab === "upload" ? " active" : ""}`} onClick={() => setTab("upload")}>
          <i className="ti ti-upload" /> Upload
        </button>
        <button className={`upload-tab${tab === "url" ? " active" : ""}`} onClick={() => setTab("url")}>
          <i className="ti ti-link" /> URL
        </button>
      </div>

      {tab === "upload" && (
        <div
          className={`drop-zone${drag ? " drag-over" : ""}${value ? " has-image" : ""}`}
          onDragOver={e => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
        >
          {value ? (
            <>
              <img src={value} alt={`gallery ${index + 1}`} className="drop-zone-preview" />
              <div className="drop-zone-replace"><i className="ti ti-refresh" /> Click or drag to replace</div>
            </>
          ) : (
            <div className="drop-zone-empty">
              <i className="ti ti-photo-plus" />
              <span>Click to choose or drag &amp; drop</span>
              <small>JPG · PNG · WEBP</small>
            </div>
          )}
          <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFileInput} />
        </div>
      )}

      {tab === "url" && (
        <div className="url-tab-body">
          <input
            className="input-field"
            placeholder="https://example.com/photo.jpg"
            value={isUrl ? value : ""}
            onChange={e => onUrlChange(e.target.value)}
          />
          {isUrl && value && <img src={value} alt="url preview" className="img-preview img-preview-sm" />}
        </div>
      )}

      {value && (
        <div className="img-source-badge">
          {isUploaded
            ? <><i className="ti ti-device-floppy" /> Uploaded (saved in browser)</>
            : <><i className="ti ti-link" /> External URL</>
          }
        </div>
      )}
    </div>
  );
}

// ── ImageUploadField (Hero / About) ──────────────────────
function ImageUploadField({ value, onUrlChange, onFileChange, previewClass }) {
  const fileRef = useRef(null);
  const [drag, setDrag] = useState(false);
  const [mode, setMode] = useState("upload");

  function handleDrop(e) {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) onFileChange(file);
  }

  function handleFileInput(e) {
    const file = e.target.files[0];
    if (file) onFileChange(file);
    e.target.value = "";
  }

  const isUploaded = value && value.startsWith("data:");
  const isUrl      = value && value.startsWith("http");

  return (
    <div>
      <div className="upload-tabs" style={{ marginBottom: 8 }}>
        <button className={`upload-tab${mode === "upload" ? " active" : ""}`} onClick={() => setMode("upload")}>
          <i className="ti ti-upload" /> Upload File
        </button>
        <button className={`upload-tab${mode === "url" ? " active" : ""}`} onClick={() => setMode("url")}>
          <i className="ti ti-link" /> Paste URL
        </button>
      </div>

      {mode === "upload" && (
        <div
          className={`drop-zone drop-zone-sm${drag ? " drag-over" : ""}${value ? " has-image" : ""}`}
          onDragOver={e => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
        >
          {value ? (
            <>
              <img src={value} alt="preview" className="drop-zone-preview" />
              <div className="drop-zone-replace"><i className="ti ti-refresh" /> Click or drag to replace</div>
            </>
          ) : (
            <div className="drop-zone-empty">
              <i className="ti ti-photo-plus" />
              <span>Click to choose or drag &amp; drop</span>
              <small>JPG · PNG · WEBP</small>
            </div>
          )}
          <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFileInput} />
        </div>
      )}

      {mode === "url" && (
        <div>
          <input
            className="input-field"
            placeholder="https://example.com/photo.jpg"
            value={isUrl ? value : ""}
            onChange={e => onUrlChange(e.target.value)}
          />
          {isUrl && value && <img src={value} alt="url preview" className={previewClass} style={{ marginTop: 8 }} />}
        </div>
      )}

      {value && (
        <div className="img-source-badge" style={{ marginTop: 6 }}>
          {isUploaded
            ? <><i className="ti ti-device-floppy" /> Uploaded file (saved in browser)</>
            : <><i className="ti ti-link" /> External URL</>
          }
        </div>
      )}
    </div>
  );
}

// ── Admin sub-components ──────────────────────────────────
function Section({ title, icon, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="admin-section">
      <div className="admin-section-header" onClick={() => setOpen(o => !o)}>
        <div className="admin-section-left">
          <i className={`ti ${icon}`} aria-hidden="true" />
          <span>{title}</span>
        </div>
        <i className={`ti ti-chevron-${open ? "up" : "down"} admin-section-chevron`} aria-hidden="true" />
      </div>
      {open && <div className="admin-section-body">{children}</div>}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="field-label">{label}</label>
      {children}
    </div>
  );
}

// ── Mount ────────────────────────────────────────────────
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
