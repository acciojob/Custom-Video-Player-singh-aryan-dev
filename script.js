/* Edit this file */
const player = document.querySelector('.player');
const video = player.querySelector('.viewer');
const progress = player.querySelector('.progress');
const progressBar = player.querySelector('.progress__filled');
const toggle = player.querySelector('.toggle');
const skipButtons = player.querySelectorAll('[data-skip]');
const ranges = player.querySelectorAll('.player__slider');
toggle.addEventListener("click", () => {
  if (video.paused) {
    video.play()
  } else {
    video.pause()
  }
	
});
video.addEventListener("play", () => {
  toggle.textContent = "❚ ❚";
});

video.addEventListener("pause", () => {
  toggle.textContent = "►";
});

video.addEventListener('timeupdate', ()=>{
	let currentTime=video.currentTime;
	let duration=video.duration;
	 if (!duration || !isFinite(duration)) {
    return;
  }
	let percentage=(currentTime/duration)*100;
	progressBar.style.flexBasis=`${percentage}%`
});
ranges.forEach((range)=>{
	range.addEventListener("change",()=>{
		video[range.name]=range.value;
	})
})
skipButtons.forEach((skipButton)=>{
	skipButton.addEventListener("click",()=>{
		let skipTime=Number(skipButton.dataset.skip);
		video.currentTime=Math.max(0,Math.min(video.duration,video.currentTime+skipTime))
	})
})