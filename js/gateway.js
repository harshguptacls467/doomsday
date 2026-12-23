"use strict";(()=>{const cinema=document.querySelector(".cinema"),roster=document.querySelector(".roster-section");if(!cinema||!roster)return;const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches,canAnimate=!!(window.gsap&&!reducedMotion),PATH="assets/images/nexus/",CHAR_PATH="assets/images/roster/",worlds=[{code:"EARTH — 616",name:"The Avengers",title:["THE","AVENGERS"],tagline:"Earth's mightiest heroes.",chapter:"01",image:"avengers-perf.webp",fragment:"fragment-avengers-perf.webp",color:"#9abbd2",rgb:"100, 160, 210",description:"A world defined by extraordinary heroes, impossible choices and the courage to stand together.",connection:"The Avengers' history connects the Infinity Saga with the emerging multiverse.",films:["The Avengers","Avengers: Endgame","Loki"],characters:[{name:"Loki",image:"loki.png",x:15,size:76,depth:2},{name:"Thor",image:"thor-optimized.webp",x:32,size:91,depth:4},{name:"Captain America",image:"captain-perf.webp",x:50,size:108,depth:7},{name:"Shang-Chi",image:"shangchi-perf.webp",x:69,size:91,depth:5},{name:"Steve Rogers",image:"steve-perf.webp",x:85,size:79,depth:3}]},{code:"EARTH — 828",name:"Fantastic Four",title:["Fantastic","Four."],tagline:"Tomorrow begins here.",chapter:"02",image:"fantastic-four-perf.webp",fragment:"fragment-fantastic-four-perf.webp",color:"#dfba87",rgb:"213, 157, 90",description:"An extraordinary family in a retro-futuristic world of scientific discovery and cosmic exploration.",connection:"The Fantastic Four share a longstanding comic-book history with Victor von Doom.",films:["The Fantastic Four: First Steps"],characters:[{name:"Human Torch",image:"torch-optimized.webp",x:13,size:82,depth:2},{name:"Mister Fantastic",image:"reed-optimized.webp",x:36,size:100,depth:6},{name:"Invisible Woman",image:"sue-perf.webp",x:60,size:96,depth:5},{name:"The Thing",image:"thing-perf.webp",x:83,size:108,depth:4}]},{code:"MUTANT REALITIES",name:"The X-Men",title:["THE","X-MEN"],tagline:"Born different.",chapter:"03",image:"xmen-perf.webp",fragment:"fragment-xmen-perf.webp",color:"#c3addc",rgb:"150, 114, 190",description:"Different histories. Different generations. A world shaped by the emergence of mutantkind.",connection:"The X-Men represent multiple cinematic continuities within the wider multiverse.",films:["X-Men","X-Men: Days of Future Past","Deadpool & Wolverine"],characters:[{name:"Gambit",image:"gambit-perf.webp",x:16,size:83,depth:3},{name:"Magneto",image:"magneto-optimized.webp",x:37,size:100,depth:5},{name:"Professor X",image:"professorx-optimized.webp",x:59,size:80,depth:7},{name:"Wolverine",image:"wolverine-perf.webp",x:82,size:91,depth:4}]},{code:"UNCLASSIFIED REALITY",name:"The Unknown",title:["The","Unknown."],tagline:"Beyond the known.",chapter:"04",image:"unknown-perf.webp",fragment:"fragment-latveria-perf.webp",color:"#b1ca91",rgb:"110, 165, 90",description:"Uncharted worlds, mysterious connections and possibilities beyond the known timelines.",connection:"This fan-curated reality explores speculative connections involving Doctor Doom and other powerful characters.",films:["Doctor Strange in the Multiverse of Madness","Loki"],characters:[{name:"Doctor Strange",image:"strange.png",x:13,size:85,depth:3},{name:"Scarlet Witch",image:"wanda-perf.webp",x:34,size:93,depth:4},{name:"Doctor Doom",image:"doom.webp",x:59,size:115,depth:7},{name:"Sentry",image:"sentry-perf.webp",x:84,size:88,depth:3}]}],root=document.querySelector("#multiverse-gateway")||document.createElement("section");root.id="multiverse-gateway",root.className="nx-scene",root.setAttribute("aria-labelledby","nx-title"),root.innerHTML=`

        <div class="nx-cosmos" aria-hidden="true"></div>

        <div class="nx-horizon" aria-hidden="true"></div>

        <div class="nx-nebula" aria-hidden="true"></div>

        <canvas
            class="nx-particles"
            aria-hidden="true">
        </canvas>

        <div class="nx-debris" aria-hidden="true">

            ${[1,2,3].map(n=>`
                <img
                    src="${PATH}nexus-debris-0${n}-perf.webp"
                    class="nx-rock nx-rock-${n}"
                    alt=""
                    draggable="false">
            `).join("")}

        </div>

        <div class="nx-shell">

            <header class="nx-header">

                <div class="nx-brand">

                    <strong>D/HQ.</strong>

                    <span>
                        03 / THE REALITY ENGINE
                    </span>

                </div>

                <button
                    class="nx-back"
                    type="button">

                    ← Return to archive

                </button>

            </header>

            <div class="nx-core">

                <div
                    class="nx-orbit nx-orbit-one"
                    aria-hidden="true">
                </div>

                <div
                    class="nx-orbit nx-orbit-two"
                    aria-hidden="true">
                </div>

                <p class="nx-eyebrow">
                    FOUR WORLDS. ONE CONVERGENCE.
                </p>

                <h2 id="nx-title">

                    <span>Reality</span>

                    <em>Fractured.</em>

                </h2>

                <span class="nx-core-caption">
                    SELECT A REALITY TO ENTER
                </span>

            </div>

            <nav
                class="nx-worlds"
                aria-label="Select a reality">

                ${worlds.map((world,i)=>`

                    <button
                        class="nx-world-card nx-world-${i}"
                        data-world="${i}"
                        type="button"
                        aria-haspopup="dialog"
                        aria-label="Explore ${world.name}">

                        <span class="nx-fragment">

                            <span
                                class="nx-fragment-fallback"
                                style="background-image:
                                url('${PATH}${world.image}')">
                            </span>

                            <img
                                src="${PATH}${world.fragment}"
                                alt=""
                                draggable="false">

                        </span>

                        <span class="nx-world-label">

                            <small>
                                ${world.chapter} /
                                ${world.code}
                            </small>

                            <strong>
                                ${world.name}
                            </strong>

                        </span>

                        <span
                            class="nx-world-arrow"
                            aria-hidden="true">

                            ↗

                        </span>

                    </button>

                `).join("")}

            </nav>

            <div class="nx-selected-info">

                <span class="nx-selected-number"></span>

                <p class="nx-selected-tagline"></p>

            </div>

            <footer class="nx-footer">

                <span>
                    UNOFFICIAL FAN EXPERIENCE
                </span>

                <span>
                    EXPLORE THE MULTIVERSE
                </span>

            </footer>

        </div>

        <!-- REALITY DETAIL -->

        <section
            class="nx-dossier"
            role="dialog"
            aria-modal="true"
            aria-labelledby="nx-reality-title"
            hidden>

            <div class="nx-reality-camera">

                <div
                    class="nx-reality-bg"
                    aria-hidden="true">
                </div>

                <div
                    class="nx-reality-light"
                    aria-hidden="true">
                </div>

                <div
                    class="nx-reality-fog-back"
                    aria-hidden="true">
                </div>

                <div
                    class="nx-watermark"
                    aria-hidden="true">
                </div>

                <div class="nx-ensemble"></div>

                <div
                    class="nx-reality-fog-front"
                    aria-hidden="true">
                </div>

                <div
                    class="nx-reality-vignette"
                    aria-hidden="true">
                </div>

                <div
                    class="nx-foreground-rocks"
                    aria-hidden="true">

                    <img
                        src="${PATH}nexus-debris-01-perf.webp"
                        alt="">

                    <img
                        src="${PATH}nexus-debris-02-perf.webp"
                        alt="">

                </div>

            </div>

            <div class="nx-reality-ui">

                <header class="nx-reality-header">

                    <div class="nx-brand">

                        <strong>D/HQ.</strong>

                        <span>
                            REALITY ARCHIVE
                        </span>

                    </div>

                    <button
                        class="nx-close"
                        type="button">

                        ← Back to worlds

                    </button>

                </header>

                <div class="nx-reality-content">

                    <p class="nx-reality-code"></p>

                    <h2
                        class="nx-reality-title"
                        id="nx-reality-title">
                    </h2>

                    <p class="nx-reality-tagline"></p>

                </div>

                <div class="nx-reality-bottom">

                    <div class="nx-reality-chapter">

                        <span>REALITY</span>

                        <strong
                            class="nx-chapter-number">
                        </strong>

                    </div>

                    <button
                        class="nx-story-toggle"
                        aria-expanded="false"
                        type="button">

                        <small>01 / DISCOVER</small>

                        <strong>
                            The story behind.
                        </strong>

                        <span>↗</span>

                    </button>

                    <button
                        class="nx-team-count"
                        type="button"
                        aria-expanded="false">

                        <strong></strong>

                        <span>CHARACTERS</span>

                    </button>

                </div>

                <p class="nx-reality-disclaimer">

                    FAN-CURATED EXPERIENCE /
                    NOT A CONFIRMED FILM LINEUP

                </p>

            </div>

            <div
                class="nx-story-panel"
                hidden>

                <button
                    class="nx-story-close"
                    type="button"
                    aria-label="Close information">

                    ×

                </button>

                <p class="nx-eyebrow">
                    THE REALITY ARCHIVE
                </p>

                <h3 class="nx-story-title"></h3>

                <p class="nx-story-description"></p>

                <p class="nx-story-connection"></p>

                <div class="nx-story-films"></div>

                <div class="nx-story-characters"></div>

            </div>

            <button
                class="nx-quick-close"
                type="button"
                aria-label="Close reality">

                ×

            </button>

        </section>
    `,root.parentNode||roster.after(root);const anchor=document.createComment("Nexus original location");root.before(anchor);const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)],dossier=$(".nx-dossier"),shell=$(".nx-shell"),ensemble=$(".nx-ensemble"),storyPanel=$(".nx-story-panel");let selected=0,mounted=!1,opened=!1,closing=!1,realityTimeline=null,returnFocus=null,panelTrigger=null;$$("img").forEach(img=>{const fallback=()=>{img.hidden=!0,img.closest(".nx-fragment")&&img.closest(".nx-fragment").classList.add("is-missing")};img.addEventListener("error",fallback),img.complete&&!img.naturalWidth&&fallback()});function selectWorld(index){selected=index;const world=worlds[index];root.style.setProperty("--accent",world.color),root.style.setProperty("--accent-rgb",world.rgb),root.dataset.reality=index,$$(".nx-world-card").forEach((card,i)=>{card.classList.toggle("is-active",i===index)}),$(".nx-selected-number").textContent=world.code,$(".nx-selected-tagline").textContent=world.tagline}$$(".nx-world-card").forEach(card=>{const index=Number(card.dataset.world);card.addEventListener("pointerenter",e=>{e.pointerType!=="mouse"||opened||root.inert||selectWorld(index)}),card.addEventListener("focus",()=>{!opened&&!root.inert&&selectWorld(index)}),card.addEventListener("click",()=>{opened||root.inert||(selectWorld(index),openReality(card))})});function renderCharacters(world){ensemble.replaceChildren(),world.characters.forEach((character,index)=>{const member=document.createElement("div");member.className="nx-member",member.dataset.name=character.name,member.dataset.number=String(index+1).padStart(2,"0"),member.style.setProperty("--member-x",`${character.x}%`),member.style.setProperty("--member-height",`${character.size}%`),member.style.setProperty("--member-depth",character.depth),member.style.zIndex=character.depth;const image=new Image;image.alt=character.name,image.draggable=!1,image.addEventListener("error",()=>{member.hidden=!0}),image.src=CHAR_PATH+character.image,member.append(image),ensemble.append(member)})}function renderReality(index){const world=worlds[index];dossier.dataset.reality=index,$(".nx-reality-bg").style.backgroundImage=`url("${PATH}${world.image}")`,$(".nx-watermark").textContent=index===1?"4":index===2?"X":index===3?"D":"A",$(".nx-reality-code").textContent=world.code,$(".nx-reality-title").innerHTML=world.title.map((word,i)=>`

                <span class="nx-word-mask">

                    <span
                        class="nx-title-word nx-word-${i}">

                        ${word}

                    </span>

                </span>

            `).join(""),$(".nx-reality-title").setAttribute("aria-label",world.name),$(".nx-reality-tagline").textContent=world.tagline,$(".nx-chapter-number").textContent=world.chapter,$(".nx-team-count strong").textContent=String(world.characters.length).padStart(2,"0"),$(".nx-story-title").textContent=world.name,$(".nx-story-description").textContent=world.description,$(".nx-story-connection").textContent=world.connection,$(".nx-story-films").innerHTML=`

            <h4>ESSENTIAL VIEWING</h4>

            ${world.films.map((film,i)=>`

                <div class="nx-film-row">

                    <span>0${i+1}</span>

                    <p>${film}</p>

                </div>

            `).join("")}
        `,$(".nx-story-characters").innerHTML=`

            <h4>CHARACTERS IN THIS REALITY</h4>

            ${world.characters.map(character=>`

                <p>${character.name}</p>

            `).join("")}
        `,renderCharacters(world)}function openReality(trigger){if(opened||closing||root.inert)return;if(hideCharacterTooltip(),returnFocus=trigger,opened=!0,renderReality(selected),dossier.hidden=!1,shell.inert=!0,!canAnimate){$(".nx-close").focus({preventScroll:!0});return}realityTimeline?.kill();const fragment=trigger.querySelector(".nx-fragment"),otherWorlds=$$(".nx-world-card").filter(card=>card!==trigger),members=$$(".nx-member"),bg=$(".nx-reality-bg"),camera=$(".nx-reality-camera"),metadata=[$(".nx-reality-code"),$(".nx-reality-tagline"),$(".nx-reality-header"),$(".nx-reality-bottom"),$(".nx-reality-disclaimer"),$(".nx-quick-close")],bounds=fragment.getBoundingClientRect(),stage=root.getBoundingClientRect(),moveX=stage.left+stage.width/2-(bounds.left+bounds.width/2),moveY=stage.top+stage.height/2-(bounds.top+bounds.height/2);realityTimeline=gsap.timeline({paused:!0,defaults:{ease:"power3.out"}}),realityTimeline.set(dossier,{autoAlpha:0,clipPath:"none"},0).set(camera,{scale:1.22,transformOrigin:"center center"},0).set(members,{opacity:0,y:65,scale:1.06},0).set($$(".nx-title-word"),{yPercent:120},0).set(metadata,{opacity:0,y:20},0).set($(".nx-watermark"),{opacity:0},0),realityTimeline.to(otherWorlds,{opacity:0,scale:.72,filter:"blur(10px)",duration:.65,stagger:.04,ease:"power3.inOut"},0).to([$(".nx-core"),$(".nx-selected-info"),$(".nx-header"),$(".nx-footer")],{opacity:0,y:-15,duration:.55},0),realityTimeline.to(trigger,{x:moveX,y:moveY,scale:1.7,duration:1.05,ease:"power3.inOut"},0).to($(".nx-cosmos"),{scale:1.25,duration:1.4,ease:"power2.inOut"},0).to($(".nx-horizon"),{x:-moveX*.15,y:-moveY*.15,scale:1.12,duration:1.4},0).to(trigger.querySelector(".nx-world-label"),{opacity:0,duration:.35},.35).to(trigger.querySelector(".nx-world-arrow"),{opacity:0,duration:.3},.35),realityTimeline.to(trigger,{scale:4.5,opacity:0,filter:"blur(16px)",duration:.8,ease:"power3.in"},.9).fromTo($(".nx-nebula"),{opacity:.42},{opacity:.85,scale:1.25,duration:.85},.6),realityTimeline.to(dossier,{autoAlpha:1,duration:.9,ease:"sine.inOut"},1.15).to(camera,{scale:1,duration:2,ease:"power3.out"},1.15).fromTo(bg,{filter:"brightness(.35) blur(12px)",scale:1.12},{filter:"brightness(.85) blur(0px)",scale:1,duration:1.65},1.15).fromTo($(".nx-reality-fog-back"),{opacity:.9},{opacity:.45,duration:1.5},1.35),realityTimeline.to(members,{opacity:1,y:0,scale:1,duration:1.3,stagger:{each:.12,from:"center"},ease:"power3.out"},1.65).to($(".nx-watermark"),{opacity:.045,duration:1.2},1.8),realityTimeline.to($$(".nx-title-word"),{yPercent:0,duration:1.05,stagger:.13,ease:"expo.out"},2.15).to(metadata,{opacity:1,y:0,duration:.7,stagger:.05},2.45),realityTimeline.eventCallback("onComplete",()=>{$(".nx-close").focus({preventScroll:!0})}),realityTimeline.play()}function closeReality(){if(!opened||closing)return;hideCharacterTooltip(),closeStory(!1),closing=!0;const complete=()=>{dossier.hidden=!0,shell.inert=!1,opened=!1,closing=!1,canAnimate&&(gsap.set([...$$(".nx-world-card"),...$$(".nx-world-label"),...$$(".nx-world-arrow"),$(".nx-cosmos"),$(".nx-horizon"),$(".nx-nebula"),$(".nx-core"),$(".nx-selected-info"),$(".nx-header"),$(".nx-footer"),$(".nx-reality-camera")],{clearProps:"transform,opacity,filter"}),gsap.set(dossier,{clearProps:"clipPath,opacity,visibility,transform"})),root.inert||returnFocus?.focus({preventScroll:!0})};canAnimate&&realityTimeline&&realityTimeline.progress()>0?(realityTimeline.eventCallback("onReverseComplete",complete),realityTimeline.timeScale(1.4).reverse()):complete()}function openStory(trigger){panelTrigger=trigger,storyPanel.hidden=!1,$(".nx-story-toggle").setAttribute("aria-expanded","true"),$(".nx-team-count").setAttribute("aria-expanded","true"),canAnimate&&gsap.fromTo(storyPanel,{xPercent:105,opacity:0},{xPercent:0,opacity:1,duration:.7,ease:"power4.out",overwrite:!0}),$(".nx-story-close").focus({preventScroll:!0})}function closeStory(animate=!0){if(storyPanel.hidden)return;const finish=()=>{storyPanel.hidden=!0,$(".nx-story-toggle").setAttribute("aria-expanded","false"),$(".nx-team-count").setAttribute("aria-expanded","false"),animate&&panelTrigger?.focus({preventScroll:!0})};canAnimate&&animate?gsap.to(storyPanel,{xPercent:105,opacity:0,duration:.45,ease:"power3.in",overwrite:!0,onComplete:finish}):(canAnimate&&gsap.killTweensOf(storyPanel),finish())}$(".nx-close").onclick=closeReality,$(".nx-quick-close").onclick=closeReality,$(".nx-story-toggle").onclick=e=>openStory(e.currentTarget),$(".nx-team-count").onclick=e=>openStory(e.currentTarget),$(".nx-story-close").onclick=()=>closeStory(),$(".nx-back").onclick=()=>{document.dispatchEvent(new CustomEvent("nexus:return"))},dossier.addEventListener("click",e=>{e.target.closest("button")||e.target.closest(".nx-story-panel")||window.getSelection()?.toString()||(storyPanel.hidden?closeReality():closeStory())}),root.addEventListener("keydown",e=>{if(e.key==="Escape"&&opened&&(e.preventDefault(),e.stopPropagation(),storyPanel.hidden?closeReality():closeStory()),!opened&&e.target.closest(".nx-world-card")&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();const next=(selected+(e.key==="ArrowRight"?1:3))%worlds.length;selectWorld(next),$$(".nx-world-card")[next].focus()}if(opened&&e.key==="Tab"){const buttons=[...dossier.querySelectorAll("button")].filter(button=>button.getClientRects().length&&!button.closest("[hidden]")),first=buttons[0],last=buttons.at(-1);e.shiftKey&&document.activeElement===first?(e.preventDefault(),last?.focus()):!e.shiftKey&&document.activeElement===last&&(e.preventDefault(),first?.focus())}});let wheelAmount=0,lastWheel=0;dossier.addEventListener("wheel",e=>{if(!opened||closing||e.ctrlKey||(e.stopPropagation(),e.target.closest(".nx-story-panel")))return;if(e.deltaY>=0){wheelAmount=0;return}e.cancelable&&e.preventDefault();const now=performance.now();now-lastWheel>250&&(wheelAmount=0),lastWheel=now,wheelAmount+=Math.abs(e.deltaY)*(e.deltaMode===1?16:1),wheelAmount>90&&(wheelAmount=0,closeReality())},{passive:!1});let targetX=0,targetY=0,currentX=0,currentY=0;root.addEventListener("pointermove",e=>{if(reducedMotion||root.inert||e.pointerType!=="mouse")return;const bounds=root.getBoundingClientRect();targetX=(e.clientX-bounds.left)/Math.max(bounds.width,1)*2-1,targetY=(e.clientY-bounds.top)/Math.max(bounds.height,1)*2-1}),root.addEventListener("pointerleave",()=>{targetX=0,targetY=0});const canvas=$(".nx-particles"),ctx=canvas.getContext("2d");let particles=[],width=0,height=0,frameId=0,lastTime=0;function resizeParticles(){if(width=root.clientWidth,height=root.clientHeight,!width||!height||!ctx)return;const dpr=Math.min(window.devicePixelRatio||1,1.5);canvas.width=width*dpr,canvas.height=height*dpr,ctx.setTransform(dpr,0,0,dpr,0,0);const count=width<760?35:80;particles=Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,radius:Math.random()*1.5+.3,speed:Math.random()*.25+.07,opacity:Math.random()*.6+.15,depth:Math.random()*1.5+.5}))}function animateScene(time){if(frameId=0,!mounted||root.inert||reducedMotion||document.hidden)return;const dt=Math.min((time-(lastTime||time))/16.67,2);lastTime=time,currentX+=(targetX-currentX)*.06,currentY+=(targetY-currentY)*.06,root.style.setProperty("--px",currentX.toFixed(3)),root.style.setProperty("--py",currentY.toFixed(3)),ctx&&(ctx.clearRect(0,0,width,height),particles.forEach(particle=>{particle.y-=particle.speed*dt,particle.y<-10&&(particle.y=height+10,particle.x=Math.random()*width),ctx.beginPath(),ctx.fillStyle=`rgba(210,230,200,${particle.opacity})`,ctx.arc(particle.x+currentX*12*particle.depth,particle.y+currentY*8*particle.depth,particle.radius,0,Math.PI*2),ctx.fill()})),frameId=requestAnimationFrame(animateScene)}function startScene(){frameId||reducedMotion||root.inert||!mounted||(lastTime=0,frameId=requestAnimationFrame(animateScene))}function stopScene(){cancelAnimationFrame(frameId),frameId=0,lastTime=0}new ResizeObserver(resizeParticles).observe(root),document.addEventListener("visibilitychange",()=>{document.hidden?stopScene():startScene()});function mount(){mounted||(cinema.append(root),root.classList.add("gw-on-stage"),root.inert=!0,root.style.visibility="hidden",root.style.opacity="0",mounted=!0,resizeParticles())}function settle(show){canAnimate&&gsap.set([shell,$(".nx-core"),...$$(".nx-world-card"),$(".nx-header"),$(".nx-footer")],{clearProps:"transform,opacity"}),root.style.opacity=show?"1":"0",root.style.visibility=show?"visible":"hidden",root.inert=!show,show?(resizeParticles(),startScene()):stopScene()}function enter(tl){root.inert=!0,gsap.set(root,{autoAlpha:0}),gsap.set($$(".nx-world-card"),{opacity:0,scale:.75,y:50}),gsap.set($(".nx-core"),{opacity:0,scale:1.15}),tl.to(root,{autoAlpha:1,duration:.8},0).fromTo($(".nx-cosmos"),{scale:1.3},{scale:1,duration:2,clearProps:"transform"},0).to($(".nx-core"),{opacity:1,scale:1,duration:1.4,ease:"power3.out"},.35).to($$(".nx-world-card"),{opacity:1,scale:1,y:0,duration:1.4,stagger:.12,ease:"power3.out"},.45)}function leave(tl){root.inert=!0,stopScene(),tl.to($$(".nx-world-card"),{opacity:0,scale:.8,y:35,stagger:.05,duration:.65,ease:"power3.in"},0).to($(".nx-core"),{opacity:0,scale:1.12,duration:.7},.1).to(root,{autoAlpha:0,duration:.7},.35)}function reset(){hideCharacterTooltip(),stopScene(),realityTimeline?.kill(),closeStory(!1),opened=!1,closing=!1,dossier.hidden=!0,shell.inert=!1,mounted&&(anchor.after(root),root.classList.remove("gw-on-stage"),root.inert=!1,root.style.removeProperty("opacity"),root.style.removeProperty("visibility"),mounted=!1,canAnimate&&gsap.set([...$$(".nx-world-card"),$(".nx-core"),shell],{clearProps:"transform,opacity"}))}const characterTooltip=document.createElement("div");characterTooltip.className="nx-character-tooltip",characterTooltip.setAttribute("aria-hidden","true"),characterTooltip.innerHTML=`

    <div class="nx-tooltip-meta">
        CHARACTER / <span></span>
    </div>

    <div class="nx-tooltip-name"></div>

    <span class="nx-tooltip-arrow">↗</span>

`,dossier.append(characterTooltip);let hoveredMember=null;function showCharacterTooltip(member){hoveredMember!==member&&(hoveredMember?.classList.remove("is-hovered"),hoveredMember=member,member.classList.add("is-hovered"),ensemble.classList.add("has-hover"),characterTooltip.querySelector(".nx-tooltip-meta span").textContent=member.dataset.number,characterTooltip.querySelector(".nx-tooltip-name").textContent=member.dataset.name,characterTooltip.classList.add("is-visible"))}function hideCharacterTooltip(){hoveredMember?.classList.remove("is-hovered"),hoveredMember=null,ensemble.classList.remove("has-hover"),characterTooltip.classList.remove("is-visible")}ensemble.addEventListener("pointermove",e=>{if(!opened||closing||!storyPanel.hidden||e.pointerType!=="mouse"){hideCharacterTooltip();return}const member=e.target.closest(".nx-member");if(!member){hideCharacterTooltip();return}showCharacterTooltip(member);const bounds=dossier.getBoundingClientRect(),tooltipWidth=characterTooltip.offsetWidth,tooltipHeight=characterTooltip.offsetHeight;let x=e.clientX-bounds.left+22,y=e.clientY-bounds.top+22;x+tooltipWidth>bounds.width-12&&(x=e.clientX-bounds.left-tooltipWidth-20),y+tooltipHeight>bounds.height-12&&(y=e.clientY-bounds.top-tooltipHeight-20),x=Math.max(12,x),y=Math.max(12,y),characterTooltip.style.left=`${x}px`,characterTooltip.style.top=`${y}px`}),ensemble.addEventListener("pointerleave",hideCharacterTooltip),dossier.addEventListener("pointerleave",hideCharacterTooltip),$(".nx-story-toggle").addEventListener("click",hideCharacterTooltip),$(".nx-team-count").addEventListener("click",hideCharacterTooltip),selectWorld(0),window.DoomGateway={root,mount,reset,settle,enter,leave,get navigating(){return opened||closing}}})();
