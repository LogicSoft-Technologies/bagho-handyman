"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import { projectTypes } from "@/data/site";

const initial = { name:"", phone:"", email:"", location:"", projectType:"General Repair", description:"", preferredContact:"Phone Call" };

export function EstimateForm() {
  const [form, setForm] = useState(initial); const [status, setStatus] = useState<"idle"|"sending"|"success"|"error">("idle");
  const change = (key: keyof typeof initial, value: string) => setForm(current => ({...current, [key]:value}));
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("sending");
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID; const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID; const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) { setStatus("error"); return; }
    try { await emailjs.send(serviceId, templateId, { from_name:form.name, from_phone:form.phone, from_email:form.email, city:form.location, project_type:form.projectType, message:form.description, preferred_contact:form.preferredContact }, { publicKey }); setStatus("success"); setForm(initial); } catch { setStatus("error"); }
  }
  return <form className="form-card" onSubmit={submit}><h2>Request Your Free Estimate</h2><p className="prose">Fill out the details below and Eric will follow up promptly.</p><div className="form-grid"><label className="form-field"><span>Full Name *</span><input required value={form.name} onChange={e=>change("name",e.target.value)} placeholder="Jane Doe"/></label><label className="form-field"><span>Phone Number *</span><input required type="tel" value={form.phone} onChange={e=>change("phone",e.target.value)} placeholder="(407) 555-0123"/></label><label className="form-field"><span>Email Address *</span><input required type="email" value={form.email} onChange={e=>change("email",e.target.value)} placeholder="jane@example.com"/></label><label className="form-field"><span>City / Neighborhood *</span><input required value={form.location} onChange={e=>change("location",e.target.value)} placeholder="St. Cloud, Orlando, Lake Nona..."/></label><label className="form-field full"><span>Project Type</span><select value={form.projectType} onChange={e=>change("projectType",e.target.value)}>{projectTypes.map(type=><option key={type}>{type}</option>)}</select></label><label className="form-field full"><span>Project Description *</span><textarea required value={form.description} onChange={e=>change("description",e.target.value)} placeholder="Describe your renovation idea or list your to-do items—no job is too small!"/></label><fieldset className="form-field full"><span>Preferred Contact Method</span><div className="actions">{["Phone Call","Text","Email"].map(option=><button type="button" className={form.preferredContact===option?"button button-navy":"button"} style={form.preferredContact===option?undefined:{border:"1px solid #cbd8e2"}} onClick={()=>change("preferredContact",option)} key={option}>{option}</button>)}</div></fieldset></div><button className="button button-gold" style={{width:"100%",marginTop:"1.4rem"}} disabled={status==="sending"}>{status==="sending"?"Sending...":"Get My Free Estimate"}</button>{status==="success"&&<p className="notice success">Thanks—your estimate request has been sent. Eric will be in touch soon.</p>}{status==="error"&&<p className="notice error">The form is not connected yet or could not send. Please call 407-335-7310, or configure EmailJS in .env.local.</p>}</form>;
}
