import { useState, useReducer } from "react";

const STEPS = ["Basic Info", "Event Details", "Payout & Contact", "Preview"];

const initialForm = {
  // Step 1
  hostName: "",
  bio: "",
  city: "",
  // Step 2
  eventTitle: "",
  category: "",
  date: "",
  time: "",
  capacity: "",
  price: "",
  description: "",
  // Step 3
  upiId: "",
  instagram: "",
  email: "",
  phone: "",
};

function formReducer(state, action) {
  return { ...state, [action.field]: action.value };
}

const CATEGORIES = ["Supper Club", "Board Games", "Workshop", "Mixer", "Pop-up", "Niche Community", "Outdoor", "Art & Culture"];
const CITIES = [
  "Agartala", "Agra", "Ahmedabad", "Aizawl", "Ajmer", "Aligarh", "Allahabad",
  "Amravati", "Amritsar", "Aurangabad", "Bengaluru", "Bhopal", "Bhubaneswar",
  "Chandigarh", "Chennai", "Coimbatore", "Dehradun", "Delhi", "Dhanbad",
  "Dispur", "Faridabad", "Gandhinagar", "Ghaziabad", "Gurugram", "Guwahati",
  "Gwalior", "Hubballi", "Hyderabad", "Imphal", "Indore", "Itanagar",
  "Jabalpur", "Jaipur", "Jammu", "Jamshedpur", "Jodhpur", "Kanpur",
  "Kochi", "Kohima", "Kolkata", "Kozhikode", "Lucknow", "Ludhiana",
  "Madurai", "Mangaluru", "Mumbai", "Mysuru", "Nagpur", "Nashik",
  "Navi Mumbai", "Noida", "Panaji", "Patna", "Pune", "Raipur",
  "Rajkot", "Ranchi", "Shillong", "Shimla", "Siliguri", "Srinagar",
  "Surat", "Thane", "Thiruvananthapuram", "Tiruchirappalli", "Varanasi",
  "Vijayawada", "Visakhapatnam",
];

function CitySearch({ value, onChange, error }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = query.length > 0
    ? CITIES.filter(c => c.toLowerCase().startsWith(query.toLowerCase())).slice(0, 8)
    : [];

  const select = (city) => {
    onChange(city);
    setQuery(city);
    setOpen(false);
  };

  return (
    <div style={{ position: "relative" }}>
      <input
        value={query || value}
        onChange={e => { setQuery(e.target.value); onChange(""); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder="Search your city..."
        autoComplete="off"
        style={{
          width: "100%", background: "#0F0F0F", border: `1px solid ${error ? "#FF6B6B" : open ? "#C8F04D" : "#2A2A2A"}`,
          borderRadius: "10px", color: "#F5F0E8", fontFamily: "'DM Sans', sans-serif",
          fontSize: "15px", padding: "12px 14px", outline: "none",
        }}
      />
      {open && filtered.length > 0 && (
        <div style={{
          position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
          background: "#1E1E1E", border: "1px solid #2A2A2A", borderRadius: "10px",
          zIndex: 50, overflow: "hidden", boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
        }}>
          {filtered.map(city => (
            <div
              key={city}
              onMouseDown={() => select(city)}
              style={{
                padding: "11px 14px", cursor: "pointer", fontSize: "14px",
                color: city === value ? "#C8F04D" : "#F5F0E8",
                background: city === value ? "rgba(200,240,77,0.08)" : "transparent",
                transition: "background 0.15s",
                fontFamily: "'DM Sans', sans-serif",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(200,240,77,0.08)"}
              onMouseLeave={e => e.currentTarget.style.background = city === value ? "rgba(200,240,77,0.08)" : "transparent"}
            >
              {city}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:wght@500;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0F0F0F;
    color: #F5F0E8;
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
  }

  .shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 32px 16px 64px;
    background: #0F0F0F;
  }

  .brand {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 700;
    color: #C8F04D;
    letter-spacing: -0.5px;
    margin-bottom: 40px;
    align-self: flex-start;
    max-width: 560px;
    width: 100%;
    margin-left: auto;
    margin-right: auto;
  }

  .card {
    background: #181818;
    border: 1px solid #2A2A2A;
    border-radius: 20px;
    padding: 36px 32px;
    width: 100%;
    max-width: 560px;
  }

  /* Progress */
  .progress-wrap {
    display: flex;
    align-items: center;
    gap: 0;
    margin-bottom: 36px;
  }

  .step-dot {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
    transition: all 0.3s ease;
    flex-shrink: 0;
    position: relative;
    z-index: 1;
  }

  .step-dot.done {
    background: #C8F04D;
    color: #0F0F0F;
  }

  .step-dot.active {
    background: #C8F04D;
    color: #0F0F0F;
    box-shadow: 0 0 0 4px rgba(200,240,77,0.2);
  }

  .step-dot.pending {
    background: #2A2A2A;
    color: #666;
    border: 1px solid #333;
  }

  .step-line {
    flex: 1;
    height: 2px;
    background: #2A2A2A;
    transition: background 0.4s ease;
  }

  .step-line.done {
    background: #C8F04D;
  }

  /* Step header */
  .step-label {
    font-size: 11px;
    font-weight: 500;
    color: #C8F04D;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    margin-bottom: 6px;
  }

  .step-title {
    font-family: 'Playfair Display', serif;
    font-size: 26px;
    font-weight: 700;
    color: #F5F0E8;
    margin-bottom: 28px;
    line-height: 1.2;
  }

  /* Fields */
  .field {
    margin-bottom: 20px;
  }

  .field label {
    display: block;
    font-size: 12px;
    font-weight: 500;
    color: #888;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin-bottom: 8px;
  }

  .field input,
  .field textarea,
  .field select {
    width: 100%;
    background: #0F0F0F;
    border: 1px solid #2A2A2A;
    border-radius: 10px;
    color: #F5F0E8;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    padding: 12px 14px;
    outline: none;
    transition: border-color 0.2s;
    appearance: none;
  }

  .field input:focus,
  .field textarea:focus,
  .field select:focus {
    border-color: #C8F04D;
  }

  .field textarea {
    resize: vertical;
    min-height: 90px;
  }

  .field select option {
    background: #181818;
  }

  .row-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  /* Category chips */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 2px;
  }

  .chip {
    padding: 7px 14px;
    border-radius: 999px;
    border: 1px solid #2A2A2A;
    background: #0F0F0F;
    color: #888;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
  }

  .chip.selected {
    background: #C8F04D;
    color: #0F0F0F;
    border-color: #C8F04D;
    font-weight: 600;
  }

  /* Error */
  .err {
    font-size: 12px;
    color: #FF6B6B;
    margin-top: 5px;
  }

  /* Nav buttons */
  .nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 32px;
    gap: 12px;
  }

  .btn-back {
    background: transparent;
    border: 1px solid #2A2A2A;
    color: #888;
    padding: 12px 24px;
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .btn-back:hover { border-color: #555; color: #F5F0E8; }

  .btn-next {
    background: #C8F04D;
    border: none;
    color: #0F0F0F;
    padding: 12px 28px;
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    flex: 1;
    max-width: 200px;
  }

  .btn-next:hover { background: #d4f560; transform: translateY(-1px); }

  .btn-submit {
    background: #C8F04D;
    border: none;
    color: #0F0F0F;
    padding: 14px 32px;
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
    width: 100%;
    letter-spacing: 0.3px;
  }

  .btn-submit:hover { background: #d4f560; transform: translateY(-1px); }

  /* Preview */
  .preview-section {
    margin-bottom: 24px;
  }

  .preview-section-label {
    font-size: 11px;
    color: #C8F04D;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: 600;
    margin-bottom: 12px;
    padding-bottom: 8px;
    border-bottom: 1px solid #2A2A2A;
  }

  .preview-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 6px 0;
    gap: 16px;
  }

  .preview-key {
    font-size: 12px;
    color: #666;
    min-width: 100px;
  }

  .preview-val {
    font-size: 14px;
    color: #F5F0E8;
    text-align: right;
    font-weight: 500;
  }

  .preview-val.category-tag {
    background: rgba(200,240,77,0.12);
    color: #C8F04D;
    padding: 3px 10px;
    border-radius: 999px;
    font-size: 12px;
  }

  /* Success */
  .success {
    text-align: center;
    padding: 20px 0;
  }

  .success-icon {
    width: 64px;
    height: 64px;
    background: rgba(200,240,77,0.15);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 24px;
    font-size: 28px;
  }

  .success h2 {
    font-family: 'Playfair Display', serif;
    font-size: 26px;
    color: #F5F0E8;
    margin-bottom: 10px;
  }

  .success p {
    color: #888;
    font-size: 15px;
    line-height: 1.6;
  }

  .success p span {
    color: #C8F04D;
    font-weight: 600;
  }

  @media (max-width: 480px) {
    .card { padding: 28px 20px; }
    .row-2 { grid-template-columns: 1fr; }
    .step-title { font-size: 22px; }
  }
`;

function validate(step, form) {
  const errors = {};
  if (step === 0) {
    if (!form.hostName.trim()) errors.hostName = "Required";
    if (!form.city) errors.city = "Pick your city";
    if (!form.bio.trim()) errors.bio = "Tell people about yourself";
  }
  if (step === 1) {
    if (!form.eventTitle.trim()) errors.eventTitle = "Required";
    if (!form.category) errors.category = "Pick a vibe";
    if (!form.date) errors.date = "Required";
    if (!form.time) errors.time = "Required";
    if (!form.capacity || isNaN(form.capacity) || +form.capacity < 1) errors.capacity = "Enter a valid number";
    if (form.price === "" || isNaN(form.price) || +form.price < 0) errors.price = "Enter a price (0 for free)";
    if (!form.description.trim()) errors.description = "Required";
  }
  if (step === 2) {
    if (!form.upiId.trim()) errors.upiId = "Required for payouts";
    if (!form.email.trim() || !form.email.includes("@")) errors.email = "Valid email required";
    if (!form.phone.trim() || form.phone.length < 10) errors.phone = "Valid phone required";
  }
  return errors;
}

export default function App() {
  const [step, setStep] = useState(0);
  const [form, dispatch] = useReducer(formReducer, initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (field) => (e) => dispatch({ field, value: e.target.value });

  const next = () => {
    const errs = validate(step, form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const back = () => {
    setErrors({});
    setStep((s) => s - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = () => setSubmitted(true);

  return (
    <>
      <style>{styles}</style>
      <div className="shell">
        <div className="brand">offlyn</div>
        <div className="card">
          {submitted ? (
            <div className="success">
              <div className="success-icon">🎉</div>
              <h2>You're live, {form.hostName.split(" ")[0]}.</h2>
              <p>
                <span>{form.eventTitle}</span> is now live on Offlyn.<br />
                We'll notify you when the first ticket drops.
              </p>
            </div>
          ) : (
            <>
              {/* Progress */}
              <div className="progress-wrap">
                {STEPS.map((s, i) => (
                  <>
                    <div
                      key={s}
                      className={`step-dot ${i < step ? "done" : i === step ? "active" : "pending"}`}
                    >
                      {i < step ? "✓" : i + 1}
                    </div>
                    {i < STEPS.length - 1 && (
                      <div key={`line-${i}`} className={`step-line ${i < step ? "done" : ""}`} />
                    )}
                  </>
                ))}
              </div>

              {/* Step 1 — Basic Info */}
              {step === 0 && (
                <>
                  <div className="step-label">Step 1 of 4</div>
                  <div className="step-title">Who's hosting?</div>

                  <div className="field">
                    <label>Your name</label>
                    <input value={form.hostName} onChange={set("hostName")} placeholder="e.g. Priya Mehta" />
                    {errors.hostName && <div className="err">{errors.hostName}</div>}
                  </div>

                  <div className="field">
                    <label>Your city</label>
                    <CitySearch
                      value={form.city}
                      onChange={val => dispatch({ field: "city", value: val })}
                      error={errors.city}
                    />
                    {errors.city && <div className="err">{errors.city}</div>}
                  </div>

                  <div className="field">
                    <label>About you</label>
                    <textarea value={form.bio} onChange={set("bio")} placeholder="What kind of experiences do you create? What gets you excited?" />
                    {errors.bio && <div className="err">{errors.bio}</div>}
                  </div>
                </>
              )}

              {/* Step 2 — Event Details */}
              {step === 1 && (
                <>
                  <div className="step-label">Step 2 of 4</div>
                  <div className="step-title">What are you hosting?</div>

                  <div className="field">
                    <label>Event name</label>
                    <input value={form.eventTitle} onChange={set("eventTitle")} placeholder="e.g. Sunday Supper for Strangers" />
                    {errors.eventTitle && <div className="err">{errors.eventTitle}</div>}
                  </div>

                  <div className="field">
                    <label>Vibe / Category</label>
                    <div className="chips">
                      {CATEGORIES.map((c) => (
                        <button
                          key={c}
                          type="button"
                          className={`chip ${form.category === c ? "selected" : ""}`}
                          onClick={() => dispatch({ field: "category", value: c })}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                    {errors.category && <div className="err">{errors.category}</div>}
                  </div>

                  <div className="row-2">
                    <div className="field">
                      <label>Date</label>
                      <input type="date" value={form.date} onChange={set("date")} />
                      {errors.date && <div className="err">{errors.date}</div>}
                    </div>
                    <div className="field">
                      <label>Time</label>
                      <input type="time" value={form.time} onChange={set("time")} />
                      {errors.time && <div className="err">{errors.time}</div>}
                    </div>
                  </div>

                  <div className="row-2">
                    <div className="field">
                      <label>Capacity</label>
                      <input type="number" min="1" value={form.capacity} onChange={set("capacity")} placeholder="e.g. 20" />
                      {errors.capacity && <div className="err">{errors.capacity}</div>}
                    </div>
                    <div className="field">
                      <label>Ticket price (₹)</label>
                      <input type="number" min="0" value={form.price} onChange={set("price")} placeholder="0 for free" />
                      {errors.price && <div className="err">{errors.price}</div>}
                    </div>
                  </div>

                  <div className="field">
                    <label>What's the experience?</label>
                    <textarea value={form.description} onChange={set("description")} placeholder="Describe the vibe, what attendees can expect, what makes this special..." />
                    {errors.description && <div className="err">{errors.description}</div>}
                  </div>
                </>
              )}

              {/* Step 3 — Payout & Contact */}
              {step === 2 && (
                <>
                  <div className="step-label">Step 3 of 4</div>
                  <div className="step-title">How do we reach you?</div>

                  <div className="field">
                    <label>UPI ID</label>
                    <input value={form.upiId} onChange={set("upiId")} placeholder="yourname@upi" />
                    {errors.upiId && <div className="err">{errors.upiId}</div>}
                  </div>

                  <div className="field">
                    <label>Email</label>
                    <input type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" />
                    {errors.email && <div className="err">{errors.email}</div>}
                  </div>

                  <div className="field">
                    <label>Phone</label>
                    <input type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 98765 43210" />
                    {errors.phone && <div className="err">{errors.phone}</div>}
                  </div>

                  <div className="field">
                    <label>Instagram (optional)</label>
                    <input value={form.instagram} onChange={set("instagram")} placeholder="@yourhandle" />
                  </div>
                </>
              )}

              {/* Step 4 — Preview */}
              {step === 3 && (
                <>
                  <div className="step-label">Step 4 of 4</div>
                  <div className="step-title">Looks good?</div>

                  <div className="preview-section">
                    <div className="preview-section-label">Host</div>
                    <div className="preview-row"><span className="preview-key">Name</span><span className="preview-val">{form.hostName}</span></div>
                    <div className="preview-row"><span className="preview-key">City</span><span className="preview-val">{form.city}</span></div>
                    <div className="preview-row"><span className="preview-key">Bio</span><span className="preview-val" style={{maxWidth:"260px",lineHeight:"1.5"}}>{form.bio}</span></div>
                  </div>

                  <div className="preview-section">
                    <div className="preview-section-label">Event</div>
                    <div className="preview-row"><span className="preview-key">Title</span><span className="preview-val">{form.eventTitle}</span></div>
                    <div className="preview-row"><span className="preview-key">Category</span><span className="preview-val category-tag">{form.category}</span></div>
                    <div className="preview-row"><span className="preview-key">Date & Time</span><span className="preview-val">{form.date} · {form.time}</span></div>
                    <div className="preview-row"><span className="preview-key">Capacity</span><span className="preview-val">{form.capacity} attendees</span></div>
                    <div className="preview-row"><span className="preview-key">Ticket</span><span className="preview-val">{+form.price === 0 ? "Free" : `₹${form.price}`}</span></div>
                  </div>

                  <div className="preview-section">
                    <div className="preview-section-label">Contact & Payout</div>
                    <div className="preview-row"><span className="preview-key">UPI</span><span className="preview-val">{form.upiId}</span></div>
                    <div className="preview-row"><span className="preview-key">Email</span><span className="preview-val">{form.email}</span></div>
                    <div className="preview-row"><span className="preview-key">Phone</span><span className="preview-val">{form.phone}</span></div>
                    {form.instagram && <div className="preview-row"><span className="preview-key">Instagram</span><span className="preview-val">{form.instagram}</span></div>}
                  </div>
                </>
              )}

              {/* Navigation */}
              <div className="nav">
                {step > 0 ? (
                  <button className="btn-back" onClick={back}>← Back</button>
                ) : <div />}

                {step < 3 ? (
                  <button className="btn-next" onClick={next}>Continue →</button>
                ) : (
                  <button className="btn-submit" onClick={submit}>Go Live 🎉</button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}