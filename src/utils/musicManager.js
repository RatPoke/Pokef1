class MusicManager {
  constructor(){
    this.key = "pokef1_music";
    const raw = JSON.parse(localStorage.getItem(this.key) || "{}");
    this.enabled = raw.enabled ?? true;
    this.index = raw.index ?? 0;
    this.playlist = raw.playlist ?? ["/music/track1.mp3", "/music/track2.mp3"];
    this.audio = new Audio();
    this.audio.loop = false;
    this.audio.addEventListener("ended", ()=> this.next());
    this._initSrc();
  }

  _initSrc(){
    if(this.playlist.length) this.audio.src = this.playlist[this.index];
  }

  persist(){
    localStorage.setItem(this.key, JSON.stringify({
      enabled: this.enabled,
      index: this.index,
      playlist: this.playlist
    }));
  }

  async tryStart(){
    if(!this.enabled) return;
    this._initSrc();
    try {
      await this.audio.play();
      this.persist();
    } catch(e){
      console.warn("Autoplay blocked. Require user gesture to start music.");
    }
  }

  toggleEnabled(){
    this.enabled = !this.enabled;
    if(this.enabled) this.tryStart();
    else this.audio.pause();
    this.persist();
  }

  next(){
    this.index = (this.index + 1) % this.playlist.length;
    this.audio.src = this.playlist[this.index];
    if(this.enabled) this.audio.play().catch(()=>{});
    this.persist();
  }

  prev(){
    this.index = (this.index - 1 + this.playlist.length) % this.playlist.length;
    this.audio.src = this.playlist[this.index];
    if(this.enabled) this.audio.play().catch(()=>{});
    this.persist();
  }

  setPlaylist(list){
    this.playlist = list;
    this.index = 0;
    this._initSrc();
    this.persist();
  }
}

export default new MusicManager();
