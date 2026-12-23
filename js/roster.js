"use strict";(()=>{const q=selector=>document.querySelector(selector),root=q(".roster-section");if(!root)return;const viewport=q("#rosterViewport"),track=q("#rosterTrack"),detail=q("#rosterDetail"),poster=q("#rdPoster"),detailImage=q("#rdImage"),reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches,canAnimate=!!(window.gsap&&!reducedMotion),PATH="assets/images/roster/",characters=[{name:"Doctor Doom",alias:"Victor Von Doom",faction:"LATVERIA",image:"doom.webp",color:"#a9c49a",bio:"A scientific genius, master of sorcery and ruler of Latveria. Doom combines intellect, ambition and mystical knowledge.",abilities:["Genius intellect","Advanced armor","Sorcery"],connection:"Doctor Doom is the central antagonist of Avengers: Doomsday. His established comic-book history connects him to the Fantastic Four, cosmic power and reality-altering events.",status:"ANNOUNCED CHARACTER"},{name:"Thor",alias:"Thor Odinson",faction:"AVENGERS",image:"thor-optimized.webp",color:"#70b7f0",bio:"The Asgardian God of Thunder has defended Earth and travelled across distant worlds throughout his cinematic journey.",abilities:["Thunder","Asgardian strength","Stormbreaker"],connection:"Thor's cosmic experience and history with the Avengers make him an important part of a crossover involving multiple realities. His exact role remains to be established.",status:"ANNOUNCED CHARACTER"},{name:"Captain America",alias:"Sam Wilson",faction:"AVENGERS",image:"captain-perf.webp",color:"#7ea3c9",bio:"A former Falcon who inherited the Captain America mantle, bringing leadership, courage and tactical experience to the Avengers.",abilities:["Leadership","Aerial mobility","Shield combat"],connection:"Sam's leadership and responsibility as Captain America provide a natural connection to the Avengers' response to a multiversal crisis.",status:"ANNOUNCED CHARACTER"},{name:"Steve Rogers",alias:"The First Avenger",faction:"AVENGERS LEGACY",image:"steve-perf.webp",color:"#91a6ba",bio:"The original Captain America, whose journey spans decades of history and the foundation of the Avengers.",abilities:["Enhanced strength","Leadership","Combat experience"],connection:"Steve's history with time travel and the Avengers creates interesting possibilities for a story involving alternate timelines.",status:"POTENTIAL STORY CONNECTION"},{name:"Loki",alias:"God of Stories",faction:"THE MULTIVERSE",image:"loki.png",color:"#92bd73",bio:"The former God of Mischief whose journey through the TVA transformed his understanding of time, identity and free will.",abilities:["Illusions","Magic","Temporal knowledge"],connection:"Loki's established connection to branching timelines makes him particularly relevant to discussions of multiversal instability and incursions.",status:"ANNOUNCED CHARACTER"},{name:"Shang-Chi",alias:"Master of the Ten Rings",faction:"MARVEL HEROES",image:"shangchi-perf.webp",color:"#e6a86e",bio:"A highly skilled martial artist and bearer of the mysterious Ten Rings, whose origins remain an important cosmic mystery.",abilities:["Ten Rings","Martial arts","Energy manipulation"],connection:"The unexplained origins and signal associated with the Ten Rings create a potential link to larger cosmic events. Their specific role in Doomsday is not assumed here.",status:"ANNOUNCED CHARACTER"},{name:"Mister Fantastic",alias:"Reed Richards",faction:"FANTASTIC FOUR",image:"reed-optimized.webp",color:"#8ab8dc",bio:"A brilliant scientist, explorer and leader of the Fantastic Four, known for his extraordinary intellect and elastic abilities.",abilities:["Elasticity","Scientific intellect","Invention"],connection:"Reed Richards and Doctor Doom share one of Marvel's most significant comic-book rivalries. Their scientific expertise and opposing ambitions provide important background for Doomsday.",status:"ANNOUNCED CHARACTER"},{name:"Invisible Woman",alias:"Sue Storm",faction:"FANTASTIC FOUR",image:"sue-perf.webp",color:"#b4d7ed",bio:"A founding member of the Fantastic Four with the ability to become invisible and generate powerful protective force fields.",abilities:["Invisibility","Force fields","Team leadership"],connection:"Sue's relationship with the Fantastic Four and the team's established history with Doctor Doom connects her to the broader crossover.",status:"ANNOUNCED CHARACTER"},{name:"Human Torch",alias:"Johnny Storm",faction:"FANTASTIC FOUR",image:"torch-optimized.webp",color:"#e89c5e",bio:"The energetic member of the Fantastic Four who can surround himself with flames, fly and control intense heat.",abilities:["Fire manipulation","Flight","Heat generation"],connection:"Johnny represents the Fantastic Four's involvement in the crossover and their longstanding connection to Doom's comic-book history.",status:"ANNOUNCED CHARACTER"},{name:"The Thing",alias:"Ben Grimm",faction:"FANTASTIC FOUR",image:"thing-perf.webp",color:"#d8a46c",bio:"A founding member of the Fantastic Four, Ben Grimm was transformed by cosmic radiation into a powerful being with a rocky exterior. Behind his extraordinary appearance lies a loyal friend and courageous hero.",abilities:["Superhuman strength","Rock-like durability","Exceptional endurance"],connection:"Ben Grimm is a core member of the Fantastic Four, whose comic-book history is closely connected to Victor von Doom. His exact role in the crossover is not assumed here.",status:"FANTASTIC FOUR MEMBER"},{name:"Magneto",alias:"Erik Lehnsherr",faction:"X-MEN",image:"magneto-optimized.webp",color:"#c58da8",bio:"A powerful mutant whose mastery of magnetism and complex ideology have shaped the history of the X-Men.",abilities:["Magnetism","Metal manipulation","Mutant leadership"],connection:"Magneto connects the established X-Men cinematic universe to the wider crossover. His perspective on power and survival creates an interesting thematic contrast with Doom.",status:"ANNOUNCED CHARACTER"},{name:"Professor X",alias:"Charles Xavier",faction:"X-MEN",image:"professorx-optimized.webp",color:"#c9c5b8",bio:"A gifted telepath and founder of the X-Men, dedicated to coexistence between mutants and humanity.",abilities:["Telepathy","Mental communication","Leadership"],connection:"Charles Xavier represents the X-Men's history and their connection to alternate cinematic realities.",status:"ANNOUNCED CHARACTER"},{name:"Gambit",alias:"Remy LeBeau",faction:"X-MEN",image:"gambit-perf.webp",color:"#d58db5",bio:"A charismatic mutant capable of charging objects with kinetic energy, known for his distinctive playing cards.",abilities:["Kinetic energy","Agility","Mutant abilities"],connection:"Gambit's appearance in the wider multiverse provides another bridge between mutant characters and the Avengers crossover.",status:"ANNOUNCED CHARACTER"},{name:"Sentry",alias:"Robert Reynolds",faction:"NEW AVENGERS",image:"sentry-perf.webp",color:"#e4cc82",bio:"An extraordinarily powerful superhuman whose immense abilities coexist with a complicated personal struggle.",abilities:["Superhuman strength","Flight","Energy projection"],connection:"Sentry introduces extraordinary power into the crossover. How his abilities interact with Doom's ambitions remains an interesting unanswered question.",status:"ANNOUNCED CHARACTER"},{name:"Doctor Strange",alias:"Stephen Strange",faction:"MYSTIC ARTS",image:"strange.png",color:"#d8a66f",bio:"A former surgeon turned master of the mystic arts, with direct experience of alternate dimensions and multiversal threats.",abilities:["Sorcery","Dimensional travel","Mystic knowledge"],connection:"Strange has direct cinematic experience with incursions. This makes him relevant to fan theories about multiversal collapse, regardless of his eventual involvement.",status:"FAN THEORY / POTENTIAL LINK"},{name:"Scarlet Witch",alias:"Wanda Maximoff",faction:"CHAOS MAGIC",image:"wanda-perf.webp",color:"#d67c80",bio:"A powerful practitioner of chaos magic whose abilities have altered reality and crossed dimensional boundaries.",abilities:["Chaos magic","Reality manipulation","Telekinesis"],connection:"Wanda's reality-altering abilities and history with the multiverse create potential narrative connections to Doom. This is speculative rather than a confirmed plot detail.",status:"FAN THEORY / POTENTIAL LINK"},{name:"Wolverine",alias:"Logan",faction:"X-MEN",image:"wolverine-perf.webp",color:"#d6ba67",bio:"A veteran mutant with exceptional regenerative abilities, enhanced senses and an adamantium skeleton.",abilities:["Regeneration","Enhanced senses","Adamantium skeleton"],connection:"Wolverine's cinematic encounters with alternate timelines make him relevant to multiverse fan theories, without assuming a confirmed Doomsday appearance.",status:"FAN THEORY / POTENTIAL LINK"}];let active=0,detailIndex=0,busy=!1,entered=!1,galleryMoving=!1,galleryTimeline=null,profileTimeline=null,hoverTimer=null,transitionImage=null,previousOverflow="";const format=n=>String(n).padStart(2,"0"),clamp=(min,max,value)=>Math.max(min,Math.min(max,value)),WORDS=["DOOM","THOR","CAPTAIN","ROGERS","LOKI","SHANG-CHI","REED","SUE","TORCH","THING","MAGNETO","XAVIER","GAMBIT","SENTRY","STRANGE","WANDA","LOGAN"],MOTION={enter:"expo.out",exit:"power4.in",travel:"power4.inOut",reveal:"power3.out",settle:"back.out(1.12)",duration:{galleryIn:1.15,galleryOut:.75,profileIn:.95,profileOut:.75,characterSwitch:.85}};track.replaceChildren(),characters.forEach((character,index)=>{const card=document.createElement("button");card.type="button",card.className="roster-card",card.dataset.index=index,card.dataset.word=WORDS[index],card.setAttribute("aria-label",`Explore ${character.name}`),card.style.setProperty("--character-color",character.color),card.innerHTML=`

        <div class="rg-environment"></div>

        <div class="rg-grid"></div>

        <div class="rg-stripe"></div>

        <div class="rg-word">
            ${WORDS[index]}
        </div>

        <div class="roster-card-image">

            <img
                src="${PATH}${character.image}"
                alt=""
                draggable="false">

        </div>

        <div class="rg-outline"></div>

        <span class="roster-card-number">
            ${format(index+1)}
        </span>

        <span class="roster-card-vertical">
            ${character.name}
        </span>

        <div class="roster-card-copy">

            <small>${character.faction}</small>

            <h3>${character.name}</h3>

            <span>EXPLORE CHARACTER ↗</span>

        </div>

    `,track.append(card)});const cards=[...track.querySelectorAll(".roster-card")];let orbit=null;function createGraphic(className){const existing=detail.querySelector("."+className);if(existing)return existing;const element=document.createElement("div");return element.className=className,element.setAttribute("aria-hidden","true"),detail.append(element),element}const profileWord=createGraphic("rd-motion-word"),profileGrid=createGraphic("rd-motion-grid"),profileRing=createGraphic("rd-motion-ring"),profileWipe=createGraphic("rd-motion-wipe");detail.setAttribute("aria-labelledby","rdName");function getDimensions(){const width=viewport.clientWidth||innerWidth,mobile=innerWidth<=768;return{expanded:mobile?width*.72:clamp(280,480,width*.29),compressed:mobile?66:clamp(70,125,width*.068)}}function getScrollTarget(index,dimensions){const gap=parseFloat(getComputedStyle(track).gap)||5,totalWidth=dimensions.expanded+dimensions.compressed*(characters.length-1)+gap*(characters.length-1),center=index*(dimensions.compressed+gap)+dimensions.expanded/2;return clamp(0,Math.max(0,totalWidth-viewport.clientWidth),center-viewport.clientWidth/2)}function updateLabels(index){q("#rosterName").textContent=characters[index].name,q("#rosterNumber").textContent=`${format(index+1)} / ${characters.length}`}function setStaticLayout(index,move=!1){if(orbit){move?orbit.go(index,!1):orbit.render();return}const dimensions=getDimensions();cards.forEach((card,i)=>{const selected=i===index;card.classList.toggle("active",selected),card.setAttribute("aria-current",String(selected)),card.style.flexBasis=(selected?dimensions.expanded:dimensions.compressed)+"px",card.style.setProperty("--image-scale","1"),card.style.setProperty("--image-x","0px"),card.querySelector(".rg-environment").style.opacity=selected?".8":".28",card.querySelector(".rg-word").style.opacity=selected?".25":"0",card.querySelector(".rg-grid").style.opacity=selected?".45":"0",card.querySelector(".rg-stripe").style.opacity=selected?".13":"0",card.querySelector(".rg-outline").style.opacity=selected?"1":"0",canAnimate&&(gsap.set(card.querySelector(".rg-word"),{clearProps:"transform"}),gsap.set(card.querySelector(".roster-card-copy").children,{clearProps:"transform,opacity,clipPath"}))}),active=index,updateLabels(index),q("#rosterProgress").style.width=`${(index+1)/characters.length*100}%`,move&&(viewport.scrollLeft=getScrollTarget(index,dimensions))}function activate(index,move=!1){if(orbit){if(busy||detail.open||takeoverActive)return;orbit.go(index,!0);return}if(busy||detail.open||takeoverActive)return;if((entranceTimeline?.isActive()||exiting)&&restoreGallery(),index=clamp(0,characters.length-1,index),!canAnimate){setStaticLayout(index,move);return}clearTimeout(hoverTimer),galleryTimeline?.kill();const widths=cards.map(card=>card.getBoundingClientRect().width),previous=active,dimensions=getDimensions(),direction=index>=previous?1:-1;active=index,galleryMoving=!0,cards.forEach((card,i)=>{card.style.flexBasis=widths[i]+"px",card.classList.toggle("active",i===index),card.setAttribute("aria-current",String(i===index))}),updateLabels(index);const currentScroll=viewport.scrollLeft,targetScroll=move?getScrollTarget(index,dimensions):currentScroll,cameraState={progress:0},selected=cards[index],word=selected.querySelector(".rg-word"),copy=selected.querySelector(".roster-card-copy");galleryTimeline=gsap.timeline({defaults:{ease:"power4.inOut"},onComplete(){galleryMoving=!1}}),galleryTimeline.to(cards,{flexBasis:i=>i===index?dimensions.expanded:dimensions.compressed,duration:.72},0),galleryTimeline.to(cameraState,{progress:1,duration:.72,onUpdate(){viewport.scrollLeft=currentScroll+(targetScroll-currentScroll)*cameraState.progress}},0),galleryTimeline.to(cards,{"--image-scale":i=>i===index?1:.97,"--image-x":"0px",duration:.65,ease:"power3.out"},0),galleryTimeline.to(cards.map(card=>card.querySelector(".rg-environment")),{opacity:i=>i===index?.8:.28,duration:.65},0),galleryTimeline.to(cards.map(card=>card.querySelector(".rg-grid")),{opacity:i=>i===index?.45:0,duration:.5},.1),galleryTimeline.to(cards.map(card=>card.querySelector(".rg-outline")),{opacity:i=>i===index?1:0,duration:.5},.2),galleryTimeline.to(cards.map(card=>card.querySelector(".rg-stripe")),{opacity:i=>i===index?.13:0,duration:.65},0),galleryTimeline.to(cards.filter((_,i)=>i!==index).map(card=>card.querySelector(".rg-word")),{opacity:0,duration:.22},0),previous!==index&&(galleryTimeline.fromTo(word,{x:direction*110,opacity:0,scale:1.15},{x:0,opacity:.25,scale:1,duration:.85,ease:"power3.out"},.08),galleryTimeline.fromTo(selected,{"--image-x":`${direction*35}px`},{"--image-x":"0px",duration:.75,ease:"power3.out"},0),galleryTimeline.fromTo(copy.children,{y:25,opacity:0,clipPath:"inset(100% 0 0 0)"},{y:0,opacity:1,clipPath:"inset(0% 0 0 0)",duration:.5,stagger:.06,ease:"power3.out"},.28)),galleryTimeline.fromTo("#rosterName",{y:8,opacity:.3},{y:0,opacity:1,duration:.4,ease:"power3.out"},.12),galleryTimeline.to("#rosterProgress",{width:`${(index+1)/characters.length*100}%`,duration:.72},0)}cards.forEach((card,index)=>{card.addEventListener("click",()=>{busy||detail.open||takeoverActive||(orbit?.cancel(),openDetail(index))})}),q("#rosterPrev").onclick=()=>{activate(active-1,!0)},q("#rosterNext").onclick=()=>{activate(active+1,!0)};function renderDetail(index){const character=characters[index];detailIndex=index,detail.style.setProperty("--detail-accent",character.color),detailImage.src=PATH+character.image,detailImage.alt=character.name,profileWord.textContent=WORDS[index],q("#rdFaction").textContent=character.faction,q("#rdName").textContent=character.name,q("#rdAlias").textContent=character.alias,q("#rdBio").textContent=character.bio,q("#rdConnection").textContent=character.connection,q("#rdStatus").textContent=character.status,q("#rdCounter").textContent=`${format(index+1)} / ${characters.length}`;const abilities=q("#rdAbilities");abilities.replaceChildren(),character.abilities.forEach(ability=>{const element=document.createElement("span");element.textContent=ability,abilities.append(element)})}function getProfileContent(){return[q("#rdFaction"),q("#rdName"),q("#rdAlias"),q("#rdBio"),q("#rdAbilities"),q(".rd-connection"),q(".rd-header"),q(".rd-footer")].filter(Boolean)}function getRect(element){const rect=element.getBoundingClientRect();return{left:rect.left,top:rect.top,width:rect.width,height:rect.height,right:rect.right,bottom:rect.bottom}}function containRect(image,box){const iw=image.naturalWidth||1,ih=image.naturalHeight||1,scale=Math.min(box.width/iw,box.height/ih),width=iw*scale,height=ih*scale,left=box.left+(box.width-width)/2,top=box.top+box.height-height;return{left,top,width,height,right:left+width,bottom:top+height}}function createTransitionImage(source,rect){const image=document.createElement("img");return image.src=source.currentSrc||source.src,image.alt="",image.className="roster-transition-image",Object.assign(image.style,{left:rect.left+"px",top:rect.top+"px",width:rect.width+"px",height:rect.height+"px"}),detail.append(image),image}function getClip(imageRect,cardRect){const viewRect=getRect(viewport),top=Math.max(0,cardRect.top-imageRect.top,viewRect.top-imageRect.top,-imageRect.top),right=Math.max(0,imageRect.right-cardRect.right,imageRect.right-viewRect.right,imageRect.right-innerWidth),bottom=Math.max(0,imageRect.bottom-cardRect.bottom,imageRect.bottom-viewRect.bottom,imageRect.bottom-innerHeight),left=Math.max(0,cardRect.left-imageRect.left,viewRect.left-imageRect.left,-imageRect.left);return`inset(${top}px ${right}px
                  ${bottom}px ${left}px)`}async function openDetail(index){if(busy||detail.open||takeoverActive)return;busy=!0,clearTimeout(hoverTimer),entranceTimeline?.kill(),galleryTimeline?.kill(),restoreGallery(),galleryMoving=!1;const card=cards[index],source=card.querySelector("img");await source.decode().catch(()=>{});const sourceRect=getRect(source),cardRect=getRect(card);if(previousOverflow=document.body.style.overflow,renderDetail(index),document.body.style.overflow="hidden",detail.showModal(),detail.scrollTop=0,await detailImage.decode().catch(()=>{}),!canAnimate||innerWidth<=768){busy=!1;return}const target=containRect(detailImage,getRect(detailImage));transitionImage=createTransitionImage(source,sourceRect);const content=getProfileContent();gsap.set(poster,{opacity:0}),gsap.set(transitionImage,{clipPath:getClip(sourceRect,cardRect)}),gsap.set(".rd-background",{opacity:0,scale:1.2}),gsap.set(profileWord,{opacity:0,x:140,scale:1.2}),gsap.set(profileRing,{opacity:0,scale:.65,rotation:-35}),gsap.set(profileGrid,{opacity:0}),gsap.set(".rd-shading",{opacity:0}),gsap.set(content,{opacity:0,y:25,clipPath:"inset(100% 0 0 0)"}),profileTimeline=gsap.timeline({onComplete(){transitionImage?.remove(),transitionImage=null,busy=!1}}),profileTimeline.to(".rd-background",{opacity:1,scale:1,duration:.9,ease:"power3.out"},0),profileTimeline.to(transitionImage,{left:target.left,top:target.top,width:target.width,height:target.height,clipPath:"inset(0px 0px 0px 0px)",duration:.85,ease:"power4.inOut"},0),profileTimeline.to(profileWord,{x:0,scale:1,opacity:.13,duration:1.1,ease:"power4.out"},.12),profileTimeline.to(profileRing,{opacity:.14,scale:1,rotation:0,duration:1.1,ease:"power3.out"},.2),profileTimeline.to(profileGrid,{opacity:1,duration:.7},.25),profileTimeline.to(".rd-shading",{opacity:1,duration:.65},.2),profileTimeline.set(poster,{opacity:1},.85),profileTimeline.set(transitionImage,{opacity:0},.85),profileTimeline.to(content,{opacity:1,y:0,clipPath:"inset(0% 0 0 0)",duration:.55,stagger:.045,ease:"power4.out"},.42)}function resetProfile(){transitionImage?.remove(),transitionImage=null,canAnimate&&gsap.set([poster,profileWord,profileGrid,profileRing,profileWipe,q(".rd-background"),q(".rd-shading"),...getProfileContent()],{clearProps:"transform,opacity,clipPath"})}function finishClose(){resetProfile();const selected=detailIndex;active=selected,setStaticLayout(selected,!0),detail.close(),document.body.style.overflow=previousOverflow,busy=!1,tryOrbitInit(),cards[selected].focus({preventScroll:!0})}function closeDetail(){if(!detail.open||busy)return;if(busy=!0,!canAnimate||innerWidth<=768){finishClose();return}setStaticLayout(detailIndex,!0);const card=cards[detailIndex],targetImage=card.querySelector("img"),target=getRect(targetImage),cardRect=getRect(card),source=containRect(detailImage,getRect(detailImage));transitionImage=createTransitionImage(detailImage,source);const content=getProfileContent();gsap.set(poster,{opacity:0}),profileTimeline=gsap.timeline({defaults:{ease:MOTION.travel},onComplete:finishClose}),profileTimeline.to(content,{y:25,opacity:0,clipPath:"inset(100% 0 0 0)",duration:.32,stagger:{each:.025,from:"end"},ease:MOTION.exit},0),profileTimeline.to(profileWord,{x:-180,opacity:0,scale:1.12,duration:.6,ease:MOTION.exit},.08),profileTimeline.to(profileRing,{scale:.55,rotation:-30,opacity:0,duration:.65,ease:MOTION.travel},.05),profileTimeline.to(transitionImage,{left:target.left,top:target.top,width:target.width,height:target.height,clipPath:getClip(target,cardRect),duration:.85,ease:MOTION.travel},.12),profileTimeline.to([profileGrid,q(".rd-background"),q(".rd-shading")],{opacity:0,duration:.65,ease:MOTION.exit},.2)}q("#rdClose").onclick=closeDetail,detail.addEventListener("cancel",event=>{event.preventDefault(),closeDetail()});async function changeDetail(direction){if(busy||!detail.open)return;busy=!0;const next=(detailIndex+direction+characters.length)%characters.length,preload=new Image;if(preload.src=PATH+characters[next].image,await preload.decode().catch(()=>{}),!canAnimate){renderDetail(next),busy=!1;return}profileTimeline?.kill();const content=getProfileContent(),origin=direction>0?"left center":"right center",exitOrigin=direction>0?"right center":"left center";profileTimeline=gsap.timeline({onComplete(){busy=!1}}),profileTimeline.to(content,{x:-direction*45,opacity:0,clipPath:"inset(0 0 100% 0)",duration:.28,stagger:{each:.018,from:"end"},ease:"power3.in"},0),profileTimeline.to(poster,{x:-direction*150,scale:.94,opacity:0,duration:.42,ease:"power4.in"},0),profileTimeline.to(profileWord,{x:-direction*220,opacity:0,duration:.38,ease:"power4.in"},0),profileTimeline.fromTo(profileWipe,{scaleX:0,transformOrigin:origin},{scaleX:1,duration:.34,ease:"power4.inOut"},.1),profileTimeline.call(()=>{renderDetail(next)},[],.44),profileTimeline.set(poster,{x:direction*140,scale:.94,opacity:0},.45),profileTimeline.set(profileWord,{x:direction*180,opacity:0},.45),profileTimeline.set(content,{x:direction*30,y:20,opacity:0,clipPath:"inset(100% 0 0 0)"},.45),profileTimeline.set(profileWipe,{transformOrigin:exitOrigin},.45),profileTimeline.to(profileWipe,{scaleX:0,duration:.48,ease:"power4.inOut"},.46),profileTimeline.to(poster,{x:0,scale:1,opacity:1,duration:.75,ease:"expo.out"},.49),profileTimeline.to(profileWord,{x:0,opacity:.13,duration:.85,ease:"expo.out"},.5),profileTimeline.to(content,{x:0,y:0,opacity:1,clipPath:"inset(0% 0 0 0)",duration:.55,stagger:.035,ease:"power4.out"},.65)}q("#rdPrev").onclick=()=>{changeDetail(-1)},q("#rdNext").onclick=()=>{changeDetail(1)},detail.addEventListener("keydown",event=>{event.key==="ArrowRight"&&(event.preventDefault(),changeDetail(1)),event.key==="ArrowLeft"&&(event.preventDefault(),changeDetail(-1))});const cinemaStage=q(".cinema"),gateway=window.DoomGateway;let lastGesture=0,touchY=null;const shell=root.querySelector(".roster-shell"),header=root.querySelector(".roster-header"),heading=root.querySelector(".roster-heading"),titleGroup=heading?.firstElementChild,title=heading?.querySelector("h2"),eyebrow=heading?.querySelector(".roster-eyebrow"),description=heading?.querySelector("p");description&&(description.textContent=description.textContent.replace(/Sixteen characters/i,"Seventeen characters"));const headerParts=Array.from(header?.children||[]),footers=[root.querySelector(".roster-footer"),root.querySelector(".roster-instruction")].filter(Boolean),imageLayers=cards.map(c=>c.querySelector(".roster-card-image")),titleParts=[eyebrow,title].filter(Boolean),introTargets=[...new Set([header,heading,titleGroup,title,eyebrow,description,...headerParts,...footers,...cards,...imageLayers,track].filter(Boolean))],anchor=document.createComment("original roster position");root.before(anchor);let entranceTimeline=null,takeoverActive=!1,exiting=!1,mounted=!1,ready=!1,scene="hero",lockY=null,safetyTimer=null,savedBehavior="",frame=0;const pin=()=>window.ScrollTrigger?.getById("doom-incursion-scroll"),seek=target=>document.dispatchEvent(new CustomEvent("incursion:seek",{detail:{target}})),jump=y=>window.scrollTo({top:y,behavior:"instant"}),skip=document.createElement("button");skip.type="button",skip.className="roster-stage-skip",skip.textContent="SKIP TRANSITION / ESC",skip.hidden=!0,document.body.append(skip),(function(){const style=document.createElement("style");style.textContent=`

/* REMOVE BLACK OVAL ARTIFACT */

body .roster-section.roster-orbit
#rosterViewport::before,

body .roster-section.roster-orbit
#rosterTrack::before,

body .roster-section.roster-orbit
#rosterTrack::after {

    content: none !important;

    display: none !important;

}


/* =====================================
   CINEMATIC ENVIRONMENT
===================================== */

body .roster-section.roster-orbit,

body .roster-section.roster-intro-shot {

    background:

        radial-gradient(
            ellipse at 50% 40%,
            #263b2d47,
            transparent 65%
        ),

        linear-gradient(

            180deg,

            rgba(
                16,
                21,
                16,
                var(--roster-cover, 1)
            ),

            rgba(
                5,
                8,
                6,
                var(--roster-cover, 1)
            )

        ),

        url("assets/images/incursion-space.webp")
        center / cover no-repeat,

        #080b09 !important;

}


/* =====================================
   EXPLORE CHARACTER EDITORIAL BUTTON
===================================== */

body .roster-section.roster-orbit
.orbit-explore {

    bottom: 2px !important;

    left: 50% !important;

    transform:
        translateX(-50%) !important;

    background:
        transparent !important;

    color:
        #dce4d7 !important;

    border:
        0 !important;

    border-bottom:

        1px solid
        var(--orbit-accent, #afc5a8)
        !important;

    min-width:
        0 !important;

    width:
        max-content !important;

    height:
        32px !important;

    padding:
        0 5px !important;

    gap: 20px;

    font-size:
        11px !important;

    letter-spacing:
        .15em !important;

}


body .roster-section.roster-orbit
.orbit-explore:hover {

    color:

        var(--orbit-accent, #afc5a8)

        !important;

}


.roster-orbit .orbit-explore span:last-child {

    font-size: 17px;

    transition:
        transform .3s ease;

}


.roster-orbit .orbit-explore:hover
span:last-child {

    transform:
        translate(3px, -3px);

}


/* =====================================
   SIDE CHAPTER NAVIGATION
===================================== */

body .roster-section.roster-orbit
.orbit-chapter {

    background:
        transparent !important;

    border:
        0 !important;

    padding:
        12px 10px !important;

}


body .roster-section.roster-orbit
.orbit-back {

    border-left:

        1px solid #a7b5a344

        !important;

}


body .roster-section.roster-orbit
.orbit-next {

    border-right:

        1px solid #a7b5a344

        !important;

}


.roster-orbit .orbit-chapter-icon {

    transition:
        transform .35s ease;

}


.roster-orbit .orbit-next:hover
.orbit-chapter-icon {

    transform:
        translateX(6px);

}


.roster-orbit .orbit-back:hover
.orbit-chapter-icon {

    transform:
        translateX(-6px);

}


/* =====================================
   CLEAN INTRO COMPOSITION
===================================== */

body .roster-section.roster-intro-shot
.roster-header {

    border-color:
        transparent !important;

}


body .roster-section.roster-intro-shot
.roster-header::before,

body .roster-section.roster-intro-shot
.roster-header::after {

    opacity:
        0 !important;

}


.roster-intro-shot .roster-header,

.roster-intro-shot .roster-heading {

    z-index:
        20 !important;

}


.roster-intro-shot .orbit-actions {

    opacity:
        0 !important;

    visibility:
        hidden !important;

    pointer-events:
        none !important;

}


/* =====================================
   MOBILE
===================================== */

@media (max-width: 768px) {

    body .roster-section.roster-orbit
    .orbit-explore {

        height:
            27px !important;

        font-size:
            9px !important;

        gap: 12px;

    }

}

    `,document.head.append(style)})();function clearGalleryMotion(){if(galleryTimeline?.kill(),clearTimeout(hoverTimer),orbit){orbit.cancel(),gsap.set(introTargets.filter(el=>!cards.includes(el)&&!imageLayers.includes(el)&&el!==track),{clearProps:"transform,opacity,clipPath,visibility"}),gsap.set(viewport,{clearProps:"transform,opacity,clipPath,visibility"}),orbit.reveal(1),orbit.resize();return}canAnimate&&(gsap.killTweensOf(cards),gsap.set(introTargets,{clearProps:"transform,opacity,clipPath,visibility"}),gsap.set(cards.flatMap(c=>Array.from(c.querySelectorAll(".roster-card-copy > *"))),{clearProps:"transform,opacity,clipPath"}),gsap.set(q("#rosterName"),{clearProps:"transform,opacity"})),setStaticLayout(active,!0)}function restoreGallery(){takeoverActive||(entranceTimeline?.kill(),entranceTimeline=null,exiting=!1,galleryMoving=!1,clearGalleryMotion())}function preventScroll(e){takeoverActive&&!e.ctrlKey&&(e.touches?.length||0)<2&&e.cancelable&&e.preventDefault()}function keyLock(e){if(takeoverActive){if(e.key==="Escape"){e.preventDefault(),finishStage();return}e.target===skip&&[" ","Enter"].includes(e.key)||["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(e.key)&&e.preventDefault()}}function enforceLock(){takeoverActive&&lockY!==null&&Math.abs(window.scrollY-lockY)>2&&jump(lockY)}function lock(){takeoverActive=!0,galleryMoving=!0,root.inert=!0,root.classList.add("is-assembling"),skip.hidden=!1,savedBehavior=document.documentElement.style.scrollBehavior,document.documentElement.style.scrollBehavior="auto",window.addEventListener("wheel",preventScroll,{passive:!1,capture:!0}),window.addEventListener("touchmove",preventScroll,{passive:!1,capture:!0}),window.addEventListener("keydown",keyLock,!0),window.addEventListener("scroll",enforceLock,{passive:!0}),clearTimeout(safetyTimer),safetyTimer=setTimeout(finishStage,6500)}function unlock(){clearTimeout(safetyTimer),lockY=null,takeoverActive=!1,galleryMoving=!1,root.classList.remove("is-assembling"),skip.hidden=!0,document.documentElement.style.scrollBehavior=savedBehavior,window.removeEventListener("wheel",preventScroll,!0),window.removeEventListener("touchmove",preventScroll,!0),window.removeEventListener("keydown",keyLock,!0),window.removeEventListener("scroll",enforceLock)}function align(target){lockY=null,seek(target),lockY=window.scrollY}function finishStage(){if(takeoverActive){if(root.classList.remove("roster-intro-shot"),root.style.removeProperty("--roster-cover"),canAnimate&&gsap.set(viewport,{clearProps:"filter"}),entranceTimeline?.kill(),entranceTimeline=null,cancelAnimationFrame(frame),frame=0,scene==="gateway-entering"||scene==="gateway-leaving"){const show=scene==="gateway-entering";clearGalleryMotion(),gateway.settle(show),gsap.set(shell,{clearProps:"transform,opacity"}),gsap.set(root,{autoAlpha:1}),root.inert=show,scene=show?"gateway":"archive"}else scene==="leaving"?((pin()?.progress??1)>.001&&(gsap.set(root,{autoAlpha:1}),align("hero")),clearGalleryMotion(),gsap.set(root,{autoAlpha:0}),scene="hero",root.inert=!0):(align("archive"),clearGalleryMotion(),gsap.set(root,{autoAlpha:1}),scene="archive",root.inert=!1);exiting=!1,lastGesture=performance.now(),unlock(),tryOrbitInit()}}skip.addEventListener("click",finishStage);const cinematicLabels=[headerParts[0],headerParts[1],eyebrow,title].filter(Boolean);function titlePose(){const stage=root.getBoundingClientRect(),mobile=stage.width<768,slots=[.35,.4,.46,.56];return cinematicLabels.map((el,i)=>{const box=el.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(el);const text=range.getBoundingClientRect(),r=text.width&&text.height?text:box,originX=r.left+r.width/2-box.left,originY=r.top+r.height/2-box.top,desired=[mobile?1.1:1.35,1,1,mobile?1.5:2.55][i],scale=Math.min(desired,stage.width*.82/Math.max(1,r.width),stage.height*(i===3?.2:.055)/Math.max(1,r.height));return{el,x:stage.left+stage.width/2-(r.left+r.width/2),y:stage.top+stage.height*slots[i]-(r.top+r.height/2),scale,transformOrigin:`${originX}px ${originY}px`}})}function playArchiveEntrance(){if(!mounted||!ready||scene!=="hero"||takeoverActive||busy||detail.open)return;scene="entering",lock(),align("archive"),clearGalleryMotion(),galleryMoving=!0,root.classList.add("roster-intro-shot"),root.style.setProperty("--roster-cover",".55");const poses=titlePose(),extras=[description,...footers].filter(Boolean);gsap.set(root,{autoAlpha:0}),gsap.set(extras,{opacity:0,y:14}),gsap.set(viewport,{opacity:0,y:20,scale:1.06,filter:"blur(12px)",clipPath:"inset(0% 10% 0% 10%)"}),orbit?.reveal(0),poses.forEach(({el,x,y,scale,transformOrigin})=>{gsap.set(el,{x,y:y+16,scale,transformOrigin,opacity:0,clipPath:"inset(100% 0% 0% 0%)"})}),entranceTimeline=gsap.timeline({onComplete:finishStage});const tl=entranceTimeline;if(tl.to(root,{autoAlpha:1,duration:.85,ease:"sine.inOut"},0),tl.to(viewport,{opacity:.19,y:8,scale:1.03,filter:"blur(8px)",duration:1.15,ease:"sine.inOut"},.35),poses.forEach(({el,y},i)=>{tl.to(el,{y,opacity:1,clipPath:"inset(0% 0% 0% 0%)",duration:i===3?.85:.6,ease:"power3.out"},.35+i*.17)}),tl.to(cinematicLabels,{x:0,y:0,scale:1,duration:1.1,ease:"power3.inOut"},1.9),tl.to(root,{"--roster-cover":1,duration:1.15,ease:"sine.inOut"},2.05),tl.to(viewport,{opacity:1,y:0,scale:1,filter:"blur(0px)",clipPath:"inset(0% 0% 0% 0%)",duration:1.4,ease:"power3.out"},2.4),orbit){const shot={reveal:0};tl.to(shot,{reveal:1,duration:1.55,ease:"power3.out",onUpdate(){orbit.reveal(shot.reveal)}},2.25)}tl.to(extras,{opacity:1,y:0,duration:.7,stagger:.08,ease:"power2.out"},3.1)}function playArchiveExit(){if(!mounted||scene!=="archive"||takeoverActive||busy||detail.open)return;scene="leaving",exiting=!0,lock(),align("archive"),clearGalleryMotion(),galleryMoving=!0;const poses=titlePose(),v=viewport.getBoundingClientRect(),visible=cards.filter(c=>{const r=c.getBoundingClientRect();return r.right>v.left&&r.left<v.right});gsap.set(root,{autoAlpha:1}),entranceTimeline=gsap.timeline({onComplete:finishStage});const tl=entranceTimeline;if(tl.to([description,...footers].filter(Boolean),{opacity:0,y:12,duration:.38,ease:"sine.inOut"},0),orbit){const shot={reveal:1};tl.to(viewport,{opacity:0,y:-18,clipPath:"inset(0% 12% 0% 12%)",duration:.85,ease:"power3.inOut"},.05),tl.to(shot,{reveal:0,duration:.85,ease:"power3.inOut",onUpdate(){orbit.reveal(shot.reveal)}},.05)}else tl.to(visible,{opacity:0,x:-22,rotationY:12,transformPerspective:1600,clipPath:"inset(0% 0% 0% 100%)",duration:.75,stagger:{amount:.2,from:"end"},ease:"power3.inOut"},.05);poses.forEach(({el,x,y,scale,transformOrigin})=>{tl.set(el,{transformOrigin},.32),tl.to(el,{x,y,scale,duration:.82,ease:"power3.inOut"},.32)}),tl.to(cinematicLabels,{opacity:0,y:"-=12",clipPath:"inset(0% 0% 100% 0%)",duration:.48,stagger:{each:.06,from:"end"},ease:"power2.in"},1.25),tl.call(()=>align("hero"),[],1.96),tl.to(root,{autoAlpha:0,duration:.9,ease:"sine.inOut"},1.97)}function mountArchive(){!canAnimate||!window.ScrollTrigger||!cinemaStage||mounted||(cinemaStage.append(root),root.classList.add("roster-on-stage"),gateway?.mount(),root.inert=!0,mounted=!0,scene="hero",gsap.set(root,{autoAlpha:0}),clearGalleryMotion())}function resetArchive(){root.classList.remove("roster-intro-shot"),root.style.removeProperty("--roster-cover"),canAnimate&&gsap.set(viewport,{clearProps:"filter"}),ready=!1,cancelAnimationFrame(frame),frame=0,gateway?.reset(),canAnimate&&gsap.set(shell,{clearProps:"transform,opacity"}),entranceTimeline?.kill(),entranceTimeline=null,takeoverActive&&unlock(),mounted&&(root.classList.remove("roster-on-stage"),anchor.after(root),root.inert=!1,gsap.set(root,{clearProps:"opacity,visibility"}),clearGalleryMotion()),mounted=!1,scene="hero",exiting=!1,orbit&&orbit.reset()}function checkPosition(progress,direction){!ready||!mounted||takeoverActive||busy||detail.open||matchMedia("(max-width: 768px)").matches&&scene==="archive"||(scene==="hero"&&direction>0&&progress>=.975?playArchiveEntrance():scene==="archive"&&direction<0&&progress<.975&&playArchiveExit())}document.addEventListener("incursion:prepare",mountArchive),document.addEventListener("incursion:layout-ready",()=>{mounted||(mountArchive(),mounted&&ScrollTrigger.refresh()),mounted&&(ready=!0,clearGalleryMotion(),pin()?.progress>=.975&&playArchiveEntrance())}),document.addEventListener("incursion:position",e=>{if(!ready||!mounted||takeoverActive||frame)return;const direction=e.detail.direction;frame=requestAnimationFrame(()=>{frame=0,checkPosition(pin()?.progress??e.detail.progress,direction)})}),document.addEventListener("incursion:autoplay-complete",playArchiveEntrance.bind(null)),document.addEventListener("incursion:before-reset",resetArchive);function changeGateway(show){return!gateway||!ready||!mounted||takeoverActive||busy||detail.open||gateway.navigating||scene!==(show?"archive":"gateway")?!1:(scene=show?"gateway-entering":"gateway-leaving",lock(),align("archive"),clearGalleryMotion(),galleryMoving=!0,entranceTimeline=gsap.timeline({onComplete:finishStage}),show?(entranceTimeline.to(shell,{scale:.985,opacity:.65,duration:.85,ease:"sine.inOut"},0),gateway.enter(entranceTimeline)):(gsap.set(shell,{scale:.985,opacity:.65}),entranceTimeline.to(shell,{scale:1,opacity:1,duration:1.05,ease:"sine.inOut"},.1),gateway.leave(entranceTimeline)),!0)}document.addEventListener("nexus:return",()=>changeGateway(!1));function gatewayGesture(e,delta,fresh=null){if(window.DoomFinalChapter?.scrollLocked){e.cancelable&&e.preventDefault(),e.stopImmediatePropagation(),window.DoomFinalChapter.holdGesture();return}if(window.DoomFinalChapter?.active||e.target?.closest?.(".nx-dossier")&&gateway?.navigating||!ready||!mounted||!["archive","gateway"].includes(scene)||detail.open||!gateway&&!orbit)return;const direction=Math.sign(delta);if(!direction)return;const now=performance.now(),quiet=now-lastGesture;if(lastGesture=now,e.cancelable&&e.preventDefault(),e.stopImmediatePropagation(),!(takeoverActive||busy||gateway?.navigating)){if(scene==="archive"&&orbit){if(orbit.consume(delta)||!(fresh??quiet>=350))return;direction>0&&gateway?changeGateway(!0):direction<0&&playArchiveExit();return}(fresh??quiet>=350)&&(scene==="archive"&&direction>0?changeGateway(!0):scene==="gateway"&&direction>0?window.DoomFinalChapter?.openTimeline():scene==="gateway"&&direction<0?changeGateway(!1):scene==="archive"&&direction<0&&playArchiveExit())}}window.addEventListener("wheel",e=>{if(e.ctrlKey)return;const inOrbit=scene==="archive"&&orbit;if(!inOrbit&&(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)))return;const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY),main=horizontal?e.deltaX:e.deltaY,other=horizontal?e.deltaY:e.deltaX,delta=inOrbit?main+other*.35:e.deltaY,multiplier=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1;Math.abs(delta)<2||gatewayGesture(e,clamp(-300,300,delta*multiplier))},{capture:!0,passive:!1});let touchFresh=!0,touchStartX=0,touchStartY=0,verticalGesture=!1;window.addEventListener("touchstart",e=>{if(e.touches.length!==1){touchY=null;return}touchStartX=e.touches[0].clientX,touchStartY=e.touches[0].clientY,touchY=touchStartY,touchFresh=!0,verticalGesture=!1},{passive:!0}),window.addEventListener("touchmove",e=>{if(orbit?.dragEnabled&&scene==="archive"&&viewport.contains(e.target)){e.touches.length===1&&e.cancelable&&e.preventDefault();return}if(touchY===null||e.touches.length!==1||detail.open)return;const point=e.touches[0];if(!verticalGesture){const dx=Math.abs(point.clientX-touchStartX),dy=Math.abs(point.clientY-touchStartY);if(dy<8||dx>dy)return;verticalGesture=!0}const delta=touchY-point.clientY;touchY=point.clientY,!(Math.abs(delta)<1)&&(gatewayGesture(e,delta*2,touchFresh),touchFresh=!1)},{capture:!0,passive:!1}),window.addEventListener("touchend",()=>{touchY=null},{passive:!0}),window.addEventListener("touchcancel",()=>{touchY=null},{passive:!0}),window.addEventListener("keydown",e=>{if(!e.target?.closest?.("a,input,textarea,select,[contenteditable],dialog[open]")&&!(e.target?.closest?.("button")&&!root.contains(e.target))&&["ArrowDown","PageDown","ArrowUp","PageUp"].includes(e.key)){const direction=["ArrowDown","PageDown"].includes(e.key)?1:-1;gatewayGesture(e,direction*(e.key.startsWith("Page")?500:150),!e.repeat)}},!0),document.addEventListener("click",e=>{!ready||!mounted||!e.target.closest?.('a[href="#doom-story"]')||(e.preventDefault(),scene==="hero"&&playArchiveEntrance())}),window.addEventListener("scroll",()=>{const mobile=matchMedia("(max-width: 768px)").matches;if(!(scene==="gateway"||mobile&&scene==="archive")||takeoverActive||!mounted||ScrollTrigger.isRefreshing)return;const trigger=pin();if(!trigger)return;const target=Math.min(ScrollTrigger.maxScroll(window),Math.max(trigger.start,trigger.end-2));Math.abs(window.scrollY-target)>2&&jump(target)},{passive:!0});let resizeTimer;window.addEventListener("resize",()=>{clearTimeout(resizeTimer),resizeTimer=setTimeout(()=>{takeoverActive&&finishStage(),!busy&&!detail.open&&scene!=="gateway"&&restoreGallery()},160)}),window.addEventListener("pagehide",()=>{takeoverActive&&finishStage()});const ORBIT_CONFIG={cardWidth:320,cardHeight:540,spacing:1.12,scrollPerCharacter:250,fov:36,buttonDuration:.85};let orbitThree=null;function tryOrbitInit(){if(!(orbit||!orbitThree||takeoverActive||busy||detail.open))try{orbit=createOrbit(orbitThree),console.log("DOOMSDAY — 3D Convergence Ring Ready")}catch(error){console.error("Orbit initialization failed",error)}}function createOrbit(THREE){const cfg=ORBIT_CONFIG,n=cards.length,TAU=Math.PI*2,step=TAU/n,span=n*cfg.scrollPerCharacter,radius=cfg.cardWidth*cfg.spacing/(2*Math.sin(step/2)),state={rotation:0,reveal:1},mod=(x,m)=>(x%m+m)%m,stage=new THREE.Scene,ring=new THREE.Group;stage.add(ring);const camera=new THREE.PerspectiveCamera(cfg.fov,1,1,2e4),position=new THREE.Vector3;let focal=1,selected=-1,navTween=null,driver=null,motion=null;const style=document.createElement("style");style.id="doomsday-orbit-style",style.textContent=`

.roster-section.roster-orbit {

    --orbit-accent: #a9c49a;
    --orbit-perspective: 900px;

    background:
        radial-gradient(
            ellipse at 50% 53%,
            #16211a,
            #080b09 68%,
            #050705
        );

}

.roster-section.roster-orbit #rosterViewport {

    position: relative !important;
    overflow: hidden !important;

    isolation: isolate;

    scrollbar-width: none;

    background: radial-gradient(
        ellipse at 50% 55%,
        color-mix(
            in srgb,
            var(--orbit-accent) 14%,
            transparent
        ),
        transparent 65%
    );

}


/* THREE-DIMENSIONAL FLOOR */

.roster-section.roster-orbit #rosterViewport::before {

    content: "";

    position: absolute;

    left: 50%;
    bottom: -27%;

    width: 88%;
    height: 55%;

    transform:
        translateX(-50%)
        rotateX(59deg);

    border: 1px solid #b8c8b133;

    border-radius: 50%;

    background:
        repeating-radial-gradient(
            ellipse,
            transparent 0 38px,
            #a6bdab14 39px 40px
        );

    pointer-events: none;

    z-index: -1;

}


/* CINEMATIC EDGE FADE */

.roster-section.roster-orbit #rosterViewport::after {

    content: "";

    position: absolute;

    inset: 0;

    pointer-events: none;

    z-index: 5;

    background:
        linear-gradient(
            90deg,
            #080b09 0%,
            transparent 8%,
            transparent 92%,
            #080b09 100%
        );

}


/* 3D TRACK */

.roster-section.roster-orbit #rosterTrack {

    position: absolute !important;

    inset: 0 !important;

    width: 100% !important;
    height: 100% !important;

    padding: 0 !important;

    display: block !important;

    overflow: visible !important;

    perspective:
        var(--orbit-perspective) !important;

    perspective-origin:
        50% 50% !important;

    transform-style:
        preserve-3d !important;

    transform: none !important;

}


/* CHARACTER PANEL */

.roster-section.roster-orbit .roster-card {

    position: absolute !important;

    top: 50% !important;
    left: 50% !important;

    width: 320px !important;
    min-width: 320px !important;
    max-width: 320px !important;

    height: 540px !important;
    min-height: 540px !important;
    max-height: 540px !important;

    flex: none !important;

    margin: 0 !important;
    padding: 0 !important;

    transform-origin:
        center center !important;

    backface-visibility: hidden;

    overflow: hidden;

    border: 1px solid #b5c7bd30;

    border-radius: 1px;

    background: #121914;

    transition: none !important;

    box-shadow:
        0 30px 80px #0008;

}

.roster-section.roster-orbit .roster-card.active {

    border-color: var(--character-color);

    box-shadow:

        0 0 45px
        color-mix(
            in srgb,
            var(--character-color) 14%,
            transparent
        ),

        0 35px 75px #000b;

}


/* CHARACTER LIGHTING */

.roster-section.roster-orbit .rg-environment {

    background:

        radial-gradient(
            ellipse at 50% 24%,

            color-mix(
                in srgb,
                var(--character-color) 38%,
                #121914
            ),

            #080a09 83%

        ) !important;

}


.roster-section.roster-orbit .roster-card-image {

    position: absolute !important;

    inset: 4% 0 0 !important;

    width: 100% !important;
    height: 96% !important;

    transform: none !important;

    overflow: hidden;

}

.roster-section.roster-orbit .roster-card-image img {

    width: 100% !important;
    height: 100% !important;

    object-fit: contain !important;

    object-position:
        center bottom !important;

    transform: none !important;

    filter:
        brightness(.75)
        saturate(.72);

    transition:
        filter .35s;

}

.roster-section.roster-orbit .roster-card.active img {

    filter:
        brightness(1)
        saturate(1);

}


/* CARD TYPOGRAPHY */

.roster-section.roster-orbit .roster-card-vertical {

    display: none !important;

}

.roster-section.roster-orbit .roster-card-copy {

    position: absolute !important;

    inset: auto 0 0 !important;

    width: 100% !important;

    padding: 64px 20px 25px !important;

    display: flex !important;

    flex-direction: column;

    gap: 8px;

    text-align: left;

    opacity: 1 !important;

    visibility: visible !important;

    transform: none !important;

    background:

        linear-gradient(
            transparent,
            #050705ee 68%,
            #050705
        );

}

.roster-section.roster-orbit .roster-card-copy > * {

    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;

}

.roster-section.roster-orbit .roster-card-copy h3 {

    font-family:
        Anton,
        Impact,
        sans-serif !important;

    font-size: 34px !important;

    line-height: 1.02;

    font-weight: 400;

    text-transform: uppercase;

    color: #f3f5f0;

    letter-spacing: -.015em;

}

.roster-section.roster-orbit .roster-card-copy small {

    font-family:
        "IBM Plex Mono",
        monospace;

    font-size: 10px;

    letter-spacing: .13em;

    color: var(--character-color);

}

.roster-section.roster-orbit .roster-card-copy > span {

    font-size: 9px;

    letter-spacing: .12em;

}


/* NAVIGATION */

.roster-section.roster-orbit #rosterProgress {

    background: var(--orbit-accent);

    transition: none !important;

}

.roster-section.roster-orbit .roster-card:focus-visible {

    outline: 2px solid #ecf7e8;

    outline-offset: -5px;

}

.roster-section.roster-orbit #rosterPrev:hover,

.roster-section.roster-orbit #rosterNext:hover {

    color: #080b09;

    background: var(--orbit-accent);

    border-color: var(--orbit-accent);

}

        `,document.head.append(style),root.classList.add("roster-orbit");const scroller=document.createElement("div");scroller.setAttribute("aria-hidden","true"),scroller.tabIndex=-1,Object.assign(scroller.style,{position:"fixed",left:"-12px",top:"0",width:"4px",height:"4px",overflowY:"scroll",overflowX:"hidden",scrollbarWidth:"none",pointerEvents:"none",opacity:"0",scrollBehavior:"auto"});const travel=document.createElement("div");travel.style.height=span+4+"px",travel.style.width="1px",scroller.append(travel),document.body.append(scroller);const objects=cards.map((card,index)=>{const angle=index*step,object=new THREE.Object3D;return object.position.set(Math.sin(angle)*radius,0,Math.cos(angle)*radius),object.rotation.y=angle,ring.add(object),gsap.killTweensOf(card),gsap.set(card,{clearProps:"all"}),gsap.set(card.querySelectorAll(".roster-card-image, .roster-card-copy > *, .rg-word"),{clearProps:"transform,opacity,clipPath,visibility"}),card.style.setProperty("--character-color",characters[index].color),object});function select(index){selected!==index&&(selected=index,active=index,updateLabels(index),viewport.querySelector(".orbit-explore")?.setAttribute("aria-label","Explore "+characters[index].name),root.style.setProperty("--orbit-accent",characters[index].color||"#a9c49a"),cards.forEach((card,i)=>{const on=i===index;card.classList.toggle("active",on),card.setAttribute("aria-current",String(on));const layers={".rg-environment":on?".95":".65",".rg-word":on?".18":".045",".rg-grid":on?".22":"0",".rg-stripe":on?".08":"0",".rg-outline":on?"1":"0"};for(const[selector,alpha]of Object.entries(layers)){const node=card.querySelector(selector);node&&(node.style.opacity=alpha)}}));const progress=q("#rosterProgress");progress&&(progress.style.width=100*state.rotation/TAU+"%")}function render(){const turn=state.rotation+(1-state.reveal)*.82;ring.rotation.y=-turn;const bank=clamp(-.045,.045,(motion?.velocity||0)*.002);ring.rotation.x=bank,ring.rotation.z=-bank*.3,stage.updateMatrixWorld(!0),select(mod(Math.round(state.rotation/step),n)),objects.forEach((object,index)=>{const card=cards[index];object.getWorldPosition(position);const angle=Math.atan2(Math.sin(index*step-turn),Math.cos(index*step-turn)),front=Math.cos(angle),depth=position.z-camera.position.z+focal,focus=THREE.MathUtils.clamp(front,0,1),fade=THREE.MathUtils.smoothstep(focus,.1,.96),visible=front>.1,scale=.92+.08*focus,lower=(1-focus)*28-position.y*.65;card.style.transform=`translate3d(
                        ${position.x.toFixed(3)}px,
                        ${lower.toFixed(3)}px,
                        ${depth.toFixed(3)}px
                    )
                    translate(-50%,-50%)
                    rotateY(${angle}rad) rotateZ(${-bank*Math.sin(angle)}rad) scale(${scale})`,card.style.opacity=visible?String(.14+.86*fade):"0",card.style.visibility=visible?"visible":"hidden",card.style.pointerEvents=visible&&fade>.12?"auto":"none",card.tabIndex=index===selected?0:-1,card.setAttribute("aria-hidden",String(!visible))})}function resize(){const w=viewport.clientWidth,h=viewport.clientHeight;if(!w||!h)return;camera.aspect=w/h,focal=h/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2)));const mobile=w<=768,frontScale=Math.min(h*(mobile?.66:.79)/cfg.cardHeight,w*(mobile?.72:.34)/cfg.cardWidth),cameraDistance=focal/Math.max(.1,frontScale);camera.position.set(0,0,radius+cameraDistance),camera.lookAt(0,0,radius),camera.updateProjectionMatrix(),root.style.setProperty("--orbit-perspective",focal+"px"),viewport.scrollLeft=0,render()}gsap.registerPlugin(ScrollTrigger),driver=gsap.to(state,{rotation:TAU,ease:"none",onUpdate:render,scrollTrigger:{id:"doomsday-roster-orbit",scroller,trigger:travel,start:0,end:span,scrub:!0}});function installMotion(){const C={lerp:.085,drag:1.85,inertia:210,maxInertia:550},style2=document.createElement("style");style2.textContent=`

.roster-orbit #rosterViewport {

    touch-action: none;

    cursor: grab;

    user-select: none;

    -webkit-user-select: none;

    overscroll-behavior: contain;

}

.roster-orbit #rosterViewport.is-orbit-dragging,

.roster-orbit #rosterViewport.is-orbit-dragging * {

    cursor: grabbing !important;

}

.roster-orbit .roster-card img {

    -webkit-user-drag: none;

    pointer-events: none;

}


/* LIVE ATMOSPHERE */

.roster-section.roster-orbit {

    background:

        radial-gradient(

            ellipse at
            var(--light-x, 50%)
            var(--light-y, 45%),

            color-mix(
                in srgb,
                var(--orbit-accent) 20%,
                #101710
            ),

            transparent 65%

        ),

        #080b09 !important;

}


/* SELECTED CHARACTER LIGHTING */

.roster-orbit .roster-card.active {

    box-shadow:

        0 0 2px
        var(--character-color),

        0 0 45px

        color-mix(
            in srgb,
            var(--character-color) 15%,
            transparent
        ),

        0 30px 75px #000b !important;

}

    `,document.head.append(style2),(function(){const navStyle=document.createElement("style");navStyle.textContent=`

/* CHARACTER IMAGE POSITION FIX */

.roster-section.roster-orbit
.roster-card-image img {

    position: absolute !important;

    inset: 0 !important;

    margin: 0 !important;

    width: 100% !important;

    height: 100% !important;

    max-width: none !important;

    max-height: none !important;

    object-fit: contain !important;

    object-position:
        center bottom !important;

    transform: none !important;

    translate: none !important;

}

.roster-section.roster-orbit
.roster-card-image {

    position: absolute !important;

    inset: 4% 0 0 !important;

    width: 100% !important;

    height: 96% !important;

}

/* REMOVE DUPLICATE EXPLORE LABEL */

.roster-orbit .roster-card-copy > span {

    display: none !important;

}

/* NAVIGATION OVERLAY */

.roster-orbit .orbit-actions {

    position: absolute;

    inset: 0;

    z-index: 35;

    pointer-events: none;

    transition: opacity .35s ease;

}

.roster-orbit[inert] .orbit-actions {

    opacity: 0;

    visibility: hidden;

}

.roster-orbit .orbit-actions button {

    pointer-events: auto;

    font: inherit;

    cursor: pointer;

    border-radius: 0;

}

/* EXPLORE CHARACTER BUTTON */

.roster-orbit .orbit-explore {

    position: absolute;

    left: 50%;

    bottom: 10px;

    transform: translateX(-50%);

    display: flex;

    align-items: center;

    justify-content: space-between;

    gap: 36px;

    min-width: 215px;

    padding: 14px 20px;

    background: var(
        --orbit-accent,
        #afc5a8
    );

    color: #080d09;

    border: 1px solid var(
        --orbit-accent,
        #afc5a8
    );

    font-family:
        "IBM Plex Mono",
        monospace !important;

    font-size: 11px !important;

    letter-spacing: .1em;

    transition:
        background .2s,
        color .2s;

}

.roster-orbit .orbit-explore:hover {

    background: #e4ebe0;

    color: #111;

}

/* SIDE CHAPTER BUTTONS */

.roster-orbit .orbit-chapter {

    position: absolute;

    top: 50%;

    transform: translateY(-50%);

    display: flex;

    align-items: center;

    gap: 10px;

    text-align: left;

    padding: 12px;

    border: 1px solid #a7b5a344;

    background: #080b09df;

    color: #e1e8dc;

    transition:
        border-color .2s,
        background .2s;

}

.roster-orbit .orbit-chapter:hover {

    border-color: var(
        --orbit-accent,
        #afc5a8
    );

    background: #1c251e;

}

.roster-orbit .orbit-chapter[hidden] {

    display: none !important;

}

.roster-orbit .orbit-back {

    left: 12px;

}

.roster-orbit .orbit-next {

    right: 12px;

}

.roster-orbit .orbit-chapter small {

    display: block;

    color: #9da89b;

    font: 9px
        "IBM Plex Mono",
        monospace;

    letter-spacing: .1em;

    margin-bottom: 4px;

}

.roster-orbit .orbit-chapter strong {

    font: 16px
        "Anton",
        sans-serif;

    font-weight: 400;

    letter-spacing: .025em;

}

.roster-orbit .orbit-chapter-icon {

    font-size: 23px;

}

.roster-orbit .orbit-actions button:focus-visible {

    outline: 2px solid #fff;

    outline-offset: 3px;

}

/* MOBILE RESPONSIVENESS */

@media (max-width: 768px) {

    .roster-orbit .orbit-chapter {

        padding: 9px;

        min-width: 40px;

        min-height: 44px;

        justify-content: center;

    }

    .roster-orbit .orbit-chapter-label {

        display: none;

    }

    .roster-orbit .orbit-chapter-icon {

        font-size: 18px;

    }

    .roster-orbit .orbit-back {

        left: 4px;

    }

    .roster-orbit .orbit-next {

        right: 4px;

    }

    .roster-orbit .orbit-explore {

        bottom: 5px;

        min-width: 180px;

        padding: 11px 14px;

        gap: 15px;

    }

}

    `,document.head.append(navStyle);const actions=document.createElement("div");actions.className="orbit-actions",actions.innerHTML=`

        <button
            class="orbit-chapter orbit-back"
            type="button"
            aria-label="Back to Doomsday"
        >

            <span
                class="orbit-chapter-icon"
                aria-hidden="true"
            >←</span>

            <span class="orbit-chapter-label">

                <small>00 / BACK</small>

                <strong>DOOMSDAY</strong>

            </span>

        </button>

        <button
            class="orbit-explore"
            type="button"
            aria-label="Explore character"
        >

            <span>EXPLORE CHARACTER</span>

            <span aria-hidden="true">↗</span>

        </button>

        <button
            class="orbit-chapter orbit-next"
            type="button"
            aria-label="Next chapter: Multiverse Nexus"
        >

            <span class="orbit-chapter-label">

                <small>03 / NEXT CHAPTER</small>

                <strong>MULTIVERSE NEXUS</strong>

            </span>

            <span
                class="orbit-chapter-icon"
                aria-hidden="true"
            >→</span>

        </button>

    `,viewport.append(actions);const explore=actions.querySelector(".orbit-explore"),back=actions.querySelector(".orbit-back"),next=actions.querySelector(".orbit-next");explore.setAttribute("aria-label","Explore "+characters[active].name),gateway||(next.hidden=!0),actions.addEventListener("pointerdown",e=>e.stopPropagation());const available=()=>scene==="archive"&&!takeoverActive&&!busy&&!detail.open;explore.addEventListener("click",()=>{if(!available())return;const index=active;orbit?.go(index,!1),openDetail(index)}),back.addEventListener("click",()=>{available()&&playArchiveExit()}),next.addEventListener("click",()=>{available()&&changeGateway(!0)})})();let loco=null,tween=null,goal=scroller.scrollTop,velocity=0,suppressClick=0,drag=null,snapTimer=null;function queueSnap(delay=230){clearTimeout(snapTimer),snapTimer=setTimeout(()=>{if(!allowed()||drag?.active)return;const slot=Math.round(goal/cfg.scrollPerCharacter);to(clamp(0,span,slot*cfg.scrollPerCharacter))},delay)}const allowed=()=>scene==="archive"&&!takeoverActive&&!busy&&!detail.open;function update(){driver.scrollTrigger.update(),render()}function to(y,immediate=!1){if(goal=clamp(0,span,y),tween?.kill(),loco){loco.scrollTo(goal,{lerp:C.lerp,immediate,force:!0,onComplete(){velocity=0,update()}}),immediate&&(velocity=0,update());return}if(immediate){scroller.scrollTop=goal,velocity=0,update();return}const cursor={y:scroller.scrollTop};let last=cursor.y;tween=gsap.to(cursor,{y:goal,duration:.46,ease:"power3.out",onUpdate(){velocity=cursor.y-last,last=cursor.y,scroller.scrollTop=cursor.y,update()},onComplete(){velocity=0,update()}})}function stop(){clearTimeout(snapTimer),to(scroller.scrollTop,!0)}function add(delta){const actual=scroller.scrollTop;return delta<0&&actual<=2&&goal<=2||delta>0&&actual>=span-2&&goal>=span-2?!1:(to(goal+delta),drag?.active||queueSnap(),!0)}import("https://esm.sh/locomotive-scroll@5.1.2").then(({default:LocomotiveScroll})=>{const savedGoal=goal;tween?.kill(),loco=new LocomotiveScroll({lenisOptions:{wrapper:scroller,content:travel,eventsTarget:scroller,smoothWheel:!1,syncTouch:!1,lerp:C.lerp,infinite:!1},scrollCallback({velocity:v}){velocity=v||0,update()}}),to(savedGoal),console.log("ROSTER — Locomotive / Lenis online")}).catch(error=>console.warn("Locomotive unavailable; GSAP inertia active.",error)),viewport.addEventListener("pointerdown",e=>{!allowed()||!e.isPrimary||e.pointerType==="mouse"&&e.button!==0||(navTween?.kill(),stop(),drag={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,time:performance.now(),speed:0,axis:null,active:!1,edge:scroller.scrollTop<=2?-1:scroller.scrollTop>=span-2?1:0})}),window.addEventListener("pointermove",e=>{if(!drag||drag.id!==e.pointerId||!allowed())return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y,totalX=e.clientX-drag.sx,totalY=e.clientY-drag.sy;if(!drag.active){if(Math.hypot(totalX,totalY)<6)return;drag.active=!0,drag.axis=Math.abs(totalX)>=Math.abs(totalY)?"x":"y",viewport.classList.add("is-orbit-dragging"),viewport.setPointerCapture(e.pointerId)}const main=drag.axis==="x"?dx:dy,other=drag.axis==="x"?dy:dx,delta=-(main+other*.35)*C.drag,now=performance.now(),dt=Math.max(8,now-drag.time);drag.speed=drag.speed*.55+delta/dt*.45,add(delta),drag.x=e.clientX,drag.y=e.clientY,drag.time=now,e.cancelable&&e.preventDefault()},{passive:!1});function end(e,cancelled=!1){if(!drag||drag.id!==e.pointerId)return;const d=drag;if(drag=null,viewport.classList.remove("is-orbit-dragging"),d.active&&(suppressClick=performance.now()+320,viewport.hasPointerCapture(e.pointerId)&&viewport.releasePointerCapture(e.pointerId),!cancelled&&allowed())){const total=d.axis==="x"?d.sx-e.clientX:d.sy-e.clientY;if(e.pointerType==="touch"&&Math.abs(total)>70&&Math.sign(total)===d.edge){if(d.edge===1&&gateway){changeGateway(!0);return}if(d.edge===-1){playArchiveExit();return}}performance.now()-d.time<100&&add(clamp(-C.maxInertia,C.maxInertia,d.speed*C.inertia))}}return window.addEventListener("pointerup",e=>{const wasDrag=drag?.id===e.pointerId&&drag.active;end(e),wasDrag&&allowed()&&queueSnap(200)}),window.addEventListener("pointercancel",e=>{const wasDrag=drag?.id===e.pointerId&&drag.active;end(e,!0),wasDrag&&allowed()&&queueSnap(0)}),viewport.addEventListener("click",e=>{e.detail&&performance.now()<suppressClick&&(e.preventDefault(),e.stopImmediatePropagation())},!0),viewport.addEventListener("dragstart",e=>e.preventDefault()),viewport.addEventListener("pointermove",e=>{if(!allowed()||e.pointerType==="touch")return;const rect=viewport.getBoundingClientRect();root.style.setProperty("--light-x",clamp(0,100,100*(e.clientX-rect.left)/rect.width)+"%"),root.style.setProperty("--light-y",clamp(0,100,100*(e.clientY-rect.top)/rect.height)+"%")}),viewport.addEventListener("pointerleave",()=>{root.style.setProperty("--light-x","50%"),root.style.setProperty("--light-y","45%")}),{to,stop,add,get velocity(){return velocity}}}motion=installMotion();function write(value){const y=clamp(0,span,value);motion?motion.to(y,!0):(scroller.scrollTop=y,driver.scrollTrigger.update())}function cancel(){navTween?.kill(),navTween=null,motion?.stop()}function go(index,animate=!0){cancel();const current=scroller.scrollTop,raw=index;index=mod(index,n);let target=index*cfg.scrollPerCharacter;if(index===0&&current>span/2&&(target=span),raw<0&&current<cfg.scrollPerCharacter/2?(write(span),target=(n-1)*cfg.scrollPerCharacter):raw>=n&&current>span-cfg.scrollPerCharacter*1.5?target=span:raw===1&&current>=span-cfg.scrollPerCharacter*.5&&(write(0),target=cfg.scrollPerCharacter),!animate){write(target),render();return}if(motion){motion.to(target);return}const cursor={y:scroller.scrollTop};navTween=gsap.to(cursor,{y:target,duration:cfg.buttonDuration,ease:"power3.inOut",onUpdate(){write(cursor.y)},onComplete(){navTween=null}})}function consume(delta){if(navTween?.kill(),navTween=null,motion)return motion.add(delta*1.15);const y=scroller.scrollTop;return delta<0&&y<=1||delta>0&&y>=span-1?!1:(write(y+delta),!0)}return track.addEventListener("keydown",event=>{if(detail.open||busy||takeoverActive||!["ArrowLeft","ArrowRight"].includes(event.key))return;event.preventDefault();const next=active+(event.key==="ArrowRight"?1:-1);go(next);const target=cards[mod(next,n)];target?.style.visibility==="visible"&&target.focus({preventScroll:!0})}),new ResizeObserver(resize).observe(viewport),write(active*cfg.scrollPerCharacter),resize(),driver.scrollTrigger.refresh(),{go,render,resize,consume,cancel,reveal(value){state.reveal=value,render()},reset(){cancel(),write(0),render()},get dragEnabled(){return!!motion},get active(){return selected}}}canAnimate&&window.ScrollTrigger&&import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js").then(module=>{orbitThree=module,tryOrbitInit()}).catch(error=>{console.warn("Three.js failed. Original roster retained.",error)}),setStaticLayout(0),canAnimate&&document.body.classList.contains("incursion-scroll-ready")&&pin()&&(mountArchive(),ScrollTrigger.refresh(),ready=!0,pin()?.progress>=.975&&playArchiveEntrance()),console.log("DOOMSDAY — Single Screen Archive Ready")})();
