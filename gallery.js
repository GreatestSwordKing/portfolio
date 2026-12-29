const viewer = document.querySelector("dialog")
const gallery = document.querySelector("#gallery")
const filters = document.querySelector("#filters")
function slider(container, items) {
  const photo = container.querySelector("img")
  const counter = container.querySelector(".count")
  let index = 0
  function show(i) {
    index = (i + items.length) % items.length
    const [file,title,category,clip] = items[index]
    container.dataset.category = category
    const video = container.querySelector("video")
    if(video){
      video.pause()
      video.hidden = !clip
      photo.hidden = !!clip
      if(clip){
        video.poster = "images/"+file
        video.src = "videos/"+clip
        video.play().catch(()=>{})
      }
    }
    photo.src = "images/" + file
    photo.alt = title
    container.querySelector("strong").textContent = title + "   /   " + category
    if (counter) counter.textContent = String(index+1).padStart(2,"0") + "  —  " + String(items.length).padStart(2,"0")
  }
  const [prev,next] = container.querySelectorAll(".controls button")
  prev.onclick = () => show(index-1)
  next.onclick = () => show(index+1)
  container.onkeydown = e => {
    if(e.target.tagName==="VIDEO") return
    if(e.key==="ArrowLeft") prev.click()
    if(e.key==="ArrowRight") next.click()
  }
  return show
}
slider(document.querySelector(".hero"),featured.map(f=>projects.find(p=>p[0]===f)))(0)
viewer.querySelector(".close").onclick = () => viewer.close()
viewer.onclose = () => viewer.querySelector("video").pause()
viewer.onclick = e => { if(e.target===viewer) viewer.close() }
function render(category) {
  for(const button of filters.children) button.setAttribute("aria-pressed",button.textContent===category)
  const items = projects.filter(p=>category==="All" || p[2]===category)
  const show = slider(viewer,items)
  gallery.replaceChildren()
  items.forEach(([file,title,type],i)=>{
    const card = document.createElement("button")
    const image = new Image()
    image.loading="lazy"
    image.alt=""
    image.src="images/"+file
    const caption=document.createElement("small")
    caption.textContent=type
    card.dataset.category=type
    card.append(image,title,caption)
    card.onclick=()=>{show(i);viewer.showModal()}
    gallery.append(card)
  })
}
for(const category of new Set(["All",...projects.map(p=>p[2])])){
  const button=document.createElement("button")
  button.textContent=category
  button.onclick=()=>render(category)
  filters.append(button)
}
render("All")
viewer.oncancel = () => viewer.querySelector("video").pause()
