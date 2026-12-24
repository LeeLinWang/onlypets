const scenes=[
  [
    "PURPOSE & DIFFERENCE",
    20,
    "What is the purpose of the platform? What makes it different?",
    "",
    [
      "Help pet owners meet like-minded people, find pet companions and arrange playdates.",
      "Share pet photos, experiences and advice with a welcoming local community.",
      "Combine pet compatibility, owner interests and nearby activities in one app.",
      "Measure success through real friendships and suitable meetups—not endless scrolling."
    ],
    "Discover Bunji and Lily, like a pet, then open your pawfect match in Messaging.",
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
      "Pet photos, videos, everyday stories and creative captions.",
      "Training experiences, care tips and recommendations for pet-friendly places.",
      "Playdate invitations, community activities and adoption events from recognised organisations.",
      "Personal care experiences are welcome; health advice must not replace veterinary care."
    ],
    "Browse Bunji and Lily’s posts, like or comment, then tap + to share your own pet.",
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
      "Animal cruelty, animal fighting and dangerous challenges.",
      "Harassment, hate speech, threats and exposure of private information.",
      "Scams, spam, misleading advertisements and harmful medical claims.",
      "Illegal animal sales and irresponsible breeding promotions."
    ],
    "Open a post’s options to report harmful or inappropriate content.",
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
      "Let owners block unwanted contact and report posts, messages or playdate incidents.",
      "Review evidence and relevant accounts; prioritise urgent safety concerns.",
      "Use proportionate action: reminders, restrictions or account suspension.",
      "Require respectful, factual reviews and provide an appeal process."
    ],
    "Explore the report and block controls on a pet profile.",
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
      "Trained human moderators make decisions, supported by automated flagging tools.",
      "Use pet welfare specialists for difficult animal-safety cases.",
      "Allow routine pet posts without pre-approval; review reports and suspicious activity closely.",
      "Prioritise serious harm, explain decisions and allow appeals. Live moderation is proposed."
    ],
    "See how a report would move from triage to human review and an appeal.",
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
      "Respect other people, protect animals and obtain permission before posting others.",
      "Disagreement is allowed; threats, cruelty and harassment are not.",
      "Keep personal information private and follow public-venue and meetup rules."
    ],
    "Review the community rules, then share a pet moment through the + button.",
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
      "Encourage playful captions, pet stories, themed events and community activities.",
      "Check email, phone number, government ID and pet vaccination certificates during onboarding.",
      "Make the blue tick open verification details; keep identity documents private.",
      "Offer reporting, blocking and public-meetup guidance. Verification cannot guarantee safe behaviour."
    ],
    "Complete the sample onboarding and see the blue tick on Profile. All document checks are simulated.",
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
      "Free: basic matching, mutual-match messaging, posting and public activities.",
      "OnlyPets+: US$5 per month for unlimited likes, advanced filters, profile boosts and extra perks.",
      "Earn additional revenue from clearly labelled business sponsorships, sponsored events and booking commissions.",
      "Keep safety features free and keep paid promotion separate from compatibility scores."
    ],
    "Explore the US$5/month membership and the sponsored café posts in Feed.",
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
      "A pet’s value and an owner’s visibility should not depend on popularity.",
      "Likes and optional community votes are lighthearted activities, not the main goal.",
      "Prioritise compatibility and interests when suggesting connections.",
      "Measure useful connections, successful playdates, owner satisfaction and safety outcomes."
    ],
    "Try Bunji’s community vote in Feed; participation is optional.",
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
      "Use optional break reminders to encourage owners to spend time outside the app.",
      "Prompt a walk, playtime with a pet or an in-person meetup instead of more scrolling.",
      "Offer optional notifications, clear stopping points and control over popularity counts.",
      "Build supportive local friendships that can reduce loneliness; the app is not a mental-health service."
    ],
    "Preview a ‘Take a paws’ reminder and use Explore to find somewhere to walk.",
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
      "Welcome owners of different ages, backgrounds, experience levels and pet types.",
      "Help owners find suitable company for shy, energetic, older or disabled pets.",
      "Use readable text, labelled controls and accessible navigation; keep community activities free.",
      "Prohibit discrimination and shaming over a pet’s breed, appearance or an owner’s circumstances."
    ],
    "Review pet temperament and owner preferences, then find a suitable walking buddy.",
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
