function entering(){
var h1 = document.querySelector(".entring h1")
const h1Text = h1.textContent
console.log(h1)

var splittedText = h1Text.split("")
console.log(splittedText)

var halfValue = Math.floor(splittedText.length/2)
console.log(halfValue)

var clutter = ""

splittedText.forEach(function(e, idx){
    let letter = e === " " ? "&nbsp;" : e;

    if (idx < halfValue) {
        clutter += `<span class="a">${letter}</span>`;
    } else {
        clutter += `<span class="b">${letter}</span>`;
    }
})
h1.innerHTML = clutter
}
entering()
function cursor(){
    var cursor = document.querySelector(".cursor")
    var heading = document.querySelector(".heading")
    window.addEventListener("mousemove", function(dets){
        gsap.to(cursor, {
            x:dets.x,
            y:dets.y,
            duration:1
        })
    })
   
}
 if(window.innerWidth>768){
        
     cursor()
    }



gsap.registerPlugin(ScrollTrigger);
const intro = gsap.timeline();

intro
.from(".entring", {
    scaleY: 0,
    duration: 2,
    ease: "power3.out"
})

.from(".a", {
    y: 100,
    opacity: 0,
    stagger: 0.05,
    duration: 0.5
})

.from(".b", {
    y: 100,
    opacity: 0,
    stagger: -0.05,
    duration: 0.5
}, "<") 

.to(".entring", {
    scaleY: 0,
    transformOrigin: "top",
    duration: 1.5,
    ease: "power4.inOut"
});


const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".heading",
        start: "top top",
        end: "+=1500",
        scrub: 1.5,
        pin: true,
    }
});

tl.to(".hello h1", {
    x: 0,
    duration: 1
})
.to(".iam", {
    x: 0,
    duration: 1
})
.to(".naman", {
    y: 0,
    opacity: 1,
    duration: 1
});

ScrollTrigger.refresh();