import React from 'react';
import { Card, Row, Col, Typography, Timeline, Avatar, Statistic, Divider } from 'antd';
import {
    BookOutlined,
    TeamOutlined,
    TrophyOutlined,
    GlobalOutlined,
    UserOutlined,
    CalendarOutlined,
    EnvironmentOutlined,
    HistoryOutlined,
    BulbOutlined,
    RiseOutlined,
    CrownOutlined
} from '@ant-design/icons';
import './index.scss';

const { Title, Paragraph, Text } = Typography;

const ClimateIssues = () => {
    const climateIssues = [
        {
            title: "Nhiệt độ Trái đất tăng",
            description: "Nhiệt độ trung bình toàn cầu đã tăng khoảng 1.1°C kể từ thời kỳ tiền công nghiệp, chủ yếu do hoạt động của con người gây ra hiện tượng nóng lên toàn cầu nghiêm trọng.",
            impact: "Gây ra các hiện tượng thời tiết cực đoan, băng tan, mực nước biển dâng cao",
            image: "/images/climate-issues/global-warning.jpg"
        },
        {
            title: "Phát thải khí nhà kính",
            description: "Nồng độ CO2 trong khí quyển đã tăng từ 280 ppm (thời kỳ tiền công nghiệp) lên hơn 420 ppm hiện tại, tạo ra hiệu ứng nhà kính nguy hiểm.",
            impact: "Gây hiệu ứng nhà kính, làm Trái đất nóng lên",
            image: "/images/climate-issues/greenhouse.jpg"
        },
        {
            title: "Mất đa dạng sinh học",
            description: "Tốc độ tuyệt chủng của các loài động vật đang nhanh gấp 100-1000 lần so với tỷ lệ tự nhiên, đe dọa sự cân bằng của hệ sinh thái.",
            impact: "Phá vỡ cân bằng sinh thái, ảnh hưởng đến chuỗi thức ăn",
            image: "/images/climate-issues/dadang.jpg"
        },
        {
            title: "Ô nhiễm môi trường",
            description: "Rác thải nhựa, hóa chất độc hại, và các chất ô nhiễm khác đang làm suy thoái môi trường một cách nghiêm trọng và không thể phục hồi.",
            impact: "Ảnh hưởng đến sức khỏe con người và hệ sinh thái",
            image: "/images/climate-issues/evironmeny.jpg"
        }
    ];

    const marxLeninAnalysis = [
        {
            title: "Phân tích từ góc độ giai cấp",
            description: "Các nước phát triển và tập đoàn tư bản lớn là nguyên nhân chính gây ra biến đổi khí hậu, nhưng gánh nặng lại đè lên vai người nghèo và các nước đang phát triển.",
            features: ["Bất công trong phát thải", "Chuyển gánh nặng môi trường", "Lợi nhuận tư bản vs môi trường"]
        },
        {
            title: "Phân tích từ góc độ dân tộc",
            description: "Các nước đế quốc đã khai thác tài nguyên của các nước thuộc địa và đang phát triển, gây ra ô nhiễm môi trường nghiêm trọng.",
            features: ["Chủ nghĩa đế quốc sinh thái", "Khai thác tài nguyên không bền vững", "Bất công môi trường giữa các dân tộc"]
        },
        {
            title: "Phân tích từ góc độ nhân loại",
            description: "Biến đổi khí hậu là vấn đề toàn cầu, đòi hỏi sự đoàn kết và hợp tác của toàn nhân loại để giải quyết.",
            features: ["Trách nhiệm chung của nhân loại", "Đoàn kết quốc tế", "Phát triển bền vững toàn cầu"]
        }
    ];

    return (
        <div className="climate-issues-page">
            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-background">
                    <div className="hero-image">
                        <img
                            src="https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                            alt="Climate Issues Background"
                        />
                        <div className="hero-overlay"></div>
                    </div>
                    <div className="particle-container">
                        <div className="particle particle-1"></div>
                        <div className="particle particle-2"></div>
                        <div className="particle particle-3"></div>
                        <div className="particle particle-4"></div>
                        <div className="particle particle-5"></div>
                    </div>
                </div>
                <div className="hero-content" data-aos="fade-up">
                    <Title level={1} className="hero-title">
                        Vấn đề Khí hậu và Môi trường
                    </Title>
                    <Paragraph className="hero-description">
                        Biến đổi khí hậu là một trong những thách thức lớn nhất của thời đại chúng ta.
                        Từ góc độ triết học Mác-Lênin, chúng ta cần phân tích nguyên nhân sâu xa của vấn đề này
                        và tìm giải pháp căn bản dựa trên mối quan hệ giữa giai cấp, dân tộc và nhân loại.
                    </Paragraph>
                </div>
            </div>

            {/* Climate Issues Section */}
            <div className="climate-issues-section">
                <Title level={2} className="section-title">Các vấn đề khí hậu chính</Title>
                <Paragraph className="section-intro">
                    Biến đổi khí hậu biểu hiện qua nhiều hình thức khác nhau, tất cả đều có tác động
                    nghiêm trọng đến cuộc sống con người và hệ sinh thái.
                </Paragraph>

                <Row gutter={[60, 30]}>
                    {climateIssues.map((issue, index) => (
                        <Col xs={24} md={12} key={index}>
                            <Card className="issue-card" hoverable>
                                <div className="card-image">
                                    <img src={issue.image} alt={issue.title} />
                                    <div className="image-overlay"></div>
                                </div>
                                <div className="card-content">
                                    <Title level={3} className="card-title">{issue.title}</Title>
                                    <Paragraph className="card-description">{issue.description}</Paragraph>
                                    <Divider />
                                    <div className="impact-section">
                                        <Text strong className="impact-label">Tác động: </Text>
                                        <Text className="impact-text">{issue.impact}</Text>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Marx-Lenin Analysis Section */}
            <div className="marx-lenin-analysis-section">
                <Title level={2} className="section-title">Phân tích từ góc độ Triết học Mác-Lênin</Title>
                <Paragraph className="section-intro">
                    Triết học Mác-Lênin cung cấp công cụ phân tích mạnh mẽ để hiểu nguyên nhân sâu xa
                    của các vấn đề khí hậu và môi trường, từ đó tìm ra giải pháp căn bản.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {marxLeninAnalysis.map((analysis, index) => (
                        <Col xs={24} md={8} key={index}>
                            <Card className="analysis-card" hoverable>
                                <Title level={3}>{analysis.title}</Title>
                                <Paragraph>{analysis.description}</Paragraph>
                                <Divider />
                                <div className="features-list">
                                    <Title level={5}>Các khía cạnh chính:</Title>
                                    <ul>
                                        {analysis.features.map((feature, idx) => (
                                            <li key={idx}>
                                                <Text>{feature}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Call to Action Section */}
            {/* <div className="cta-section">
                <Card className="cta-card">
                    <Title level={2}>Hành động ngay bây giờ</Title>
                    <Paragraph>
                        Vấn đề khí hậu không thể chờ đợi. Chúng ta cần hành động ngay bây giờ để bảo vệ
                        môi trường và xây dựng một tương lai bền vững cho các thế hệ mai sau.
                    </Paragraph>
                    <div className="cta-actions">
                        <button className="btn-primary">Tìm hiểu thêm</button>
                        <button className="btn-secondary">Tham gia hành động</button>
                    </div>
                </Card>
            </div> */}
        </div>
    );
};

export default ClimateIssues;
