const scenes=[
  [
    "PURPOSE & DIFFERENCE",
    20,
    "What is the purpose of the platform? What makes it different?",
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
    20,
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
    20,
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
    20,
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
    25,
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
    25,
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
    "POPULARITY",
    20,
    "Is popularity a metric of the platform?",
    "",
    [
      "Popularity does not define a pet’s value; likes and community votes are optional fun.",
      "Recommend connections by compatibility and interests rather than popularity.",
      "Measure useful connections, successful playdates, owner satisfaction and safety outcomes."
    ],
    "Try Bunji’s optional community vote in Feed.",
    [
      "CONNECTION OVER COUNTS",
      "OPTIONAL VOTING"
    ]
  ],
  [
    "WELLBEING",
    20,
    "Are there features related to mental health and wellbeing?",
    "",
    [
      "Optional break reminders encourage owners to close the app and spend time outside.",
      "Suggest a walk, pet playtime or an in-person meetup instead of more scrolling.",
      "Offer notification and popularity-count controls; support local friendships without claiming to provide mental-health care."
    ],
    "Preview a break reminder and find a place to walk.",
    [
      "BREAK REMINDERS",
      "MORE TIME OUTSIDE"
    ]
  ],
  [
    "WELCOME & INCLUSION",
    20,
    "How would different people be welcomed to the platform?",
    "",
    [
      "Welcome different ages, backgrounds, experience levels and pet types without discrimination or shaming.",
      "Match suitable companions for shy, energetic, older or disabled pets.",
      "Use readable text, labelled controls and accessible navigation; keep community activities free."
    ],
    "Review pet preferences and find a suitable companion.",
    [
      "EVERY OWNER WELCOME",
      "DIFFERENT PET NEEDS"
    ]
  ]
];
let scene=0,free=false,ready=false;const frame=document.querySelector('#prototype');
function tourGo(i){scene=(i+scenes.length)%scenes.length;const s=scenes[scene];document.querySelector('#answer').innerHTML=`<div class="chapterline"><span class="qnumber">Q${String(scene+1).padStart(2,'0')} / 11</span><span>${s[0]}</span><span class="duration">≈ ${s[1]} sec</span></div><h1>${s[2]}</h1><ul class="answer-points">${s[4].map(x=>`<li>${x}</li>`).join('')}</ul><div class="mockup-note"><span class="noteicon">✧</span><div><small>ON THE MOCKUP</small><p>${s[5]}</p><button class="show-feature" onclick="replayFeature()">Show this feature ↗</button></div></div><div class="tags">${s[6].map(t=>`<span>${t}</span>`).join('')}</div><p class="source-note">Shanghai · Interactive university prototype<br>Homework questions · Proposed platform policies. Document checks, moderation and payments are simulated.</p>`;document.querySelector('#tour-footer').innerHTML=`<div class="track"><i style="width:${(scene+1)/11*100}%"></i></div><div class="tour-nav"><button class="back" ${scene===0?'disabled':''} onclick="tourGo(scene-1)" aria-label="Previous question">←</button><span class="counter"><strong>${String(scene+1).padStart(2,'0')}</strong> / 11 questions</span><button class="next" onclick="tourGo(scene+1)">${scene===10?'Start again':'Next'} <span>→</span></button></div><p class="upnext">${scene===10?'WALKTHROUGH COMPLETE · EXPLORE FREELY':'UP NEXT · '+scenes[scene+1][0]}</p>`;document.querySelector('#answer').scrollTop=0;document.querySelector('#screen-label').textContent=s[0].toLowerCase();if(ready&&!free)frame.contentWindow.demoScene(scene)}
function chapters(){let el=document.querySelector('#chapter-overlay');el.hidden=false;el.innerHTML=`<div class="chapter-back" onclick="if(event.target===this)closeChapters()"><section class="chapter-card" role="dialog" aria-modal="true" aria-label="Presentation chapters"><header><div><small>11 QUESTIONS · 4 MINUTES</small><h2>Choose a chapter.</h2></div><button onclick="closeChapters()" aria-label="Close chapters">×</button></header>${scenes.map((s,i)=>`<button class="chapter-entry ${scene===i?'current':''}" onclick="closeChapters();tourGo(${i})"><b>${String(i+1).padStart(2,'0')}</b>${s[2]}</button>`).join('')}</section></div>`}
function closeChapters(){document.querySelector('#chapter-overlay').hidden=true}function toggleFree(){free=!free;document.body.classList.toggle('free',free);document.querySelector('#mode').textContent=free?'Resume walkthrough →':'Explore freely ↗';if(!free)tourGo(scene)}
frame.addEventListener('load',()=>{ready=typeof frame.contentWindow.demoScene==='function';tourGo(scene)});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeChapters();if(e.key==='ArrowRight')tourGo(scene+1);if(e.key==='ArrowLeft'&&scene>0)tourGo(scene-1)});tourGo(0);

function replayFeature(){if(ready)frame.contentWindow.demoScene(scene)}

// Set handset geometry once per browser-window size, never per chapter.
const answerCard=document.querySelector('.walkthrough'),phoneFrame=document.querySelector('.phone');
let phoneViewportKey='';
function fitPhoneToCard(){const vw=window.innerWidth,vh=window.innerHeight,key=vw+'x'+vh;if(key===phoneViewportKey)return;phoneViewportKey=key;const ratio=2868/1320;const available=vw<=720?vw-64:vw<=1050?296:((Math.min(1450,vw)-54)*.9/2.1)-60;const heightLimit=vw>720?Math.min(930,Math.max(360,vh-document.querySelector('.presentation-top').offsetHeight-110)):Math.min(830,vh>800?vh-100:760);const width=Math.floor(Math.min(440,available,heightLimit/ratio));const height=Math.round(width*ratio);phoneFrame.style.width=width+'px';phoneFrame.style.height=height+'px';if(vw>720)answerCard.style.height=height+'px';else answerCard.style.removeProperty('height')}
window.addEventListener('resize',fitPhoneToCard);fitPhoneToCard();
