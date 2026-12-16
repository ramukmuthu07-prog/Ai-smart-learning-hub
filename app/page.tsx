const portals = [
  { icon: '🎓', title: 'Student portal', desc: 'Discover verified tutors, join tuition classes, practise quizzes and follow learning progress.' },
  { icon: '📚', title: 'Teacher portal', desc: 'Create a teaching profile, complete verification, publish tuition listings and manage learners.' },
  { icon: '👨‍👩‍👧', title: 'Parent portal', desc: 'Link children, monitor attendance and progress, and keep track of learning activity.' },
  { icon: '🛡️', title: 'Admin portal', desc: 'Review teacher applications, manage accounts, subscription plans and platform operations.' }
];
const plans = [
  {name:'Basic', price:'₹299', period:'/ month', detail:'For independent tutors getting started.'},
  {name:'Professional', price:'₹599', period:'/ month', detail:'For teachers growing their tuition practice.'},
  {name:'Premium', price:'₹999', period:'/ month', detail:'For established teachers managing more learners.'}
];
export default function Home() { return <main className="wrap">
  <header className="nav"><div className="brand">✦ AI Smart Learning Hub</div><span className="pill">India · Classes 1–10</span></header>
  <section className="hero"><div className="eyebrow">One connected education platform</div><h1>Better learning.<br/>Stronger connections.</h1><p>Bring students, parents and verified teachers together in one place. Discover tuition, manage classes and support every learner's progress.</p></section>
  <section className="grid">{portals.map(p=><article className="card" key={p.title}><div className="icon">{p.icon}</div><h2>{p.title}</h2><p>{p.desc}</p></article>)}</section>
  <section className="section"><h3>Teacher membership</h3><p style={{color:'var(--muted)',lineHeight:1.6}}>Every teacher completes verification. A 30-day free trial starts after approval.</p><div className="plans">{plans.map(p=><article className="plan" key={p.name}><strong>{p.name}</strong><div className="price">{p.price}<small>{p.period}</small></div><p style={{color:'var(--muted)',fontSize:14,lineHeight:1.5}}>{p.detail}</p></article>)}</div><div className="note"><strong>Launch policy:</strong> 0% tuition commission initially. Annual billing will also be supported. Payments will be enabled after secure Razorpay integration.</div></section>
  <footer>Platform foundation preview · Secure account registration, role permissions and live database connection are the next implementation steps.</footer>
</main> }
