"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import "./homepage.css"

const nav = [["Farm decisions", "features"], ["How it works", "how"], ["FAQ", "faq"]]
const decisions = [
  ["How many fish are in each cage, pond or tank?", "Follow each batch through stocking, transfers, losses and harvests. See the recorded fish count and estimated biomass for each system."],
  ["Will the feed on hand last?", "Compare feed needs by pellet size with what’s in store and what’s due for delivery. See where you may need to order more."],
  ["Which batches could reach harvest size next?", "Compare sampled weights with projected growth and explore harvest dates for your target weight."],
] as const
const faqs = [
  ["Do we need sensors?", "No. Your team can enter feeding, weights and other farm observations by hand."],
  ["Can we record data offline?", "Yes, on supported field forms. Open the app online first. Saved entries sync when the connection returns."],
  ["Can we manage more than one farm?", "Yes. Each farm has its own workspace and records. Team members can switch between farms they have access to."],
  ["Can we export our records?", "Yes. You can export production and feed reports."],
]
const contact = "severin@sustain-aquaculture.com"
const demoEmail = `mailto:${contact}?subject=${encodeURIComponent("Aquasmart demo request")}&body=${encodeURIComponent("Hello Severin, I’d like to arrange an Aquasmart demo for my farm.")}`

export default function LandingPage() {
  const [open, setOpen] = useState(false)

  return <div className="aqua-home">
    <header className="aq-header"><div className="aq-wrap aq-bar">
      <a href="#product" aria-label="SUSTAIN Aquasmart home"><Image src="/sustain-aquasmart-wordmark.png" width={206} height={30} alt="SUSTAIN Aquasmart" /></a>
      <button type="button" className="aq-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="aq-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="aq-nav" className={open ? "is-open" : ""} aria-label="Main navigation">
        {nav.map(([label,id]) => <a key={id} href={"#"+id} onClick={() => setOpen(false)}>{label}</a>)}
        <Link className="aq-signin" href="/auth">Sign in</Link><a className="aq-button" href={demoEmail} onClick={() => setOpen(false)}>Request a demo</a>
      </nav>
    </div></header>
    <main>
      <section id="product" className="aq-hero-band"><div className="aq-wrap aq-hero">
        <div><h1>Know how your fish are growing and when to plan for harvest.</h1>
        <p><a className="aq-brand-link" href="#product">SUSTAIN Aquasmart</a> is fish farm management software for cages, ponds and tanks. Track each batch, see how much feed you have, and use the latest sample weights to estimate when fish will reach harvest size.</p>
        <div className="aq-actions"><a className="aq-button" href={demoEmail}>Request a demo</a><a className="aq-button secondary" href="#how">See how it works</a></div>
        </div>
        <div className="aq-device-scene">
          <Image priority src="/aquasmart-dashboard-drone.webp" width={1909} height={824} sizes="(max-width:700px) 100vw, 55vw" alt="Aquasmart dashboard on a laptop beside the mobile view, overlooking lake cages" />
          <svg viewBox="0 0 1909 824" aria-hidden="true" focusable="false">
            <defs>
              <image id="aq-desktop-screen" href="/aquasmart-dashboard-screen.png" width="1" height="1" preserveAspectRatio="none" />
              <clipPath id="aq-screen-upper"><path d="M0 0H1V1Z" /></clipPath>
              <clipPath id="aq-screen-lower"><path d="M0 0L1 1H0Z" /></clipPath>
            </defs>
            {/* Two triangles fit the screenshot to the four corners of the photographed display. */}
            <g transform="matrix(874 1 66 500 333 99)" clipPath="url(#aq-screen-upper)"><use href="#aq-desktop-screen" /></g>
            <g transform="matrix(891 -22 49 523 333 99)" clipPath="url(#aq-screen-lower)"><use href="#aq-desktop-screen" /></g>
            {/* The phone follows the same snapshot as the laptop, in its stacked card layout. */}
            <g transform="translate(93 309) matrix(1 -.025 .044 1 0 0)">
              <rect x="-4" width="217" height="319" fill="#e8eef5" />
              {[
                ["# FISH", "524,975"],
                ["BIOMASS", "29,933.6 kg"],
                ["PRODUCTION EFCR", "1.57"],
                ["FEED STOCK", "14,540 kg"],
              ].map(([label, value], index) => (
                <g key={label} transform={`translate(0 ${index * 80 + 4})`}>
                  <rect width="209" height="68" rx="7" fill="#f8fafc" stroke="#cbd5df" />
                  <text x="12" y="23" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700" fill="#293e54">{label}</text>
                  <text x="12" y="51" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="700" fill="#123957">{value}</text>
                </g>
              ))}
            </g>
          </svg>
        </div>
        <svg className="aq-mobile-dashboard" viewBox="0 0 288 246" role="img" aria-label="Dashboard snapshot showing 524,975 fish and 29,933.6 kilograms of biomass">
          <defs><image id="aq-dashboard-original" href="/aquasmart-dashboard-screen.png" width="1435" height="895" /></defs>
          <svg width="288" height="43" viewBox="128 14 288 43"><use href="#aq-dashboard-original" /></svg>
          <svg y="43" width="288" height="101" viewBox="127 221 288 101"><use href="#aq-dashboard-original" /></svg>
          <svg y="144" width="288" height="101" viewBox="418 221 288 101"><use href="#aq-dashboard-original" /></svg>
        </svg>
      </div></section>
      <section id="features" className="aq-wrap aq-section">
        <h2>What do you need to know this week?</h2>
        <div className="aq-grid aq-decisions">
          {decisions.map(([title, desc]) => <article className="aq-card" key={title}>
            <h3>{title}</h3><p>{desc}</p>
          </article>)}
        </div>
      </section>
      <section id="how" className="aq-tint">
        <div className="aq-wrap aq-section">
          <h2>From stocking to harvest</h2>
          <ol className="aq-workflow">
            <li><h3>At stocking</h3><p>Record how many fish you stock in each cage, pond or tank and which batch they belong to.</p></li>
            <li><h3>At feeding</h3><p>Record how much feed went into each cage, pond or tank.</p></li>
            <li className="aq-weighing"><div><h3>At weighing</h3><p>Record the sample count and total weight. Compare average fish weight with the previous sample.</p></div>
              <figure><Image src="/aquasmart-weighing.webp" width={1204} height={1600} sizes="(max-width:700px) 90vw, 36vw" alt="Farm team lifting a net of fish on a hanging scale"/>
                <figcaption>Weighing a sample of fish at Tanganyika Blue’s farm on Lake Tanganyika.</figcaption>
              </figure>
            </li>
            <li><h3>At review</h3><p>A manager checks the entries, reviews growth and feed use, and uses the latest records to plan ahead.</p></li>
            <li><h3>At harvest</h3><p>Record how many fish you harvest from the batch and their total weight.</p></li>
          </ol>
        </div>
      </section>
      <section id="faq" className="aq-wrap aq-section aq-split aq-faq">
        <h2>Will Aquasmart work on our farm?</h2>
        <div>{faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <section id="contact" className="aq-tint"><div className="aq-wrap aq-section aq-demo">
        <div><h2>Take a closer look at Aquasmart</h2>
          <p>Walk through a batch from stocking to harvest. See how your team would record feeding, review growth and plan the next feed order.</p></div>
        <div><a className="aq-button" href={demoEmail}>Request a demo</a><p><a href={"mailto:"+contact}>{contact}</a></p></div>
      </div></section>
    </main>
    <footer><div className="aq-wrap aq-section aq-foot"><div><strong>SUSTAIN Aquasmart</strong><p>Record-based management for farms with cages, ponds and tanks.<br/>Part of the SUSTAIN Platform.</p></div><div><a href="#how">How it works</a><a href="#features">Farm decisions</a><a href={demoEmail}>Request a demo</a></div><div><a href="/aquasmart-daily-records.pdf" download>Daily records checklist (PDF)</a><a href={"mailto:"+contact}>Contact the team</a><small>© 2026 SUSTAIN Switzerland GmbH</small></div></div></footer>
  </div>
}
