import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">

      <div className="E-layout">

        {/* 왼쪽 전체 */}
        <div className="left-area">

          <div className="left-main-card card-box">
            <h3>천안 전지역 인력 공급</h3>

            <div className="category-grid">
              <div className="cat-item">
                <img src="https://img.icons8.com/color/96/robot-2.png" alt="" />
                <span>현장 인력</span>
              </div>
              <div className="cat-item">
                <img src="https://img.icons8.com/color/96/robot-2.png" alt="" />
                <span>기술 인력</span>
              </div>
              <div className="cat-item">
                <img src="https://img.icons8.com/color/96/delivery.png" alt="" />
                <span>물류 인력</span>
              </div>
            </div>
          </div>

          <div className="phone-box card-box">
            <h4>천안인력종합개발 대표번호</h4>
            <p className="phone-number">📞 010-0000-0000</p>
          </div>

        </div>

        {/* 오른쪽 전체 */}
        <div className="right-area">

          <div className="right-top">
            <h3>구인자</h3>
            <p>기업/현장에서 빠르게 인력을 투입하고 싶을 때</p>
            <button className="btn-orange">앱으로 시작하기 →</button>
            <button className="btn-orange-outline">바로 인력 오더 →</button>
          </div>

          <div className="right-bottom">
            <h3>구직자</h3>
            <p>새벽 시장 안 가고 앱으로 일자리를 구할 때</p>
            <button className="btn-blue">앱으로 시작하기 →</button>
          </div>

        </div>

      </div>

    </div>
  );
}
