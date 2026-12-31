import Link from "next/link";
import { ArrowUpRight, ArrowRight, ArrowDown, Activity, ShieldCheck, ScanSearch, Send, History } from "lucide-react";

const steps = [
  [ScanSearch, "Diagnose the failure", "Revyn checks the payment error to see why a UPI or card transaction failed."],
  [ShieldCheck, "Apply your rules", "Your policy determines which payments qualify for recovery and when to stop."],
  [Send, "Offer another way to pay", "Eligible customers can complete their purchase through a Razorpay payment link."],
  [History, "Review each outcome", "Follow each case from the original failure to the final payment status in the audit trail."],
] as const;

function Wave() {
  return (
    <svg aria-hidden="true" className="absolute inset-x-0 bottom-0 w-full h-80 pointer-events-none" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <defs>
        <linearGradient id="thread">
          <stop stopColor="#126aff"/>
          <stop offset=".19" stopColor="#46baff"/>
          <stop offset=".45" stopColor="#004cff" stopOpacity=".1"/>
          <stop offset=".8" stopColor="#008aff"/>
          <stop offset="1" stopColor="#556fff"/>
        </linearGradient>
      </defs>
      {Array.from({length: 62}, (_, i) => (
        <path key={i} fill="none" stroke="url(#thread)" strokeWidth=".85" opacity={0.75-i*.009}
          d={`M-10 ${90+i*3} C260 ${80-i*2}, 300 ${350+i}, 740 ${230+i} S1150 ${-90+i*5}, 1450 ${124+i*1.7}`} />
      ))}
    </svg>
  );
}

export default function Landing() {
  return (
    <main className="min-h-screen bg-[#06080f] text-slate-50">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <img src="/icon.svg" alt="" width="34" height="34" />
          <span>Revyn<span className="text-[#0084ff]">AI</span></span>
        </Link>
        <nav className="hidden sm:flex gap-9 text-sm text-slate-300">
          <a className="hover:text-white" href="#overview">Overview</a>
          <a className="hover:text-white" href="#workflow">How it works</a>
          <a className="hover:text-white" href="#faq">FAQ</a>
        </nav>
        <Link href="/dashboard" className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800">
          Open dashboard <ArrowUpRight size={16}/>
        </Link>
      </header>
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_bottom,#092967,transparent_65%)]">
        <Wave/>
        <div className="relative mx-auto max-w-5xl px-5 pt-16 pb-36 text-center sm:pt-22">
          <h1 className="text-[clamp(2.6rem,6.5vw,5.75rem)] leading-[1.05] font-semibold tracking-[-.06em]">
            Recover revenue from<br/>
            <span className="text-[#359aff]">failed payments.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-7 text-slate-400">
            Revyn finds out why payments fail and helps customers pay again through Razorpay, within the limits you set.
          </p>
          <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-sm font-medium">
            <Link href="/dashboard" className="flex items-center gap-3 rounded-lg bg-[#0075ed] px-5 py-3.5 hover:bg-blue-600">
              Launch dashboard <ArrowRight size={17}/>
            </Link>
            <a href="#workflow" className="flex items-center gap-2 hover:text-blue-300">How it works <ArrowDown size={15}/></a>
          </div>
        </div>
      </section>
      <figure id="overview" className="relative mx-auto -mt-16 w-[90%] max-w-5xl rounded-2xl border border-[#293b5a] bg-[#0c1220] p-5 sm:p-8 shadow-[0_0_0_7px_#ffffff08]">
        <figcaption className="flex items-center gap-3 border-b border-slate-800 pb-5 font-medium">
          <Activity className="text-blue-400" size={20}/> Recovery overview
          <span className="ml-auto text-xs font-normal text-slate-400">Sample week</span>
        </figcaption>
        <div className="grid grid-cols-2 gap-5 pt-6 sm:grid-cols-4">
          {[["Failed payments","320"],["Revenue at risk","₹3,20,000"],["Recovered","₹2,40,000"],["Recovery rate","75%"]].map(([label,value])=>(
            <div key={label}>
              <p className="text-sm text-slate-400">{label}</p>
              <p className={`mt-2 text-xl sm:text-3xl font-semibold tracking-tight ${label==="Recovered" ? "text-emerald-400" : ""}`}>{value}</p>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 900 150" className="mt-6 w-full" role="img" aria-label="Illustrative cumulative recovered revenue over seven days">
          <defs><linearGradient id="area" x2="0" y2="1">
            <stop stopColor="#0084ff" stopOpacity=".38"/><stop offset="1" stopColor="#0084ff" stopOpacity="0"/>
          </linearGradient></defs>
          <path d="M0 25H900M0 65H900M0 105H900M0 145H900" stroke="#20304a" strokeDasharray="4 5"/>
          <path d="M0 140L65 132L90 118L155 115L220 96L285 94L320 80L440 75L490 58L570 54L610 39L730 36L790 20L895 8V150H0Z" fill="url(#area)"/>
          <path d="M0 140L65 132L90 118L155 115L220 96L285 94L320 80L440 75L490 58L570 54L610 39L730 36L790 20L895 8" stroke="#169aff" strokeWidth="3" fill="none"/>
        </svg>
        <div className="flex justify-between text-xs text-slate-400">
          {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(day=><span key={day}>{day}</span>)}
        </div>
      </figure>
      <section id="workflow" className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-4xl font-semibold tracking-tight">How recovery works</h2>
        <div className="grid gap-8 sm:grid-cols-2 mt-10">
          {steps.map(([Icon,title,description])=>(
            <article key={title} className="border-t border-slate-800 pt-6">
              <Icon className="text-blue-400"/>
              <h3 className="mt-4 text-xl font-medium">{title}</h3>
              <p className="mt-2 text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-slate-800 bg-[#090e19]">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-24 md:grid-cols-2">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight">When should a payment be retried?</h2>
            <p className="mt-5 leading-7 text-slate-400">
              A bank timeout may clear on its own. An expired card needs new details. Revyn uses the cause of each failure to choose the next step.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0f1523] px-6">
            {[
              ["Bank timeout", "Retry in an hour", "text-blue-400"],
              ["Expired card", "Send payment link", "text-emerald-400"],
              ["Revoked mandate", "Stop recovery", "text-amber-400"],
            ].map(([cause,action,color])=>(
              <div key={cause} className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 py-6 text-sm last:border-0">
                {cause}
                <span className={color}>{action}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-4xl font-semibold tracking-tight">Limits on every recovery</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {[
            ["3 retries", "Revyn stops once a payment reaches the retry limit."],
            ["₹10 minimum", "Payments below ₹10 are excluded from recovery."],
            ["Global pause", "Use the kill switch in Settings to halt automated recovery across all cases."],
          ].map(([title,copy])=>(
            <article key={title} className="border-t border-slate-800 pt-6">
              <h3 className="text-2xl font-medium text-blue-400">{title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="faq" className="mx-auto max-w-5xl px-6 pb-24">
        <h2 className="mb-8 text-4xl font-semibold tracking-tight">Frequently asked questions</h2>
        {[
          ["Does AI decide when to retry a payment?", "AI helps diagnose the failure. Fixed policy rules check the cause, payment amount and previous attempts before allowing a recovery action."],
          ["What happens if a customer cancels a mandate?", "Revyn stops recovery for revoked or expired mandates. The customer would need to authorize a new mandate for future automatic payments."],
          ["Where can I review a specific payment?", "Open Recoveries and select the case to see its diagnosis and status. The Audit Trail records the actions taken."],
          ["Are the figures on this page live?", "The chart illustrates a sample week. Open the dashboard to see metrics for your cases."],
        ].map(([question,answer])=>(
          <details key={question} className="group border-t border-slate-800 last:border-b">
            <summary className="flex cursor-pointer items-center justify-between gap-5 py-6 text-lg font-medium">
              {question}<span aria-hidden="true" className="text-2xl text-blue-400 group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-2xl pb-6 leading-7 text-slate-400">{answer}</p>
          </details>
        ))}
      </section>
      <footer className="relative overflow-hidden border-t border-slate-800 bg-[radial-gradient(ellipse_at_bottom,#092967,transparent_75%)] text-center">
        <Wave/>
        <div className="relative px-6 py-28">
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Review your failed payments</h2>
          <Link href="/dashboard" className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#0075ed] px-5 py-3.5 text-sm font-medium hover:bg-blue-600">
            Open dashboard <ArrowRight size={17}/>
          </Link>
        </div>
      </footer>
    </main>
  );
}
