const scenes=[
  [
    "PURPOSE & DIFFERENCE",
    25,
    "What is the purpose of the platform? What makes it different from the other platforms?",
    "",
    [
      "Connect like-minded pet owners for friendships, walking buddies and pet playdates.",
      "Combine pet matching, owner interests and a feed for photos, advice and local activities.",
      "Focus on compatible connections and real meetups rather than endless scrolling."
    ],
    "Like a pet, then open your pawfect match in Messaging.",
    [
      "PET FRIENDSHIPS",
      "ONLINE → OFFLINE"
    ]
  ],
  [
    "ALLOWED CONTENT",
    25,
    "What content is allowed? What are users sharing?",
    "",
    [
      "Share pet photos, videos, stories, captions and training experiences.",
      "Recommend pet-friendly places, invite playdates and share community or recognised adoption events.",
      "Care tips are welcome, but health advice must not replace veterinary care."
    ],
    "Browse Feed or tap + to post a pet moment.",
    [
      "PET CONTENT",
      "COMMUNITY KNOWLEDGE"
    ]
  ],
  [
    "PROHIBITED CONTENT",
    25,
    "What content is prohibited or removed?",
    "",
    [
      "Remove cruelty, animal fighting, dangerous challenges and irresponsible animal-sale promotions.",
      "Prohibit harassment, hate speech, threats and exposure of private information.",
      "Remove scams, spam, misleading ads and harmful medical claims."
    ],
    "Try reporting a post from its options menu.",
    [
      "ANIMAL WELFARE",
      "CLEAR BOUNDARIES"
    ]
  ],
  [
    "CONFLICT",
    25,
    "How do you deal with conflict?",
    "",
    [
      "Owners can report posts, messages or playdate incidents and block unwanted contact.",
      "Moderators review evidence, prioritise urgent risks and apply proportionate restrictions.",
      "Require factual, respectful reviews; explain decisions and allow appeals."
    ],
    "Open a pet’s report and block controls.",
    [
      "REPORT & BLOCK",
      "FAIR REVIEW"
    ]
  ],
  [
    "MODERATION",
    25,
    "Who is moderating? How much moderation is needed?",
    "",
    [
      "Trained human moderators make decisions, assisted by automated flagging and pet-welfare specialists.",
      "Routine posts need no pre-approval; reports, suspicious activity and serious harm get closer review.",
      "Explain decisions and offer appeals. This moderation service is proposed, not live in the demo."
    ],
    "Preview the proposed report-review process.",
    [
      "HUMAN ACCOUNTABILITY",
      "PROPORTIONATE MODERATION"
    ]
  ],
  [
    "FREEDOM & RULES",
    25,
    "How much freedom do users have? Are there any specific rules?",
    "",
    [
      "Express yourself, share opinions, choose connections and organise activities.",
      "Respect people, protect pets, ask permission before posting others and follow venue rules.",
      "Disagreement is allowed; threats, cruelty, harassment and exposing private information are not."
    ],
    "Review the rules, then try creating a post.",
    [
      "CREATIVE FREEDOM",
      "MUTUAL RESPECT"
    ]
  ],
  [
    "CREATIVITY & SAFETY",
    30,
    "How do you balance creativity and safety?",
    "",
    [
      "Encourage creative captions, pet stories, themed events and community activities.",
      "Onboarding checks email, phone, government ID and vaccination certificates; a blue tick opens status.",
      "Keep documents private; offer reporting, blocking and public-meetup guidance. Verification cannot guarantee safety."
    ],
    "Try sample verification; no real documents are collected.",
    [
      "BLUE-TICK VERIFICATION",
      "SAFE PARTICIPATION"
    ]
  ],
  [
    "MAKING MONEY",
    30,
    "How would you make money?",
    "",
    [
      "Free: basic matching, mutual messaging, posting and public activities; safety stays free.",
      "OnlyPets+: US$5/month for unlimited likes, advanced filters, profile boosts and extra perks.",
      "Clearly labelled business sponsorships, sponsored events and booking commissions add revenue without altering compatibility scores."
    ],
    "Open OnlyPets+ or view sponsored posts in Feed.",
    [
      "OPTIONAL MEMBERSHIP",
      "BUSINESS SPONSORSHIPS"
    ]
  ],
  [
    "OTHER IMPORTANT ASPECTS",
    30,
    "Any other aspect you think is important, e.g., is popularity a metric of the platform, are there any features related to mental health, how would different people be welcomed to the platform, etc.",
    "",
    [
      "Popularity: prioritise compatible connections, successful playdates and safety; likes and community votes are optional.",
      "Wellbeing: offer break reminders to close the app for walks, pet playtime or meetups, plus notification controls.",
      "Inclusion: welcome different owners and pet needs, prohibit discrimination, and provide readable controls and free community activities."
    ],
    "Preview a break reminder, then explore a place to walk.",
    [
      "CONNECTION OVER COUNTS",
      "OPTIONAL VOTING"
    ]
  ]
];
let scene=0,free=false,ready=false;const frame=document.querySelector('#prototype');
function tourGo(i){scene=(i+scenes.length)%scenes.length;const s=scenes[scene];document.querySelector('#answer').innerHTML=`<div class="chapterline"><span class="qnumber">Q${String(scene+1).padStart(2,'0')} / ${scenes.length}</span><span>${s[0]}</span><span class="duration">≈ ${s[1]} sec</span></div><h1 class="${s[2].length>100?'long-question':''}">${s[2]}</h1><ul class="answer-points">${s[4].map(x=>`<li>${x}</li>`).join('')}</ul><div class="mockup-note"><span class="noteicon">✧</span><div><small>ON THE MOCKUP</small><p>${s[5]}</p><button class="show-feature" onclick="replayFeature()">Show this feature ↗</button></div></div><div class="tags">${s[6].map(t=>`<span>${t}</span>`).join('')}</div><p class="source-note">Shanghai · Interactive university prototype<br>Homework questions · Proposed platform policies. Document checks, moderation and payments are simulated.</p>`;document.querySelector('#tour-footer').innerHTML=`<div class="track"><i style="width:${(scene+1)/scenes.length*100}%"></i></div><div class="tour-nav"><button class="back" ${scene===0?'disabled':''} onclick="tourGo(scene-1)" aria-label="Previous question">←</button><span class="counter"><strong>${String(scene+1).padStart(2,'0')}</strong> / ${scenes.length} questions</span><button class="next" onclick="tourGo(scene+1)">${scene===scenes.length-1?'Start again':'Next'} <span>→</span></button></div><p class="upnext">${scene===scenes.length-1?'WALKTHROUGH COMPLETE · EXPLORE FREELY':'UP NEXT · '+scenes[scene+1][0]}</p>`;document.querySelector('#answer').scrollTop=0;document.querySelector('#screen-label').textContent=s[0].toLowerCase();if(ready&&!free)frame.contentWindow.demoScene(scene)}
function chapters(){let el=document.querySelector('#chapter-overlay');el.hidden=false;el.innerHTML=`<div class="chapter-back" onclick="if(event.target===this)closeChapters()"><section class="chapter-card" role="dialog" aria-modal="true" aria-label="Presentation chapters"><header><div><small>9 QUESTIONS · 4 MINUTES</small><h2>Choose a chapter.</h2></div><button onclick="closeChapters()" aria-label="Close chapters">×</button></header>${scenes.map((s,i)=>`<button class="chapter-entry ${scene===i?'current':''}" onclick="closeChapters();tourGo(${i})"><b>${String(i+1).padStart(2,'0')}</b>${s[2]}</button>`).join('')}</section></div>`}
function closeChapters(){document.querySelector('#chapter-overlay').hidden=true}function toggleFree(){free=!free;document.body.classList.toggle('free',free);document.querySelector('#mode').textContent=free?'Resume walkthrough →':'Explore freely ↗';if(!free)tourGo(scene)}
frame.addEventListener('load',()=>{ready=typeof frame.contentWindow.demoScene==='function';tourGo(scene)});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeChapters();if(e.key==='ArrowRight')tourGo(scene+1);if(e.key==='ArrowLeft'&&scene>0)tourGo(scene-1)});tourGo(0);

function replayFeature(){if(ready)frame.contentWindow.demoScene(scene)}

// Stable geometry: only browser-window changes resize the handset.
const answerCard=document.querySelector('.walkthrough'),phoneFrame=document.querySelector('.phone');let phoneViewportKey='';
function fitPhoneToCard(){const vw=innerWidth,vh=innerHeight,key=vw+'x'+vh;if(key===phoneViewportKey)return;phoneViewportKey=key;const ratio=2868/1320;const cap=vw>720?Math.min(880,Math.max(360,vh-98)):Math.min(740,vh-60);const width=Math.floor(Math.min(405,vw<=720?vw-40:vw<1000?290:405,cap/ratio));phoneFrame.style.width=width+'px';phoneFrame.style.height=Math.round(width*ratio)+'px';const scale=(width-14)/390;frame.style.width='390px';frame.style.height=((Math.round(width*ratio)-14-31-15)/scale)+'px';frame.style.transform='scale('+scale+')';if(vw>720)answerCard.style.height=Math.round(width*ratio)+'px';else answerCard.style.removeProperty('height')}
window.addEventListener('resize',fitPhoneToCard);fitPhoneToCard();
