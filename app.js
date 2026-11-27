// CineMax frontend. TMDB v3 API key is a public client-side key.
// For a public GitHub repository, this key will be visible to visitors.
const TMDB_API_KEY ="b83ce502e0319bebdc71aba86efb6147";
const API = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w500";
const results = document.querySelector("#results");
const seriesResults = document.querySelector("#series-results");
const statusBox = document.querySelector("#status");
const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const dialog = document.querySelector("#details-dialog");
const details = document.querySelector("#details-content");

document.querySelector("#year").textContent = new Date().getFullYear();

function hasKey(){ return TMDB_API_KEY && !TMDB_API_KEY.includes("PASTE_YOUR"); }
function poster(path){ return path ? IMG + path : "https://placehold.co/500x750/171717/e8b84c?text=CineMax"; }
async function api(path){
  const res = await fetch(`${API}${path}${path.includes("?")?"&":"?"}api_key=${encodeURIComponent(TMDB_API_KEY)}`);
  if(!res.ok) throw new Error(`TMDB request failed (${res.status})`);
  return res.json();
}
function card(item,type){
  const title = item.title || item.name || "Untitled";
  const date = (item.release_date || item.first_air_date || "").slice(0,4) || "—";
  return `<article class="movie" data-id="${item.id}" data-type="${type}" tabindex="0" role="button" aria-label="View ${title}">
    <img loading="lazy" src="${poster(item.poster_path)}" alt="${title} poster">
    <div class="movie-info"><h3>${escapeHtml(title)}</h3><div class="meta"><span>${date}</span><span class="rating">★ ${Number(item.vote_average||0).toFixed(1)}</span></div></div>
  </article>`;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(target,items,type){ target.innerHTML=items.map(x=>card(x,type)).join(""); }
async function loadHome(){
  if(!hasKey()){statusBox.textContent="To load live movie data, add your TMDB API key in app.js. See README.md for instructions.";return;}
  try{
    const [movies,tv]=await Promise.all([api("/trending/movie/week"),api("/tv/popular")]);
    render(results,movies.results.slice(0,10),"movie");
    render(seriesResults,tv.results.slice(0,10),"tv");
    statusBox.textContent="Trending this week";
  }catch(e){statusBox.textContent=e.message+" — check your API key and internet connection.";}
}
async function search(q){
  if(!hasKey()){statusBox.textContent="Add your TMDB API key in app.js before searching.";return;}
  if(!q.trim()) return;
  statusBox.textContent=`Searching for “${q}”...`;
  try{
    const data=await api(`/search/multi?query=${encodeURIComponent(q)}&include_adult=false`);
    const items=data.results.filter(x=>x.media_type==="movie"||x.media_type==="tv");
    render(results,items.slice(0,20),"mixed");seriesResults.innerHTML="";
    document.querySelector("#section-title").textContent=`Search results for “${q}”`;
    statusBox.textContent=`${items.length} result(s) found`;
    document.querySelector("#movies").scrollIntoView({behavior:"smooth"});
  }catch(e){statusBox.textContent=e.message;}
}
form.addEventListener("submit",e=>{e.preventDefault();search(input.value);});
async function openDetails(id,type){
  if(!hasKey())return;
  try{
    const item=await api(`/${type}/${id}`);
    const title=item.title||item.name||"Untitled";
    details.innerHTML=`<div class="detail"><img src="${poster(item.poster_path)}" alt="${escapeHtml(title)} poster"><div><p class="eyebrow">${type==="tv"?"TV SHOW":"MOVIE"}</p><h2>${escapeHtml(title)}</h2><p class="rating">★ ${Number(item.vote_average||0).toFixed(1)} / 10</p><p>${escapeHtml(item.overview||"No description available.")}</p><p>${(item.release_date||item.first_air_date||"").slice(0,4)} · ${(item.genres||[]).map(g=>escapeHtml(g.name)).join(", ")}</p><small>Streaming availability varies by country. Check legal streaming services in your region.</small></div></div>`;
    dialog.showModal();
  }catch(e){statusBox.textContent=e.message;}
}
document.addEventListener("click",e=>{const el=e.target.closest(".movie");if(el)openDetails(el.dataset.id,el.dataset.type==="mixed"?"movie":el.dataset.type);});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches(".movie")){e.preventDefault();openDetails(e.target.dataset.id,e.target.dataset.type==="mixed"?"movie":e.target.dataset.type);}});
document.querySelector("#close-dialog").addEventListener("click",()=>dialog.close());
loadHome();
console.log("CineMax JavaScript loaded");
