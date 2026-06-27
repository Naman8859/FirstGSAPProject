let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".heading",
    start: "top 0%",
    end: "+=400",
    scrub: 2,
    pin: true,
    markers: true
  }
});

tl.to(".heading .hello h1", {
  x: 0,
})
.to(".subheading .iam", {
  x: 0,
})
.to(".subheading .naman",{
    y:0,
    opacity:1
})