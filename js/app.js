const MOVIES=[
  {id:2,title:"Interstellar",year:2014,rating:8.6,genres:["Sci-Fi","Drama","Adventure"],poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",overview:"Phi hành gia du hành qua hố sâu..."},
  {id:3,title:"The Dark Knight",year:2008,rating:9.0,genres:["Action","Crime","Drama"],poster:"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",overview:"Batman đối đầu Joker..."},
  {id:4,title:"Spirited Away",year:2001,rating:8.6,genres:["Animation","Fantasy","Family"],poster:"https://image.tmdb.org/t/p/w500/oRvMaJOmapypFUcQqpgHMZA6qL9.jpg",overview:"Cô bé lạc vào thế giới linh hồn..."},
  {id:5,title:"Parasite",year:2019,rating:8.5,genres:["Thriller","Drama"],poster:"https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",overview:"Hai gia đình khác tầng lớp..."},
  {id:6,title:"La La Land",year:2016,rating:8.0,genres:["Romance","Drama","Music"],poster:"https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",overview:"Chuyện tình nghệ sĩ ở LA..."},
  {id:7,title:"Your Name",year:2016,rating:8.4,genres:["Animation","Romance","Fantasy"],poster:"https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg",overview:"Hai người xa lạ hoán đổi thân xác..."},
  {id:9,title:"Dune",year:2021,rating:8.0,genres:["Sci-Fi","Adventure","Drama"],poster:"https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",overview:"Thái tử trẻ đối mặt định mệnh..."},
  {id:10,title:"Coco",year:2017,rating:8.4,genres:["Animation","Family","Music"],poster:"https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",overview:"Cậu bé mê nhạc lạc vào cõi chết..."}
];
const $=sel=>document.querySelector(sel),$$=sel=>[...document.querySelectorAll(sel)];
let state={search:"",selectedGenres:new Set()};
const searchInput=$("#searchInput"),genreFilters=$("#genreFilters"),moviesGrid=$("#moviesGrid"),clearBtn=$("#clearFilters"),modal=$("#modal"),modalOverlay=$("#modalOverlay"),modalClose=$("#modalClose"),modalBody=$("#modalBody");
function uniqueGenres(list){return[...new Set(list.flatMap(m=>m.genres))].sort();}
function renderGenreFilters(){genreFilters.innerHTML="";uniqueGenres(MOVIES).forEach(g=>{const wrap=document.createElement("label");wrap.className="checkbox";wrap.innerHTML=`<input type="checkbox" value="${g}"><span>${g}</span>`;wrap.querySelector("input").addEventListener("change",e=>{e.target.checked?state.selectedGenres.add(g):state.selectedGenres.delete(g);renderMovies();});genreFilters.appendChild(wrap);});}
function applyFilters(){const q=state.search.trim().toLowerCase();return MOVIES.filter(m=>(!q||m.title.toLowerCase().includes(q))&&(state.selectedGenres.size===0||[...state.selectedGenres].every(g=>m.genres.includes(g))));}
function renderMovies(){moviesGrid.innerHTML="";applyFilters().forEach(m=>{const card=document.createElement("article");card.className="card";card.innerHTML=`<div class="poster"><img src="${m.poster}" alt="${m.title}"></div><div class="card-body"><h3 class="card-title">${m.title}</h3><div class="card-meta"><span class="badge">${m.year}</span><span>⭐ ${m.rating}</span></div></div>`;card.addEventListener("click",()=>openModal(m));moviesGrid.appendChild(card);});}
function openModal(m){modalBody.innerHTML=`<div class="modal-poster"><img src="${m.poster}" alt="${m.title}"></div><div><h2 class="modal-title">${m.title}</h2><div class="modal-sub">Năm: ${m.year} · ⭐ ${m.rating}</div><div class="modal-genres">${m.genres.map(g=>`<span class="badge">${g}</span>`).join("")}</div><p class="modal-desc">${m.overview}</p></div>`;modal.setAttribute("aria-hidden","false");}
function closeModal(){modal.setAttribute("aria-hidden","true");}
modalOverlay.addEventListener("click",closeModal);
modalClose.addEventListener("click",closeModal);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
searchInput.addEventListener("input",e=>{state.search=e.target.value;renderMovies();});
clearBtn.addEventListener("click",()=>{state.search="";state.selectedGenres.clear();searchInput.value="";$$("input[type=checkbox]").forEach(i=>i.checked=false);renderMovies();});
document.addEventListener("DOMContentLoaded",()=>{renderGenreFilters();renderMovies();});
