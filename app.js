import { createIcons, House, Folder, Star, Clock3, Users, Plus, Search, CircleHelp, Grid3x3, UserRound, FileText, Table, ListChecks, Video, Image, Presentation, CalendarDays, NotebookPen, Sparkles, Files } from 'lucide';
import './auth.js';

const icons = { House, Folder, Star, Clock3, Users, Plus, Search, CircleHelp, Grid3x3, UserRound, FileText, Table, ListChecks, Video, Image, Presentation, CalendarDays, NotebookPen, Sparkles, Files };
function renderIcons() { createIcons({ icons, attrs: { 'stroke-width': 1.8 } }); }
renderIcons();
const toastEl=document.getElementById('toast');let toastTimer;
function toast(message){toastEl.textContent=message;toastEl.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove('show'),2600)}
const date=new Date();document.getElementById('today').textContent=date.toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long',year:'numeric'});document.getElementById('year').textContent=date.getFullYear();
const cards=[...document.querySelectorAll('.app-card')];const search=document.getElementById('searchInput');
function filterApps(){const q=search.value.trim().toLowerCase();cards.forEach(card=>card.hidden=!((card.dataset.name+' '+card.dataset.desc).toLowerCase().includes(q)))}
search.addEventListener('input',filterApps);
cards.forEach(card=>card.addEventListener('click',()=>{const app=card.dataset.name;if(app==='Drive'){location.href='drive.html';return}if(app==='More'){toast('More Nexora apps are coming soon.');return}toast('Nexora '+app+' is coming soon. Your apps will connect here.')}));
document.getElementById('newButton').addEventListener('click',()=>toast('Choose an app to start creating. Drive and Docs are coming soon.'));
document.getElementById('helpButton').addEventListener('click',()=>toast('Nexora Help Centre is coming soon.'));
document.getElementById('appsButton').addEventListener('click',()=>{document.querySelector('.content').scrollIntoView({behavior:'smooth'});toast('Here are your Nexora apps.')});
document.getElementById('allAppsButton').addEventListener('click',()=>{search.value='';filterApps();toast('Showing all available Nexora apps.')});
document.getElementById('recentButton').addEventListener('click',()=>toast('Connect your Nexora account to sync your workspace.'));
document.querySelectorAll('.nav button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.nav button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const filter=btn.dataset.filter;if(filter==='all'||filter==='files'){search.value='';filterApps()}else{search.value='';filterApps();toast(filter==='starred'?'You have no starred items yet.':filter==='recent'?'Your recent items will appear here.':'Shared items will appear here.')}}));
