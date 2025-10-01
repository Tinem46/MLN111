import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Typography, Button, Timeline, Avatar, Divider, Alert, Tag, Collapse, Progress } from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  BookOutlined,
  BulbOutlined,
  RiseOutlined,
  CrownOutlined,
  StarOutlined,
  UserOutlined,
  CalendarOutlined,
  FileTextOutlined,
  TrophyOutlined,
  TeamOutlined,
  ArrowRightOutlined,
  CheckCircleOutlined,
  GlobalOutlined,
  EnvironmentOutlined,
  SafetyOutlined,
  HeartOutlined,
  ThunderboltOutlined,
  InfoCircleOutlined,
  ExclamationCircleOutlined,
  FireOutlined,
  CloudOutlined,
  ThunderboltFilled,
  ExperimentOutlined,
  RocketOutlined,
  CompassOutlined
} from '@ant-design/icons';
import "aos/dist/aos.css";
import './index.scss';

const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;

const Home = () => {
  const navigate = useNavigate();
  const [animatedStats, setAnimatedStats] = useState({
    temperature: 0,
    people: 0,
    countries: 0
  });

  useEffect(() => {
    // Initialize AOS
    import('aos').then((AOS) => {
      AOS.default.init({
        duration: 1000,
        once: true,
        offset: 100
      });
    });

    // Animate stats on scroll
    const animateStats = () => {
      const statsSection = document.querySelector('.stats-section');
      if (statsSection) {
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setAnimatedStats({
            temperature: 1.1,
            people: 3.6,
            countries: 195
          });
        }
      }
    };

    window.addEventListener('scroll', animateStats);
    animateStats(); // Run once on mount

    return () => {
      window.removeEventListener('scroll', animateStats);
    };
  }, []);


  const glossary = [
    {
      term: "Hàng hoá công toàn cầu",
      definition: "Tài nguyên/dịch vụ không loại trừ và không cạnh tranh; ví dụ khí quyển. Cần phối hợp quốc tế để duy trì."
    },
    {
      term: "Ngoại ứng (Externality)",
      definition: "Ảnh hưởng chi phí/lợi ích phát sinh ngoài giao dịch thị trường; phát thải khí nhà kính là ngoại ứng tiêu cực."
    },
    {
      term: "Free rider (Đi xe miễn phí)",
      definition: "Tận hưởng lợi ích chung mà không chịu chi phí tương xứng; dễ xảy ra khi thiếu ràng buộc quốc tế."
    },
    {
      term: "Rò rỉ carbon (Carbon leakage)",
      definition: "Phát thải dịch chuyển từ nơi quy định nghiêm sang nơi lỏng hơn, làm tổng phát thải không giảm."
    },
    {
      term: "MRV",
      definition: "Measurement–Reporting–Verification: Đo lường – Báo cáo – Thẩm tra theo chuẩn minh bạch, độc lập."
    },
    {
      term: "Định giá carbon",
      definition: "Gắn giá với phát thải (thuế carbon; ETS – hệ thống mua bán phát thải). Mục tiêu là nội hoá chi phí môi trường."
    },
    {
      term: "CBDR-RC",
      definition: "Common but Differentiated Responsibilities and Respective Capabilities: Trách nhiệm chung nhưng khác biệt & năng lực tương ứng."
    },
    {
      term: "Công lý khí hậu (Climate justice)",
      definition: "Bảo đảm công bằng phân phối – thủ tục – công nhận trong chính sách khí hậu; không ai bị bỏ lại phía sau."
    },
    {
      term: "Loss & Damage",
      definition: "Bù đắp cho tổn thất vượt quá khả năng thích ứng; hỗ trợ các nước/cộng đồng dễ tổn thương phục hồi."
    },
    {
      term: "Just Transition (Chuyển đổi công bằng)",
      definition: "Bảo đảm người lao động/cộng đồng không bị thiệt trong quá trình chuyển đổi xanh (đào tạo lại, hỗ trợ thu nhập)."
    }
  ];


  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-background">
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1506905925346-14bda5d4c4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
              alt="Climate Change and Social Justice"
            />
            <div className="hero-overlay"></div>
          </div>
          <div className="particle-background">
            <div className="particle particle-1"></div>
            <div className="particle particle-2"></div>
            <div className="particle particle-3"></div>
            <div className="particle particle-4"></div>
            <div className="particle particle-5"></div>
            <div className="particle particle-6"></div>
          </div>
          <div className="floating-elements">
            <div className="floating-icon floating-1">
              <GlobalOutlined />
            </div>
            <div className="floating-icon floating-2">
              <TeamOutlined />
            </div>
            <div className="floating-icon floating-3">
              <EnvironmentOutlined />
            </div>
            <div className="floating-icon floating-4">
              <CrownOutlined />
            </div>
            <div className="floating-icon floating-5">
              <FireOutlined />
            </div>
            <div className="floating-icon floating-6">
              <ThunderboltFilled />
            </div>
          </div>
        </div>
        <div className="hero-content" data-aos="fade-up">
          <Title level={1} className="hero-title">
            Lý Thuyết Mối Quan Hệ Giai Cấp - Dân Tộc - Nhân Loại
          </Title>
          <Paragraph className="hero-description">
            Biến đổi khí hậu không chỉ là vấn đề môi trường mà còn là vấn đề của công lý xã hội.
            Triết học Mác-Lênin cung cấp công cụ phân tích để hiểu nguyên nhân sâu xa của sự bất công
            trong ứng phó biến đổi khí hậu và tìm giải pháp cho mối quan hệ giữa lợi ích giai cấp, dân tộc và nhân loại.
          </Paragraph>
          <div className="hero-actions">
            <Button
              type="primary"
              size="large"
              icon={<BookOutlined />}
              onClick={() => navigate('/climate-issues')}
              className="hero-button-primary"
            >
              Tìm hiểu vấn đề khí hậu
            </Button>
            <Button
              size="large"
              icon={<GlobalOutlined />}
              onClick={() => navigate('/international-examples')}
              className="hero-button-secondary"
            >
              Xem ví dụ quốc tế
            </Button>
          </div>
        </div>
      </div>

      {/* Interactive Story Section */}
      <div className="story-section">
        <div className="container">
          <div className="story-content" data-aos="fade-up">
            <Title level={2} className="story-title">
              Câu Chuyện Về Biến Đổi Khí Hậu
            </Title>
            <Paragraph className="story-intro">
              Hãy cùng khám phá câu chuyện về biến đổi khí hậu qua lăng kính triết học Mác-Lênin,
              nơi mỗi góc nhìn đều mang đến những hiểu biết sâu sắc và giải pháp thiết thực.
            </Paragraph>
          </div>

          {/* Interactive Timeline */}
          <div className="timeline-container" data-aos="fade-up" data-aos-delay="200">
            <div className="timeline-wrapper">
              <div className="timeline-line"></div>

              <div className="timeline-item" data-aos="fade-right" data-aos-delay="300">
                <div className="timeline-dot" style={{ backgroundColor: '#1976d2' }}></div>
                <div className="timeline-content">
                  <Card className="timeline-card">
                    <div className="timeline-header">
                      <GlobalOutlined style={{ fontSize: '32px', color: '#1976d2' }} />
                      <Title level={4}>Khởi Đầu</Title>
                    </div>
                    <Paragraph>
                      <strong>Ai gây ra biến đổi khí hậu? Ai phải gánh chịu hậu quả?</strong> -
                      Phân tích vấn đề khí hậu từ góc độ Mác-Lênin về mối quan hệ giai cấp - dân tộc - nhân loại 
                      để hiểu rõ nguyên nhân sâu xa và sự bất công trong ứng phó khí hậu.
                    </Paragraph>
                    <Button
                      type="primary"
                      onClick={() => navigate('/climate-issues')}
                      style={{ backgroundColor: '#1976d2' }}
                    >
                      Khám phá vấn đề
                    </Button>
                  </Card>
                </div>
              </div>

              <div className="timeline-item" data-aos="fade-left" data-aos-delay="400">
                <div className="timeline-dot" style={{ backgroundColor: '#42a5f5' }}></div>
                <div className="timeline-content">
                  <Card className="timeline-card">
                    <div className="timeline-header">
                      <TeamOutlined style={{ fontSize: '32px', color: '#42a5f5' }} />
                      <Title level={4}>Ba Góc Nhìn</Title>
                    </div>
                    <Paragraph>
                      <strong>Giai cấp - Dân tộc - Nhân loại</strong> -
                      Ba cấp độ phân tích giúp chúng ta hiểu rõ nguyên nhân sâu xa
                      và tìm ra giải pháp toàn diện cho vấn đề khí hậu.
                    </Paragraph>
                    <div className="perspective-buttons">
                      <Button
                        size="small"
                        onClick={() => navigate('/solutions')}
                        style={{ backgroundColor: '#9c27b0', borderColor: '#9c27b0', color: 'white' }}
                      >
                        Giai cấp
                      </Button>
                      <Button
                        size="small"
                        onClick={() => navigate('/international-examples')}
                        style={{ backgroundColor: '#f44336', borderColor: '#f44336', color: 'white' }}
                      >
                        Dân tộc
                      </Button>
                      <Button
                        size="small"
                        onClick={() => navigate('/vietnam-connection')}
                        style={{ backgroundColor: '#e91e63', borderColor: '#e91e63', color: 'white' }}
                      >
                        Nhân loại
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>

              <div className="timeline-item" data-aos="fade-right" data-aos-delay="500">
                <div className="timeline-dot" style={{ backgroundColor: '#4caf50' }}></div>
                <div className="timeline-content">
                  <Card className="timeline-card">
                    <div className="timeline-header">
                      <EnvironmentOutlined style={{ fontSize: '32px', color: '#4caf50' }} />
                      <Title level={4}>Hành Động</Title>
                    </div>
                    <Paragraph>
                      <strong>Từ lý thuyết đến thực tiễn</strong> -
                      Các ví dụ quốc tế và giải pháp cụ thể cho Việt Nam,
                      chứng minh rằng chúng ta có thể thay đổi tương lai.
                    </Paragraph>
                    <Button
                      type="primary"
                      onClick={() => navigate('/solutions')}
                      style={{ backgroundColor: '#4caf50' }}
                    >
                      Xem giải pháp
                    </Button>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Stats Section */}
      <div className="stats-section">
        <div className="container">
          <Title level={2} className="stats-title" data-aos="fade-up">
            Tác Động Thực Tế
          </Title>
          <Row gutter={[32, 32]}>
            <Col xs={24} md={8} data-aos="zoom-in" data-aos-delay="200">
              <Card className="stat-card">
                <div className="stat-image">
                  <img
                    src="https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    alt="Temperature Rise"
                  />
                  <div className="stat-image-overlay">
                    <FireOutlined />
                  </div>
                </div>
                <div className="stat-content">
                  <div className="stat-icon">
                    <EnvironmentOutlined />
                  </div>
                  <div className="stat-number">{animatedStats.temperature}°C</div>
                  <div className="stat-label">Nhiệt độ tăng</div>
                  <div className="stat-description">
                    Nhiệt độ trung bình toàn cầu đã tăng 1.1°C kể từ thời kỳ tiền công nghiệp
                  </div>
                  <Progress
                    percent={Math.min((animatedStats.temperature / 1.5) * 100, 100)}
                    strokeColor="#ff6b6b"
                    trailColor="#ffe0e0"
                    showInfo={false}
                    className="stat-progress"
                  />
                </div>
              </Card>
            </Col>
            <Col xs={24} md={8} data-aos="zoom-in" data-aos-delay="300">
              <Card className="stat-card">
                <div className="stat-image">
                  <img
                    src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    alt="People Affected"
                  />
                  <div className="stat-image-overlay">
                    <TeamOutlined />
                  </div>
                </div>
                <div className="stat-content">
                  <div className="stat-icon">
                    <TeamOutlined />
                  </div>
                  <div className="stat-number">{animatedStats.people}B</div>
                  <div className="stat-label">Người bị ảnh hưởng</div>
                  <div className="stat-description">
                    Số người trên thế giới đang chịu tác động trực tiếp của biến đổi khí hậu
                  </div>
                  <Progress
                    percent={Math.min((animatedStats.people / 4) * 100, 100)}
                    strokeColor="#4caf50"
                    trailColor="#e8f5e8"
                    showInfo={false}
                    className="stat-progress"
                  />
                </div>
              </Card>
            </Col>
            <Col xs={24} md={8} data-aos="zoom-in" data-aos-delay="400">
              <Card className="stat-card">
                <div className="stat-image">
                  <img
                    src="https://media.vov.vn/sites/default/files/styles/large/public/2025-09/flags-visual.png"
                    alt="Countries Committed"
                  />
                  <div className="stat-image-overlay">
                    <GlobalOutlined />
                  </div>
                </div>
                <div className="stat-content">
                  <div className="stat-icon">
                    <GlobalOutlined />
                  </div>
                  <div className="stat-number">{animatedStats.countries}</div>
                  <div className="stat-label">Quốc gia cam kết</div>
                  <div className="stat-description">
                    Các nước đã ký Thỏa thuận Paris để chung tay giải quyết vấn đề
                  </div>
                  <Progress
                    percent={Math.min((animatedStats.countries / 200) * 100, 100)}
                    strokeColor="#2196f3"
                    trailColor="#e3f2fd"
                    showInfo={false}
                    className="stat-progress"
                  />
                </div>
              </Card>
            </Col>
          </Row>
        </div>
      </div>

      {/* Interactive Relationship Section */}
      <div className="relationship-section">
        <div className="container">
          <div className="relationship-content" data-aos="fade-up">
            <Title level={2} className="relationship-title">
              Mối Quan Hệ Giai Cấp - Dân Tộc - Nhân Loại
            </Title>
            <Paragraph className="relationship-intro">
              Khám phá mối quan hệ phức tạp giữa ba cấp độ phân tích trong bối cảnh biến đổi khí hậu,
              từ góc nhìn triết học Mác-Lênin.
            </Paragraph>
          </div>

          <div className="relationship-diagram" data-aos="fade-up" data-aos-delay="200">
            <div className="relationship-center">
             
            </div>

            <div className="relationship-nodes">
              <div className="node node-1" data-aos="fade-right" data-aos-delay="300">
                <div className="node-content">
                  <div className="node-icon">
                    <TeamOutlined />
                  </div>
                  <Title level={4}>Giai Cấp</Title>
                  <Paragraph>
                    Phân tích mối quan hệ giữa các giai cấp trong xã hội,
                    sự bất công trong việc gánh chịu hậu quả biến đổi khí hậu.
                  </Paragraph>
                  <Button
                    type="primary"
                    onClick={() => navigate('/solutions')}
                    className="node-button"
                  >
                    Tìm hiểu
                  </Button>
                </div>
              </div>

              <div className="node node-2" data-aos="fade-left" data-aos-delay="400">
                <div className="node-content">
                  <div className="node-icon">
                    <GlobalOutlined />
                  </div>
                  <Title level={4}>Dân Tộc</Title>
                  <Paragraph>
                    Xem xét vai trò của các quốc gia, dân tộc trong việc
                    ứng phó với biến đổi khí hậu và hợp tác quốc tế.
                  </Paragraph>
                  <Button
                    type="primary"
                    onClick={() => navigate('/international-examples')}
                    className="node-button"
                  >
                    Tìm hiểu
                  </Button>
                </div>
              </div>

              <div className="node node-3" data-aos="fade-up" data-aos-delay="500">
                <div className="node-content">
                  <div className="node-icon">
                    <HeartOutlined />
                  </div>
                  <Title level={4}>Nhân Loại</Title>
                  <Paragraph>
                    Tầm nhìn toàn cầu về trách nhiệm chung của nhân loại
                    trong việc bảo vệ môi trường và phát triển bền vững.
                  </Paragraph>
                  <Button
                    type="primary"
                    onClick={() => navigate('/vietnam-connection')}
                    className="node-button"
                  >
                    Tìm hiểu
                  </Button>
                </div>
              </div>
            </div>

            <div className="connection-lines">
              <div className="line line-1"></div>
              <div className="line line-2"></div>
              <div className="line line-3"></div>
            </div>
          </div>
        </div>
      </div>

     

      {/* Glossary Section */}
      <div className="glossary-section">
        <div className="container">
          <Card title="Thuật ngữ & Giải thích" className="glossary-card">
            <Collapse>
              {glossary.map((item, index) => (
                <Panel header={item.term} key={index}>
                  <Paragraph>{item.definition}</Paragraph>
                </Panel>
              ))}
            </Collapse>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section">
        <div className="container">
          <Card className="cta-card">
            <div className="cta-content">
              <Title level={2}>BÀN LUẬN CHI TIẾT</Title>

              <div className="cta-buttons">
                <Button
                  type="primary"
                  size="large"
                  icon={<BookOutlined />}
                  onClick={() => navigate('/climate-analysis')}
                >
                  Xem phân tích chuyên sâu
                </Button>
                <Button
                  size="large"
                  icon={<GlobalOutlined />}
                  onClick={() => navigate('/about')}
                >
                  Tìm hiểu thêm
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Home;
