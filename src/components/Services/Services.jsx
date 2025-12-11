import "./Services.css";

export default function Services() {
  return (
    <section className="combined-content service-block">
      <h2>주요 인력 서비스</h2>

      <div className="service-grid">

        <div className="service-item">
          <img src="https://img.icons8.com/color/96/worker.png" alt="" />
          <h4>현장 인력</h4>
          <p>건설, 설치, 현장 업무 지원</p>
        </div>

        <div className="service-item">
          <img src="https://img.icons8.com/color/96/robot-2.png" alt="" />
          <h4>기술 인력</h4>
          <p>전문 기술자 및 설비 운영</p>
        </div>

        <div className="service-item">
          <img src="https://img.icons8.com/color/96/delivery.png" alt="" />
          <h4>물류 · 배송</h4>
          <p>운송·포장·배송 전반 업무</p>
        </div>

      </div>
    </section>
  );
}
