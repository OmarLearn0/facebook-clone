import "./profile.css";
export default function Profile( library) {
  return (
    <div className="profile">
      <div className="profileRight">
        <div className="profileRightTop">
          <div className="profileCover">
            <img className="profileCoverImg" src="assets/post/3.jpeg" alt="" />
            <img className="profileUserImg" src="assets/person/7.jpeg" alt="" />
          </div>
          <div className="profileInfo">
            <h4 className="profileInfoName">Omar</h4>
            <span className="profileInfoDesc">Hello my friends!</span>
          </div>
        </div>
        <div className="profileRightBottom"> /* ??? ???? ????????? */ </div>
      </div>
    </div>
  );
}
