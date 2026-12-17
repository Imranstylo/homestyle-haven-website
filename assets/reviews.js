(function(){
  'use strict';
  const cfgReady = window.HSH_SUPABASE_URL && window.HSH_SUPABASE_ANON_KEY &&
    /^https:\/\/.+/.test(window.HSH_SUPABASE_URL) &&
    !window.HSH_SUPABASE_URL.includes('PASTE_') && !window.HSH_SUPABASE_ANON_KEY.includes('PASTE_');
  const client = cfgReady && window.supabase ? window.supabase.createClient(window.HSH_SUPABASE_URL, window.HSH_SUPABASE_ANON_KEY) : null;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const stars = n => '★'.repeat(Number(n)||0) + '☆'.repeat(5-(Number(n)||0));
  const dateText = s => { try { return new Date(s).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}); } catch(e){ return ''; } };
  function setStatus(el,msg,type){if(el){el.textContent=msg;el.className='hsh-feedback-status'+(type?' '+type:'');}}
  function starPicker(root){
    let selected=0;
    const buttons=[...root.querySelectorAll('button[data-rating]')];
    buttons.forEach(b=>b.addEventListener('click',()=>{selected=Number(b.dataset.rating);buttons.forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.rating)<=selected)));root.dataset.value=String(selected);}));
    return {get:()=>selected,reset:()=>{selected=0;buttons.forEach(x=>x.setAttribute('aria-pressed','false'));}};
  }
  async function initReviews(){
    const root=document.querySelector('[data-hsh-reviews]'); if(!root)return;
    const form=root.querySelector('form'), status=root.querySelector('[data-status]'), list=root.querySelector('[data-review-list]'), ratingLabel=root.querySelector('[data-average]');
    const ratingPicker=starPicker(root.querySelector('[data-star-picker]'));
    if(!client){setStatus(status,'ریویو سسٹم فعال کرنے کے لیے Supabase کی Project URL اور Public anon key سیٹ کرنا باقی ہے۔');return;}
    async function load(){
      const {data,error}=await client.from('visitor_reviews').select('id,name,rating,review,created_at').eq('status','approved').order('created_at',{ascending:false}).limit(30);
      if(error){setStatus(status,'ریویوز لوڈ نہیں ہو سکے۔ براہِ کرم بعد میں دوبارہ کوشش کریں۔','error');return;}
      list.innerHTML=data.length?data.map(r=>`<article class="hsh-review-card"><div class="hsh-review-meta"><strong>${esc(r.name)}</strong><span class="hsh-review-stars" aria-label="${r.rating} out of 5">${stars(r.rating)}</span></div><p>${esc(r.review)}</p><small>${dateText(r.created_at)}</small></article>`).join(''):'ابھی کوئی منظور شدہ ریویو موجود نہیں۔ آپ پہلا ریویو دے سکتے ہیں۔';
      if(data.length){const avg=data.reduce((a,r)=>a+Number(r.rating),0)/data.length;ratingLabel.textContent=`${avg.toFixed(1)} / 5 (${data.length} approved reviews)`;}else ratingLabel.textContent='No approved reviews yet';
    }
    form.addEventListener('submit',async e=>{e.preventDefault();if(form.querySelector('[name="website_url"]').value)return;const name=form.elements.name.value.trim(),review=form.elements.review.value.trim(),rating=ratingPicker.get();if(!name||!review||rating<1){setStatus(status,'براہِ کرم نام، ریٹنگ اور اپنا ریویو مکمل کریں۔','error');return;}const btn=form.querySelector('button[type="submit"]');btn.disabled=true;setStatus(status,'آپ کا ریویو جمع ہو رہا ہے…');const {error}=await client.from('visitor_reviews').insert({name,rating,review,status:'pending'});btn.disabled=false;if(error){setStatus(status,'ریویو جمع نہیں ہو سکا۔ دوبارہ کوشش کریں۔','error');return;}form.reset();ratingPicker.reset();setStatus(status,'شکریہ! آپ کا ریویو موصول ہو گیا ہے اور منظوری کے بعد دکھایا جائے گا۔','success');});
    await load();
  }
  async function initComments(){
    const root=document.querySelector('[data-hsh-comments]'); if(!root)return;
    const slug=root.dataset.articleSlug, form=root.querySelector('form'), status=root.querySelector('[data-status]'), list=root.querySelector('[data-comment-list]');
    if(!client){setStatus(status,'کمنٹ سسٹم فعال کرنے کے لیے Supabase کی Project URL اور Public anon key سیٹ کرنا باقی ہے۔');return;}
    async function load(){const {data,error}=await client.from('article_comments').select('id,name,comment,created_at').eq('status','approved').eq('article_slug',slug).order('created_at',{ascending:false}).limit(50);if(error){setStatus(status,'کمنٹس لوڈ نہیں ہو سکے۔','error');return;}list.innerHTML=data.length?data.map(c=>`<article class="hsh-comment-card"><div class="hsh-review-meta"><strong>${esc(c.name)}</strong><small>${dateText(c.created_at)}</small></div><p>${esc(c.comment)}</p></article>`).join(''):'ابھی اس آرٹیکل پر کوئی منظور شدہ کمنٹ نہیں۔';}
    form.addEventListener('submit',async e=>{e.preventDefault();if(form.querySelector('[name="website_url"]').value)return;const name=form.elements.name.value.trim(),comment=form.elements.comment.value.trim();if(!name||!comment){setStatus(status,'براہِ کرم نام اور کمنٹ لکھیں۔','error');return;}const btn=form.querySelector('button[type="submit"]');btn.disabled=true;setStatus(status,'آپ کا کمنٹ جمع ہو رہا ہے…');const {error}=await client.from('article_comments').insert({article_slug:slug,name,comment,status:'pending'});btn.disabled=false;if(error){setStatus(status,'کمنٹ جمع نہیں ہو سکا۔ دوبارہ کوشش کریں۔','error');return;}form.reset();setStatus(status,'شکریہ! آپ کا کمنٹ موصول ہو گیا ہے اور منظوری کے بعد دکھایا جائے گا۔','success');});
    await load();
  }
  document.addEventListener('DOMContentLoaded',()=>{initReviews();initComments();});
})();
