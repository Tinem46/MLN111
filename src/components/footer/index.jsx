import React from "react";
import "./index.scss";

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footerContent">
          <div className="footerColumns">
            {/* Cột 1: Các chuyên đề triết học */}
            <div className="footerColumn">
              <h3 className="columnTitle">CÁC CHUYÊN ĐỀ TRIẾT HỌC</h3>
              <ul className="columnList">
                <li className="columnItem">
                  Chủ nghĩa duy vật biện chứng
                </li>
                <li className="columnItem">
                  Chủ nghĩa duy vật lịch sử
                </li>
                <li className="columnItem">
                  Kinh tế chính trị Mác - Lênin
                </li>
                <li className="columnItem">Chủ nghĩa xã hội khoa học</li>
                <li className="columnItem">
                  Triết học phương Đông và phương Tây
                </li>
              </ul>
            </div>

            {/* Cột 2: Tài liệu học tập */}
            <div className="footerColumn">
              <h3 className="columnTitle">TÀI LIỆU HỌC TẬP</h3>
              <ul className="columnList">
                <li className="columnItem">Giáo trình triết học Mác - Lênin</li>
                <li className="columnItem">Bài giảng video</li>
                <li className="columnItem">Tài liệu tham khảo</li>
                <li className="columnItem">
                  Câu hỏi và bài tập
                </li>
                <li className="columnItem">Đề thi mẫu</li>
                <li className="columnItem">Hướng dẫn học tập</li>
                <li className="columnItem">Thư viện số</li>
              </ul>
            </div>

            {/* Cột 3: Thông tin liên hệ */}
            <div className="footerColumn">
              <h3 className="columnTitle">THÔNG TIN LIÊN HỆ</h3>
              <ul className="columnList">
                <li className="columnItem">TRUNG TÂM TRIẾT HỌC MÁC - LÊNIN</li>
                <li className="columnItem">Hotline: 1900 1234 (8h - 17h)</li>
                <li className="columnItem">Thành lập: 2024</li>
                <li className="columnItem">Email hỗ trợ: support@marxlenin.edu.vn</li>
                <li className="columnItem">Website: marxlenin.edu.vn</li>
                <li className="columnItem">Liên hệ hợp tác: partner@marxlenin.edu.vn</li>
              </ul>
            </div>

            {/* Cột 4: Kết nối học tập */}
            <div className="footerColumn socialIcons">
              <h3 className="columnTitle">KẾT NỐI HỌC TẬP</h3>
              <div className="socialIconsRow">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                  alt="Facebook"
                />
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733558.png"
                  alt="Instagram"
                />
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
                  alt="YouTube"
                />
              </div>
              <div className="studyInfo">
                <p>Tham gia cộng đồng học tập</p>
                <p>Chia sẻ kiến thức triết học</p>
              </div>
            </div>
          </div>
        </div>

        <div className="copyright">
          <span className="copyrightIcon">&copy;</span>
          <span className="copyrightText">
            Copyright 2024. Trung tâm Triết học Mác - Lênin. Tất cả quyền được bảo lưu.
          </span>
        </div>
      </footer>
    </>
  );
};

export default Footer;
