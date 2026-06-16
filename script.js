const react = document.querySelector(".nav1 img");

react.style.transition = "1s ease";

react.addEventListener("mouseenter", () => {
    react.src = "red.svg";
});

react.addEventListener("mouseleave", () => {
    react.src = "white.svg";
});
const song = document.getElementById("player");
const start = document.getElementById("menu2");
const volumeBar = document.getElementById("volumebar");

song.volume = 0.5;

volumeBar.addEventListener("input", () => {
    song.volume = volumeBar.value / 100;
});
start.addEventListener("click", () => {

    if (song.paused) {
        song.play();
        start.classList.remove("ri-play-circle-fill");
        start.classList.add("ri-pause-circle-fill");
    } else {
        song.pause();

        start.classList.remove("ri-pause-circle-fill");
        start.classList.add("ri-play-circle-fill");
    }
});
const antPile = document.querySelector(".nav2 h4:nth-child(1)");

const imager = document.querySelector("#image")

const lyrics = document.querySelector(".lyrics")
const text = document.querySelector(".exclude")
song.volume = 0.5;
antPile.addEventListener("click", () => {
    lyrics.innerHTML = `
    <h1>First Grade (First grade)</h1>
                <h1>Somebody tied you to an ant pile</h1>
                <h1>Ant pile</h1>
                <h1>And that wasn't even the worst day</h1>
                <h1>Uh, uh
                </h1>
                <h1>Back then you knew I always liked you
                </h1>
                <h1>We went to high school
                </h1>
                <h1>And on the first day
                </h1>
                <h1>First day
                </h1>
                <h1>You pushed me up against the brick wall
                </h1>
                <h1>Brick wall
                </h1>
                <h1>You pushed me up against a locker
                </h1>
                <h1>Locker
                </h1>
                <h1>Said let's get home before your mom does
                </h1>
                <h1>Know what your mom does
                </h1>
                <h1>She takes a different lover every day
                </h1>
                <h1>She threw her wedding ring away
                </h1>
                <h1>But you still love your mama, don't you?
                </h1>
                <h1>Daniella, she smokes so much
                </h1>
                <h1>Now days, sometimes the pipe, but mostly Camels
                </h1>
                <h1>Sometime around eighth grade, remember our bodies were changing
                </h1>
                <h1>You looked at me different
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>And held me like you missed me
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>We started to feel different
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>And that is when you kissed me
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>Ninth grade
                </h1>
                <h1>Ninth grade
                </h1>
                <h1>I picked you up before the first date
                </h1>
                <h1>First date
                </h1>
                <h1>You were allergic to your entre
                </h1>
                <h1>You couldn't do pasta, then the movie was awful
                </h1>
                <h1>I said let me get a redo, anywhere you want to go and you can pick it
                </h1>
                <h1>What's the worst thing to happen next evening?
                </h1>
                <h1>The tire burst, the fireworks in the theater
                </h1>
                <h1>The higher ups will tell you what you can't eat
                </h1>
                <h1>Where you can't go, how to dress, how to act decent
                </h1>
                <h1>I've seen you fall to pieces
                </h1>
                <h1>Seen you completely naked
                </h1>
                <h1>There's no more ways you can surprise me
                </h1>
                <h1>Since you looked at me different
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>And held me like you missed me
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>We started to feel different
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>And that was when you kissed me
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
    `
    imager.src = `aunty.png`
    imager.addEventListener("mouseenter", () => {
        imager.style.border = "5px solid #be0f35";
    });

    imager.addEventListener("mouseleave", () => {
        imager.style.border = "2px solid white";
    });
    text.remove()
    player.src = "antpile.mp3"
    start.classList.add("ri-play-circle-fill");
})

const blonde = document.querySelector(".nav2 h4:nth-child(2)");

blonde.addEventListener("click", () => {
    lyrics.innerHTML = `
    <h1>Hey blondie, there's a million eyes on you
                </h1>
                <h1>Do you ever get curious?
                </h1>
                <h1>Hey blondie, there's a million minds on you
                </h1>
                <h1>Do you ever get furious?
                </h1>
                <h1>Hey blondie, if I ever took mine off you
                </h1>
                <h1>Would you even get curious?
                </h1>
                <h1>Hey blondie
                </h1>
                <h1>Oh, hey blondie
                </h1>
                <h1>Hey blondie, could you maybe just slide towards me?
                </h1>
                <h1>Don't want anything serious
                </h1>
                <h1>Hey blondie, could you maybe just cry for me
                </h1>
                <h1>If we ever get serious?
                </h1>
                <h1>I know sticks and stones and big glass homes
                </h1>
                <h1>Don't hurt you 'cause you're so perfect
                </h1>
                <h1>I know you get so lonely, but you're not lonely
                </h1>
                <h1>Well, watch it, 'cause you're still workin'
                </h1>
                <h1>Do you ever get weak like Monday morning, baby girl?
                </h1>
                <h1>Do you want it to end like Sunday? Sorry, darling
                </h1>
                <h1>Do you ever get tired like ropes and wires, baby girl?
                </h1>
                <h1>There's a million eyes on you
                </h1>
                <h1>Hey blondie, I took a million tries for you
                </h1>
                <h1>And I wanna take a million more
                </h1>
                <h1>Hey blondie, if you ever get tired of me
                </h1>
                <h1>Just remember what I'm really here for
                </h1>
                <h1>Those twists and turns that feel like cursive
                </h1>
                <h1>But you don't crumble
                </h1>
                <h1>You might miss one step, and you still don't stumble
                </h1>
                <h1>And I just wonder
                </h1>
                <h1>Do you ever get weak like Monday morning, baby girl?
                </h1>
                <h1>Do you want it to end like Sunday? Sorry, darling
                </h1>
                <h1>Do you ever get tired like ropes and wires, baby girl?
                </h1>
                <h1>There's a million eyes on you
                </h1>
                <h1>Oh, hey blondie
                </h1>
    `
    imager.src = `blonde.png`
    imager.addEventListener("mouseenter", () => {
        imager.style.border = "5px solid #EA1F78";
    });

    imager.addEventListener("mouseleave", () => {
        imager.style.border = "2px solid white";
    });
    player.src = "heyblondie.mp3"
    start.classList.add("ri-play-circle-fill");
    text.remove()

})
const wurli = document.querySelector(".nav2 h4:nth-child(3)");

wurli.addEventListener("click", () => {
    lyrics.innerHTML = `
    <h1>Steppin' outside for you
                </h1>
                <h1>Then I put links on both wrists
                </h1>
                <h1>'Cause you got control over me
                </h1>
                <h1>And you got jokes like you don't need love, baby
                </h1>
                <h1>We don't need long
                </h1>
                <h1>Just follow my lead for once
                </h1>
                <h1>I can never make up for the time
                </h1>
                <h1>I'm gon' make the wait all worth the ride
                </h1>
                <h1>Not like this, I'm not goin' out
                </h1>
                <h1>This is not love, I'm a glorified doorstop
                </h1>
                <h1>Stickin' my foot out for you
                </h1>
                <h1>And that's not all I would do
                </h1>
                <h1>Oh, bae, you got me by my hands and (oh, bae, you got me, bae, you got me, bae)
                </h1>
                <h1>I'm steppin' out with shackles on my ankles (oh, bae, you got me, bae, you got me, bae)
                </h1>
                <h1>You wonder why you turned me to a standstill
                </h1>
                <h1>They say, "never bothered me" but
                </h1>
                <h1>Not like this, I'm not goin' out
                </h1>
                <h1>This is not love, I'm a glorified doorstop
                </h1>
                <h1>Stickin' my foot out for you
                </h1>
                <h1>And that's not all I would do
                </h1>
                <h1>Not like this, I'm not goin' out
                </h1>
                <h1>This is not done, this is sort of like love
                </h1>
                <h1>When I'm stickin' my foot out for you
                </h1>
                <h1>But it's not all I would do
                </h1>
                <h1>Steppin' outside for you
                </h1>
                <h1>Then I put links on both wrists
                </h1>
                <h1>'Cause you got control over me
                </h1>
                <h1>And you got jokes like you don't need love, baby
                </h1>
                <h1>We don't need long
                </h1>
                <h1>Just follow my lead for once
                </h1>
                <h1>I can never make up for the time
                </h1>
                <h1>I'm gon' make the wait all worth the ride
                </h1>
    `
    imager.src = `wurli.png`
    imager.addEventListener("mouseenter", () => {
        imager.style.border = "5px solid #AF6F5F";
    });

    imager.addEventListener("mouseleave", () => {
        imager.style.border = "2px solid white";
    });
    player.src = "wurli.mp3"
    start.classList.add("ri-play-circle-fill");
    text.remove()

})

const think = document.querySelector(".nav2 h4:nth-child(4)");

think.addEventListener("click", () => {
    lyrics.innerHTML = `
    <h1>I'm born</h1>
                <h1>I cry
                </h1>
                <h1>I sing
                </h1>
                <h1>I leave, this place
                </h1>
                <h1>This place, was bad for me
                </h1>
                <h1>What's worse
                </h1>
                <h1>What stings
                </h1>
                <h1>I saw her in
                </h1>
                <h1>The garden with
                </h1>
                <h1>The snakes, she said
                </h1>
                <h1>Think fast
                </h1>
                <h1>You only get one try
                </h1>
                <h1>Sleep tight
                </h1>
                <h1>I wanna get sunshine
                </h1>
                <h1>Wake up
                </h1>
                <h1>You know we got things to see
                </h1>
                <h1>She talks
                </h1>
                <h1>And nothing makes sense
                </h1>
                <h1>If it's not a puzzle
                </h1>
                <h1>It must be nonsense
                </h1>
                <h1>If it's not a puzzle
                </h1>
                <h1>Then what's she talking about
                </h1>
                <h1>I will find out
                </h1>
                <h1>I will
                </h1>
                <h1>Wake up, find out
                </h1>
                <h1>I will
                </h1>
                <h1>Think fast
                </h1>
                <h1>You only get one try
                </h1>
                <h1>Sleep tight
                </h1>
                <h1>I wanna get sunshine
                </h1>
                <h1>Wake up
                </h1>
                <h1>You know we got things to see
                </h1>
                <h1>She talks and nothing makes sense to me
                </h1>
                <h1>She said two's an odd number
                </h1>
                <h1>If you is involved
                </h1>
                <h1>I laugh
                </h1>
                <h1>Louie CK, scumbag
                </h1>
                <h1>Louis Vuitton, I think
                </h1>
                <h1>Life is a game, I'm just
                </h1>
                <h1>Playing along, I had
                </h1>
                <h1>Something to say, then for-
                </h1>
                <h1>Got what it was
                </h1>
                <h1>Back then I grew up next to you
                </h1>
                <h1>All insecure
                </h1>
                <h1>If you knew what I was in for
                </h1>
                <h1>I wouldn't be standing with you
                </h1>
                <h1>Back then
                </h1>
                <h1>You knew what you was doing
                </h1>
                <h1>How could you act like everything would be simple?
                </h1>
                <h1>Everything could be
                </h1>
                <h1>I wrote rules the wrong ways
                </h1>
                <h1>Had blues and long days
                </h1>
                <h1>Had clues to dead ends
                </h1>
                <h1>I'd lose then lost faith
                </h1>
                <h1>I bruised up my face
                </h1>
                <h1>She kissed they go away
                </h1>
                <h1>My wrist I made work
                </h1>
                <h1>I kept my pay first
                </h1>
                <h1>Cool cool
                </h1>
                <h1>I hold my head
                </h1>
                <h1>She sings to me
                </h1>
                <h1>I grow forget
                </h1>
                <h1>Her in my work
                </h1>
                <h1>Those times
                </h1>
                <h1>We shared
                </h1>
                <h1>They're yours alone
                </h1>
                <h1>And when I'm dead
                </h1>
                <h1>We'll all go home
                </h1>
                <h1>They'll cry
                </h1>
                <h1>They'll sing
                </h1>
                <h1>Then leave this place
                </h1>
                <h1>This place to me
                </h1>
                <h1>Was everything
                </h1>
                <h1>What hurts
                </h1>
                <h1>What stings
                </h1>
                <h1>I saw her in
                </h1>
                <h1>The garden with
                </h1>
                <h1>Her friends
                </h1>
                <h1>She said
                </h1>
                <h1>I will find out (I will)
                </h1>
                <h1>Wake up, find out (I will)
                </h1>
                <h1>Think fast
                </h1>
                <h1>You only get one try
                </h1>
                <h1>Sleep tight
                </h1>
                <h1>I wanna get sunshine
                </h1>
                <h1>Wake up
                </h1>
                <h1>You know we got things to see
                </h1>
                <h1>She talks and nothing makes sense to me
                </h1>
    `
    imager.src = `think.png`
    imager.addEventListener("mouseenter", () => {
        imager.style.border = "5px solid #eb512b";
    });

    imager.addEventListener("mouseleave", () => {
        imager.style.border = "2px solid white";
    });
    player.src = "thimkfast.mp3"
    start.classList.add("ri-play-circle-fill");
    text.remove()

})


const ph1 = document.querySelector("#menubar h1:nth-child(1)")
ph1.addEventListener("click", () => {
    lyrics.innerHTML = `
    <h1>First Grade (First grade)</h1>
                <h1>Somebody tied you to an ant pile</h1>
                <h1>Ant pile</h1>
                <h1>And that wasn't even the worst day</h1>
                <h1>Uh, uh
                </h1>
                <h1>Back then you knew I always liked you
                </h1>
                <h1>We went to high school
                </h1>
                <h1>And on the first day
                </h1>
                <h1>First day
                </h1>
                <h1>You pushed me up against the brick wall
                </h1>
                <h1>Brick wall
                </h1>
                <h1>You pushed me up against a locker
                </h1>
                <h1>Locker
                </h1>
                <h1>Said let's get home before your mom does
                </h1>
                <h1>Know what your mom does
                </h1>
                <h1>She takes a different lover every day
                </h1>
                <h1>She threw her wedding ring away
                </h1>
                <h1>But you still love your mama, don't you?
                </h1>
                <h1>Daniella, she smokes so much
                </h1>
                <h1>Now days, sometimes the pipe, but mostly Camels
                </h1>
                <h1>Sometime around eighth grade, remember our bodies were changing
                </h1>
                <h1>You looked at me different
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>And held me like you missed me
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>We started to feel different
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>And that is when you kissed me
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>Ninth grade
                </h1>
                <h1>Ninth grade
                </h1>
                <h1>I picked you up before the first date
                </h1>
                <h1>First date
                </h1>
                <h1>You were allergic to your entre
                </h1>
                <h1>You couldn't do pasta, then the movie was awful
                </h1>
                <h1>I said let me get a redo, anywhere you want to go and you can pick it
                </h1>
                <h1>What's the worst thing to happen next evening?
                </h1>
                <h1>The tire burst, the fireworks in the theater
                </h1>
                <h1>The higher ups will tell you what you can't eat
                </h1>
                <h1>Where you can't go, how to dress, how to act decent
                </h1>
                <h1>I've seen you fall to pieces
                </h1>
                <h1>Seen you completely naked
                </h1>
                <h1>There's no more ways you can surprise me
                </h1>
                <h1>Since you looked at me different
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>And held me like you missed me
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>We started to feel different
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
                <h1>And that was when you kissed me
                </h1>
                <h1>In the middle of, in the middle of
                </h1>
    `
    imager.src = `aunty.png`
    imager.addEventListener("mouseenter", () => {
        imager.style.border = "5px solid #be0f35";
    });

    imager.addEventListener("mouseleave", () => {
        imager.style.border = "2px solid white";
    });
    text.remove()
    player.src = "antpile.mp3"
    start.classList.add("ri-play-circle-fill");
    menubar.classList.remove("active");
})

const ph2 = document.querySelector("#menubar h1:nth-child(2)")
ph2.addEventListener("click", () => {
    lyrics.innerHTML = `
    <h1>Hey blondie, there's a million eyes on you
                </h1>
                <h1>Do you ever get curious?
                </h1>
                <h1>Hey blondie, there's a million minds on you
                </h1>
                <h1>Do you ever get furious?
                </h1>
                <h1>Hey blondie, if I ever took mine off you
                </h1>
                <h1>Would you even get curious?
                </h1>
                <h1>Hey blondie
                </h1>
                <h1>Oh, hey blondie
                </h1>
                <h1>Hey blondie, could you maybe just slide towards me?
                </h1>
                <h1>Don't want anything serious
                </h1>
                <h1>Hey blondie, could you maybe just cry for me
                </h1>
                <h1>If we ever get serious?
                </h1>
                <h1>I know sticks and stones and big glass homes
                </h1>
                <h1>Don't hurt you 'cause you're so perfect
                </h1>
                <h1>I know you get so lonely, but you're not lonely
                </h1>
                <h1>Well, watch it, 'cause you're still workin'
                </h1>
                <h1>Do you ever get weak like Monday morning, baby girl?
                </h1>
                <h1>Do you want it to end like Sunday? Sorry, darling
                </h1>
                <h1>Do you ever get tired like ropes and wires, baby girl?
                </h1>
                <h1>There's a million eyes on you
                </h1>
                <h1>Hey blondie, I took a million tries for you
                </h1>
                <h1>And I wanna take a million more
                </h1>
                <h1>Hey blondie, if you ever get tired of me
                </h1>
                <h1>Just remember what I'm really here for
                </h1>
                <h1>Those twists and turns that feel like cursive
                </h1>
                <h1>But you don't crumble
                </h1>
                <h1>You might miss one step, and you still don't stumble
                </h1>
                <h1>And I just wonder
                </h1>
                <h1>Do you ever get weak like Monday morning, baby girl?
                </h1>
                <h1>Do you want it to end like Sunday? Sorry, darling
                </h1>
                <h1>Do you ever get tired like ropes and wires, baby girl?
                </h1>
                <h1>There's a million eyes on you
                </h1>
                <h1>Oh, hey blondie
                </h1>
    `
    imager.src = `blonde.png`
    imager.addEventListener("mouseenter", () => {
        imager.style.border = "5px solid #EA1F78";
    });

    imager.addEventListener("mouseleave", () => {
        imager.style.border = "2px solid white";
    });
    player.src = "heyblondie.mp3"
    start.classList.add("ri-play-circle-fill");
    text.remove()
    menubar.classList.remove("active");
})

const ph3 = document.querySelector("#menubar h1:nth-child(3)")
ph3.addEventListener("click", () => {
    lyrics.innerHTML = `
    <h1>Steppin' outside for you
                </h1>
                <h1>Then I put links on both wrists
                </h1>
                <h1>'Cause you got control over me
                </h1>
                <h1>And you got jokes like you don't need love, baby
                </h1>
                <h1>We don't need long
                </h1>
                <h1>Just follow my lead for once
                </h1>
                <h1>I can never make up for the time
                </h1>
                <h1>I'm gon' make the wait all worth the ride
                </h1>
                <h1>Not like this, I'm not goin' out
                </h1>
                <h1>This is not love, I'm a glorified doorstop
                </h1>
                <h1>Stickin' my foot out for you
                </h1>
                <h1>And that's not all I would do
                </h1>
                <h1>Oh, bae, you got me by my hands and (oh, bae, you got me, bae, you got me, bae)
                </h1>
                <h1>I'm steppin' out with shackles on my ankles (oh, bae, you got me, bae, you got me, bae)
                </h1>
                <h1>You wonder why you turned me to a standstill
                </h1>
                <h1>They say, "never bothered me" but
                </h1>
                <h1>Not like this, I'm not goin' out
                </h1>
                <h1>This is not love, I'm a glorified doorstop
                </h1>
                <h1>Stickin' my foot out for you
                </h1>
                <h1>And that's not all I would do
                </h1>
                <h1>Not like this, I'm not goin' out
                </h1>
                <h1>This is not done, this is sort of like love
                </h1>
                <h1>When I'm stickin' my foot out for you
                </h1>
                <h1>But it's not all I would do
                </h1>
                <h1>Steppin' outside for you
                </h1>
                <h1>Then I put links on both wrists
                </h1>
                <h1>'Cause you got control over me
                </h1>
                <h1>And you got jokes like you don't need love, baby
                </h1>
                <h1>We don't need long
                </h1>
                <h1>Just follow my lead for once
                </h1>
                <h1>I can never make up for the time
                </h1>
                <h1>I'm gon' make the wait all worth the ride
                </h1>
    `
    imager.src = `wurli.png`
    imager.addEventListener("mouseenter", () => {
        imager.style.border = "5px solid #AF6F5F";
    });

    imager.addEventListener("mouseleave", () => {
        imager.style.border = "2px solid white";
    });
    player.src = "wurli.mp3"
    start.classList.add("ri-play-circle-fill");
    text.remove()
    menubar.classList.remove("active");
})

const ph4 = document.querySelector("#menubar h1:nth-child(4)")
ph4.addEventListener("click", () => {
    lyrics.innerHTML = `
    <h1>I'm born</h1>
                <h1>I cry
                </h1>
                <h1>I sing
                </h1>
                <h1>I leave, this place
                </h1>
                <h1>This place, was bad for me
                </h1>
                <h1>What's worse
                </h1>
                <h1>What stings
                </h1>
                <h1>I saw her in
                </h1>
                <h1>The garden with
                </h1>
                <h1>The snakes, she said
                </h1>
                <h1>Think fast
                </h1>
                <h1>You only get one try
                </h1>
                <h1>Sleep tight
                </h1>
                <h1>I wanna get sunshine
                </h1>
                <h1>Wake up
                </h1>
                <h1>You know we got things to see
                </h1>
                <h1>She talks
                </h1>
                <h1>And nothing makes sense
                </h1>
                <h1>If it's not a puzzle
                </h1>
                <h1>It must be nonsense
                </h1>
                <h1>If it's not a puzzle
                </h1>
                <h1>Then what's she talking about
                </h1>
                <h1>I will find out
                </h1>
                <h1>I will
                </h1>
                <h1>Wake up, find out
                </h1>
                <h1>I will
                </h1>
                <h1>Think fast
                </h1>
                <h1>You only get one try
                </h1>
                <h1>Sleep tight
                </h1>
                <h1>I wanna get sunshine
                </h1>
                <h1>Wake up
                </h1>
                <h1>You know we got things to see
                </h1>
                <h1>She talks and nothing makes sense to me
                </h1>
                <h1>She said two's an odd number
                </h1>
                <h1>If you is involved
                </h1>
                <h1>I laugh
                </h1>
                <h1>Louie CK, scumbag
                </h1>
                <h1>Louis Vuitton, I think
                </h1>
                <h1>Life is a game, I'm just
                </h1>
                <h1>Playing along, I had
                </h1>
                <h1>Something to say, then for-
                </h1>
                <h1>Got what it was
                </h1>
                <h1>Back then I grew up next to you
                </h1>
                <h1>All insecure
                </h1>
                <h1>If you knew what I was in for
                </h1>
                <h1>I wouldn't be standing with you
                </h1>
                <h1>Back then
                </h1>
                <h1>You knew what you was doing
                </h1>
                <h1>How could you act like everything would be simple?
                </h1>
                <h1>Everything could be
                </h1>
                <h1>I wrote rules the wrong ways
                </h1>
                <h1>Had blues and long days
                </h1>
                <h1>Had clues to dead ends
                </h1>
                <h1>I'd lose then lost faith
                </h1>
                <h1>I bruised up my face
                </h1>
                <h1>She kissed they go away
                </h1>
                <h1>My wrist I made work
                </h1>
                <h1>I kept my pay first
                </h1>
                <h1>Cool cool
                </h1>
                <h1>I hold my head
                </h1>
                <h1>She sings to me
                </h1>
                <h1>I grow forget
                </h1>
                <h1>Her in my work
                </h1>
                <h1>Those times
                </h1>
                <h1>We shared
                </h1>
                <h1>They're yours alone
                </h1>
                <h1>And when I'm dead
                </h1>
                <h1>We'll all go home
                </h1>
                <h1>They'll cry
                </h1>
                <h1>They'll sing
                </h1>
                <h1>Then leave this place
                </h1>
                <h1>This place to me
                </h1>
                <h1>Was everything
                </h1>
                <h1>What hurts
                </h1>
                <h1>What stings
                </h1>
                <h1>I saw her in
                </h1>
                <h1>The garden with
                </h1>
                <h1>Her friends
                </h1>
                <h1>She said
                </h1>
                <h1>I will find out (I will)
                </h1>
                <h1>Wake up, find out (I will)
                </h1>
                <h1>Think fast
                </h1>
                <h1>You only get one try
                </h1>
                <h1>Sleep tight
                </h1>
                <h1>I wanna get sunshine
                </h1>
                <h1>Wake up
                </h1>
                <h1>You know we got things to see
                </h1>
                <h1>She talks and nothing makes sense to me
                </h1>
    `
    imager.src = `think.png`
    imager.addEventListener("mouseenter", () => {
        imager.style.border = "5px solid #eb512b";
    });

    imager.addEventListener("mouseleave", () => {
        imager.style.border = "2px solid white";
    });
    player.src = "thimkfast.mp3"
    start.classList.add("ri-play-circle-fill");
    text.remove()
    menubar.classList.remove("active");
})

const menu = document.querySelector("#menu");
const menubar = document.querySelector("#menubar");

menu.addEventListener("click", () => {

    menubar.classList.toggle("active");

    if(menubar.classList.contains("active")){
        menu.classList.remove("ri-menu-3-line");
        menu.classList.add("ri-close-line");
    }
    else{
        menu.classList.remove("ri-close-line");
        menu.classList.add("ri-menu-3-line");
    }

});

document.querySelectorAll("#menubar h1").forEach(song => {

    song.addEventListener("click", () => {

        menubar.classList.remove("active");

        menu.classList.remove("ri-close-line");
        menu.classList.add("ri-menu-3-line");

    });

});