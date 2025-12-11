import "./Header.css";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">

        <div className="header-left">
          <div className="logo">천안인력종합개발</div>
          <div className="header-phone">📞 010-2626-9267</div>
        </div>

        <nav className="nav">
          <ul>
            <li><a href="/">홈</a></li>
            <li><a href="/services">서비스</a></li>
            <li><a href="/recruit">구인·구직</a></li>
            <li><a href="/contact">문의</a></li>
          </ul>
        </nav>

      </div>
    </header>
  );
}
