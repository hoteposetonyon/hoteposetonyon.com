"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

type Review = { id: number; name: string; rating: number; message: string; status: string; created_at: string };
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export default function AdminReviewsPage() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [token,setToken]=useState(""); const [reviews,setReviews]=useState<Review[]>([]);
  const [filter,setFilter]=useState("pending"); const [notice,setNotice]=useState(""); const [busy,setBusy]=useState(false);

  async function load(accessToken:string,status=filter) {
    const r=await fetch(`${url}/rest/v1/portfolio_reviews?select=*&status=eq.${status}&order=created_at.desc`,{headers:{apikey:key??"",Authorization:`Bearer ${accessToken}`}});
    if(!r.ok) throw new Error("Could not load reviews. Check that this account has administrator access.");
    setReviews(await r.json());
  }
  async function login(e:FormEvent) {
    e.preventDefault(); setBusy(true); setNotice("");
    try {
      const r=await fetch(`${url}/auth/v1/token?grant_type=password`,{method:"POST",headers:{apikey:key??"","Content-Type":"application/json"},body:JSON.stringify({email,password})});
      const d=await r.json(); if(!r.ok) throw new Error(d.msg||d.message||"Sign-in failed.");
      setToken(d.access_token); await load(d.access_token);
    } catch(err){setNotice(err instanceof Error?err.message:"Sign-in failed.");} finally{setBusy(false);}
  }
  async function changeStatus(id:number,status:"approved"|"rejected") {
    setBusy(true);setNotice("");
    try {
      const r=await fetch(`${url}/rest/v1/portfolio_reviews?id=eq.${id}`,{method:"PATCH",headers:{apikey:key??"",Authorization:`Bearer ${token}`,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({status})});
      if(!r.ok) throw new Error("The review could not be updated. Ensure this account has the required database permissions.");
      await load(token);setNotice(`Review ${status}.`);
    }catch(err){setNotice(err instanceof Error?err.message:"Update failed.");}finally{setBusy(false);}
  }
  async function switchFilter(value:string){setFilter(value);try{await load(token,value);}catch(err){setNotice(err instanceof Error?err.message:"Could not load reviews.");}}
  return <main className="detail-page"><div className="container detail-container">
    <Link className="detail-back" href="/">← Back to portfolio</Link><p className="section-kicker">Private dashboard</p><h1>Review <span className="gradient-text">moderation.</span></h1>
    {!token ? <section className="detail-panel"><h2>Administrator sign in</h2><p>Sign in with the administrator account configured in Supabase Auth.</p><form className="review-form" onSubmit={login}><label htmlFor="admin-email">Email</label><input id="admin-email" type="email" required value={email} onChange={e=>setEmail(e.target.value)}/><label htmlFor="admin-password">Password</label><input id="admin-password" type="password" required value={password} onChange={e=>setPassword(e.target.value)}/><button type="submit" className="button button-primary" disabled={busy}>{busy?"Signing in…":"Sign in"}</button></form></section> : <section className="detail-panel"><div className="review-admin-toolbar"><h2>Submissions</h2><select value={filter} onChange={e=>switchFilter(e.target.value)}><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select><button type="button" className="button" onClick={()=>{setToken("");setReviews([]);}}>Sign out</button></div>
      {reviews.length===0?<p>No {filter} reviews.</p>:reviews.map(review=><article className="published-review" key={review.id}><p className="review-stars">{"★".repeat(review.rating)}{"☆".repeat(5-review.rating)}</p><h3>{review.name}</h3><p>{review.message}</p><p className="detail-note">{new Date(review.created_at).toLocaleString()}</p>{review.status==="pending"&&<div className="review-admin-actions"><button type="button" className="button button-primary" disabled={busy} onClick={()=>changeStatus(review.id,"approved")}>Approve</button><button type="button" className="button" disabled={busy} onClick={()=>changeStatus(review.id,"rejected")}>Reject</button></div>}</article>)}
    </section>}
    {notice&&<p role="status" className="review-notice">{notice}</p>}
  </div></main>;
}
