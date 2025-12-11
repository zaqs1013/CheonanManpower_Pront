import "./FlowCards.css";

export default function FlowCards() {
  return (
    <section className="flow-cards">

      <div className="flow-card company">
        <h3>기업 고객</h3>
        <p>즉시 투입 가능한 인력이 필요하신가요?</p>
        <button className="btn-secondary">인력 요청하기 →</button>
      </div>

      <div className="flow-card worker">
        <h3>구직자</h3>
        <p>당일·단기·장기 일자리 제공</p>
        <button className="btn-secondary blue">일자리 찾기 →</button>
      </div>

    </section>
  );
}
