import "./index.scss";
import { useNavigate } from "react-router-dom";


const Header = () => {
  const navigate = useNavigate();





  return (
    <>
      <div className="site-hero">
        <div className="site-hero__inner">
          <div className="brand">
            <span className="brand__tagline">CÔNG LÝ KHÍ HẬU VÀ TRIẾT HỌC MÁC - LÊNIN</span>
            <div
              style={{
                borderBottom: "#555 solid 1px",
                margin: "6px 0 32px",
                width: "1200px",
              }}
            ></div>
            <h1 onClick={() => navigate("/")} className="brand__title">
              BIẾN ĐỔI KHÍ HẬU VÀ CÔNG LÝ XÃ HỘI
            </h1>
          </div>
        </div>
      </div>

      <header className="header">
        {/* <div className="header__logo" onClick={() => navigate("/")}>
          <img
            src="https://play-lh.googleusercontent.com/CiViLLdxeQXbMm58leR2-H_HR4JS9mq6_73Pg6EqtGq1bcKX_R2iaTOqkavlBtxzbyY"
            alt="logo"
          />
        </div> */}

        <nav className="header__nav">
          <div className="header__nav-center">
            <ul>
              
              <li onClick={() => navigate("/climate-issues")}>VẤN ĐỀ KHÍ HẬU</li>
              <li onClick={() => navigate("/international-examples")}>VÍ DỤ QUỐC TẾ</li>
              <li onClick={() => navigate("/solutions")}>GIẢI PHÁP TỪNG GÓC ĐỘ</li>
              <li onClick={() => navigate("/vietnam-connection")}>LIÊN HỆ VIỆT NAM</li>
              {/* <li onClick={() => navigate("/about")}>VỀ CHÚNG TÔI</li> */}
              <li className="philosophy-court-item">
                <a
                  href="https://mln111-5.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  PHIÊN TÒA TRIẾT HỌC
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
