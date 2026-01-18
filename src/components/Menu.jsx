// components/Menu.jsx
import React from "react";
import "./Menu.css";

const sections = [
  { title: "Tacos", items: [
    { name:"Al Pastor", desc:"Pineapple, cilantro, onion", price:4.5 },
    { name:"Carnitas", desc:"Slow-cooked pork, salsa verde", price:4.5 },
  ]},
  { title: "Antojitos", items: [
    { name:"Elote", desc:"Street corn, cotija, lime", price:6.5 },
  ]},
];

export default function Menu(){
  return (
    <main className="container">
      <h2 className="section-title">Menú</h2>
      {sections.map((s)=>(
        <section key={s.title} className="menu-section">
          <h3>{s.title}</h3>
          <ul className="menu-grid">
            {s.items.map((it)=>(
              <li key={it.name} className="menu-card">
                <div className="menu-card-head">
                  <span className="menu-name">{it.name}</span>
                  <span className="menu-price">${it.price.toFixed(2)}</span>
                </div>
                <p className="menu-desc">{it.desc}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
