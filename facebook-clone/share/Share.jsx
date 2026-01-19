export default function Share( library) {
  return (
    <div className="share">
      <div className="shareWrapper">
        <div className="shareTop">
          <img className="shareProfileImg" src="/assets/person/1.jpeg" alt="" />
          <input placeholder="What's on your mind Omar?" className="shareInput" />
        </div>
        <hr className="shareHr" />
        <div className="shareBottom">
          <div className="shareOptions">
            <div className="shareOption"><span className="shareOptionText">Photo or Video</span></div>
            <div className="shareOption"><span className="shareOptionText">Tag Friends</span></div>
          </div>
          <button className="shareButton">Share</button>
        </div>
      </div>
    </div>
  );
}
