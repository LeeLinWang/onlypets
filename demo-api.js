const bunji={name:'Bunji',owner:'Bunji’s human',breed:'Breed to be added',age:'?',dist:'1.0',score:97,img:'assets/bunji.jpg',traits:['♡ Festive little friend','🐾 Ready for introductions','🎄 Reindeer style']};dogs.push(bunji);
window.demoScene=function(i){closeModal();switch(i){case 0:go('Discover');break;case 1:index=dogs.findIndex(d=>d.name==='Bunji');go('Discover');break;case 2:index=0;go('Discover');break;case 3:go('Discover');break;case 4:feedFilter='For you';go('Feed');break;case 5:go('Explore');break;case 6:index=0;go('Discover');safety('Milo');break;case 7:go('Profile');modal('<h2>Your space. Your pace. ♡</h2><p>Only your approximate Shanghai neighbourhood is shown. Uploaded photos and demo interactions stay in this browser. Exact home addresses are never requested.</p><p>Report or block unwanted contact, and choose public places for first meetups.</p><p>This prototype uses local storage, sample verification badges and fictional activity data. It has no live moderation or identity checks.</p><button class="btn" onclick="closeModal()">Back to my pack</button>');break;case 8:go('Playdates');break;case 9:go('Profile');premium();break;case 10:if(!state.matched.includes('Milo'))state.matched.push('Milo');window.chatPet='Milo';go('Messages');break}window.scrollTo(0,0)};

const oldNominees=nominees;nominees=()=>[...oldNominees(),{name:'Bunji',img:bunji.img,owner:'Community demo',votes:45}];
render();
const lily={name:'Lily',owner:'Lily’s human',breed:'Breed to be added',age:'?',dist:'1.5',score:96,img:'assets/lily.jpg',traits:['♡ Little companion','🐾 Meet me gently','☁ Cosy moments']};dogs.push(lily);
const nomineesBeforeLily=nominees;nominees=()=>[...nomineesBeforeLily(),{name:'Lily',img:lily.img,owner:'Community demo',votes:38}];
render();

// Feature the owner's pets first without changing the sample profiles.
dogs.sort((a,b)=>{const rank=n=>n==='Bunji'?0:n==='Lily'?1:2;return rank(a.name)-rank(b.name)});index=0;render();
