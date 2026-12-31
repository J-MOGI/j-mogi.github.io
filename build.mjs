import {readFileSync, readdirSync, mkdirSync, writeFileSync, existsSync} from 'node:fs';
import {marked} from 'marked';

const root = 'https://j-mogi.github.io';
const blog = root + '/blog/';
const store = 'https://play.google.com/store/apps/details?id=com.itbitlab.picfit';
const gameStore = 'https://play.google.com/store/apps/details?id=com.itbitlab.noisyneighbor';
const esc = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const posts = readdirSync('posts').filter(f => f.endsWith('.md')).map(file => {
  const [heading,meta,...body] = readFileSync('posts/'+file,'utf8').split(/\r?\n/);
  const [date,category,short,description,image,badge] = meta.split(' | ');
  const slug = file.slice(0,-3);
  if (!heading.startsWith('# ') || !badge || !existsSync('assets/blog/'+image+'.png') ||
      !/^[a-z0-9-]+$/.test(slug) || !Number.isFinite(Date.parse(date))) throw Error(file);
  return {title:heading.slice(2),date,category,short,description,image,badge,slug,
    path:'/blog/'+slug+'/',content:body.join('\n')};
}).sort((a,b)=>b.date.localeCompare(a.date));
const list = posts;
const sections = {전체:'/blog/', 게임:'/blog/games/', 유틸리티:'/blog/utilities/'};
const section = p => p.category === '게임 소개' ? '게임' : '유틸리티';
const app = p => section(p) === '게임' ? '윗집 누구야?' : p.category === 'Routick' ? 'Routick' : 'PicFit';
const renderer = new marked.Renderer();
renderer.image = ({href,text}) => {
  if (!existsSync('.'+href)) throw Error(href);
  return `<figure><a href="${esc(href)}"><img loading="lazy" width="1080" height="2400" src="${esc(href)}" alt="${esc(text)}"></a><figcaption>${esc(text)}</figcaption></figure>`;
};
function page(path,title,description,main,post) {
  const url = root+path;
  const image = root+(post?'/assets/blog/'+post.image+'.png':'/assets/jeju.png');
  const schema = {'@context':'https://schema.org','@type':post?'BlogPosting':'Blog',
    headline:title,description,url,image,inLanguage:'ko-KR',datePublished:post?.date,
    author:{'@type':'Organization',name:'ITBIT LAB',url:root+'/'}};
  return `<!doctype html>
<html lang="ko"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | ITBIT LAB</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="${post?'article':'website'}"><meta property="og:image" content="${image}">
<meta property="og:url" content="${url}"><link rel="canonical" href="${url}">
<link rel="alternate" type="application/rss+xml" title="ITBIT LAB Blog" href="/blog/rss.xml">
<link rel="icon" href="/assets/symbol-A.svg"><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/blog.css?v=3">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
<script defer src="/blog.js?v=3"></script><script defer src="/analytics.js"></script>
</head><body>
<header><a href="/"><img class="logo" src="/assets/logo-dark.svg" alt="ITBIT LAB 홈"></a>
<div class="actions"><a href="/#apps">앱 소개</a><a href="/blog/" aria-current="page">블로그</a><a href="/#support">고객지원</a></div></header>
<main>${main}</main>
<footer><a href="/">© ITBIT LAB</a><a href="/blog/rss.xml">RSS</a><a href="${post && section(post) === "게임" ? "/noisyneighbor/privacy/" : post?.category === "Routick" ? "/routick/privacy/" : "/picfit/privacy/"}">개인정보처리방침</a><button hidden id="analytics-settings" data-en="Analytics settings">방문 통계 설정</button></footer>
</body></html>`;
}
const card = (p,big=false)=>`<a data-title="${esc(p.title)}" class="card ${big?'feature':''}" href="${p.path}">
<div class="screen"><img loading="${big?'eager':'lazy'}" alt="" src="/assets/blog/${p.image}.png"><strong>${esc(p.badge)}</strong></div>
<div class="summary"><span class="kind">${app(p)}　/　${p.category === "Routick" ? "루틴 타이머" : esc(p.category)}</span>
<h2>${esc(p.short)}</h2><p>${esc(p.description)}</p><div class="meta"><time>${p.date}</time><span>읽기 ↗</span></div></div></a>`;

mkdirSync('blog',{recursive:true});
for (const [name,path] of Object.entries(sections)) {
const items = list.filter(p=>name === '전체' || section(p) === name);
const index = `<div class="mast"><div><div class="label"><b></b>ITBIT LAB BLOG</div><h1>ITBIT LAB 블로그</h1></div>
<label hidden id="search"><input type="search" placeholder="글 검색" aria-label="글 검색"></label></div>
<nav class="sections" aria-label="글 카테고리">${Object.entries(sections).map(([label,url])=>`<a href="${url}" ${label===name?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
<div class="contents" aria-labelledby="toc-title">
<div class="toc-head"><h2 id="toc-title">글 목차 <span id="total" aria-live="polite">${items.length}개</span></h2><span>최신순</span></div>
<div id="topics" role="group" aria-label="주제별 보기" hidden>${['전체',...new Set(items.map(p=>p.category))].map((c,i)=>`<button type="button" aria-pressed="${i===0}">${esc(c)}</button>`).join('')}</div>
<ol id="toc">${items.map(p=>`<li data-topic="${esc(p.category)}"><a href="${p.path}"><span>${esc(p.category)}</span><strong>${esc(p.title)}</strong><time datetime="${p.date}">${p.date.slice(5).replace('-','.')}</time></a></li>`).join('')}</ol>
<button id="expand" type="button" aria-controls="toc" aria-expanded="false" hidden>전체 목차 보기</button>
</div>
<div class="cards">${items.map((p,i)=>card(p,i===0)).join('')}</div>
<p hidden id="empty" role="status">일치하는 글이 없어요. 사진, 용량, 위치 등으로 검색해 보세요.</p>`;
mkdirSync('.'+path,{recursive:true});
writeFileSync('.'+path+'index.html',page(path,'ITBIT LAB 블로그 · '+name,'윗집 누구야? 게임 이야기와 PicFit·루틱 활용 가이드를 만나 보세요.',index));
}

for (const [i,p] of list.entries()) {
  const routick = p.category === "Routick";
  const next=list[(i+1)%list.length];
  const content=marked.parse(p.content,{renderer}).replaceAll('<p><figure>', '<figure>').replaceAll('</figure></p>', '</figure>');
  const html=`<article class="post">
  <a class="kind" href="${sections[section(p)]}">← ${section(p)}　 /　 ${esc(p.category)}</a>
  <h1>${esc(p.title)}</h1><p class="by">ITBIT LAB　·　<time>${p.date}</time>　·　${section(p) === "게임" ? app(p) : routick ? "Routick 1.0.2" : "PicFit 1.0.4"}</p>
  <div class="copy">${content}</div>
${section(p) === "게임" ? `<a class="install" href="${gameStore}"><img src="/assets/blog/noisyneighbor.png" width="54" height="54" alt=""><div>윗집 누구야? 무료 다운로드<br><small>Google Play · Android</small></div><span>↗</span></a>` : routick ? `<aside hidden id="sale" data-end="2027-01-11T16:00:00+09:00"><p><strong>Routick Pro 출시 기념 50% 할인</strong><br>한국 평생 이용권 <del>9,900원</del> → <b>4,950원</b><br>2027년 1월 11일 오후 4시까지 (한국 시간)</p></aside>
  <a class="install" data-routick="blog_download" href="https://play.google.com/store/apps/details?id=com.itbitlab.routick"><img src="/routick/icon.png" width="54" height="54" alt=""><div>Routick 무료 다운로드<br><small>Google Play · Android</small></div><span>↗</span></a>` : `<aside hidden id="sale"><a data-picfit="blog_promo" href="${store}"><img data-src="/assets/blog/cover-B.png" width="1080" height="1350" alt="PicFit Pro 출시 기념 50% 할인"></a><p>Pro 평생 이용권　<del>9,900원</del> → <b>4,950원</b><br>2027년 1월 5일 오전 10시 42분 종료 (한국 시간)</p></aside>
  <a class="install" data-picfit="blog_download" href="${store}"><img src="/assets/icon.png" width="54" height="54" alt=""><div>PicFit 무료 다운로드<br><small>Google Play · Android</small></div><span>↗</span></a>`}
  <a class="more" href="${next.path}"><span class="kind">다음 글 →</span><br>${esc(next.short)}</a></article>`;
  mkdirSync('.'+p.path,{recursive:true});
  writeFileSync('.'+p.path+'index.html',page(p.path,p.title,p.description,html,p));
}
const paths=['/','/picfit/privacy/',...Object.values(sections),...posts.map(p=>p.path)];
writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(p=>'<url><loc>'+root+p+'</loc></url>').join('\n')}
</urlset>`);
writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'/sitemap.xml\n');
writeFileSync('blog/rss.xml',`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>ITBIT LAB 블로그</title><link>${blog}</link>
<description>ITBIT LAB 게임 이야기와 앱 활용 가이드</description><language>ko</language>
${posts.map(p=>`<item><title>${esc(p.title)}</title><link>${root+p.path}</link><guid>${root+p.path}</guid><category>${section(p)}</category>
<description>${esc(p.description)}</description><pubDate>${new Date(p.date).toUTCString()}</pubDate></item>`).join('\n')}
</channel></rss>`);
