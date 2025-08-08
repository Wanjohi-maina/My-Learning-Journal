
const viewMoreBtn = document.getElementById("view-more-btn")
const blogsSection = document.querySelector(".blogs-section")

const moreBlogs = 
`
    <article class="blog">
        <img class="blog-img" src="images/blog4.png">
        <time class="blog-time">July 28, 2025</time> 
        <h2 class="blog-title">Blog four</h2>
        <p class="blog-text">Being self-taught sometimes makes me feel like I’m not good enough, 
          but I’ve learned to measure myself by progress, not perfection. 
          With each project and challenge, I keep pushing forward—getting better, more confident, 
          and proving to myself that I belong in this field.
        </p>
    </article>
    <article class="blog">
        <img class="blog-img" src="images/blog5.png">
        <time class="blog-time">July 28, 2025</time> 
        <h2 class="blog-title">Blog five</h2>
        <p class="blog-text">Scrimba’s challenges taught me to slow down, think critically, 
           and solve problems step by step. 
           Its interactive, video-based format let me code alongside the lessons, 
           turning concepts into practical, hands-on skills.
        </p>
    </article>
    <article class="blog">
        <img class="blog-img" src="images/blog6.png">
        <time class="blog-time">July 28, 2025</time> 
        <h2 class="blog-title">Blog six</h2>
        <p class="blog-text">This isn’t my first attempt at learning web development, 
           but it’s the first time I’m determined to see it through. 
           I’m committed to sticking with it until the end, no matter the challenges, 
           because I know growth comes from persistence.
        </p>
    </article>
`
viewMoreBtn.addEventListener ('click', function (){
    blogsSection.insertAdjacentHTML ("beforeend", moreBlogs)   // Insert the HTML for additional blogs at the end of the blogs section
    viewMoreBtn.style.display = 'none' // hide button after loading

})
    