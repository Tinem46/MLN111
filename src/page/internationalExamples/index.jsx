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
    CrownOutlined,
    HeartOutlined
} from '@ant-design/icons';
import './index.scss';

const { Title, Paragraph, Text } = Typography;

const InternationalExamples = () => {
    // Function to get country-specific images
    const getCountryImage = (country) => {
        const imageMap = {
            "Châu Âu": "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "Trung Quốc": "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "Costa Rica": "https://traveladvo.com/wp-content/uploads/2020/04/Costa-Rica-Capital-Everything-About-San-Jose.jpg",
            "Việt Nam": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        };
        return imageMap[country] || "https://images.unsplash.com/photo-1506905925346-14bda5d4c4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
    };

    // Function to get analysis-specific images
    const getAnalysisImage = (title) => {
        const imageMap = {
            "Phân tích từ góc độ giai cấp": "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "Phân tích từ góc độ dân tộc": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "Phân tích từ góc độ nhân loại": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        };
        return imageMap[title] || "https://images.unsplash.com/photo-1506905925346-14bda5d4c4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
    };

    // Function to get analysis-specific icons
    const getAnalysisIcon = (title) => {
        const iconMap = {
            "Phân tích từ góc độ giai cấp": <TeamOutlined />,
            "Phân tích từ góc độ dân tộc": <GlobalOutlined />,
            "Phân tích từ góc độ nhân loại": <HeartOutlined />
        };
        return iconMap[title] || <BulbOutlined />;
    };

    const internationalExamples = [
        {
            country: "Châu Âu",
            title: "Thỏa thuận Xanh Châu Âu (European Green Deal)",
            description: "Kế hoạch toàn diện của EU để trở thành lục địa trung hòa carbon vào năm 2050, với đầu tư 1.000 tỷ euro.",
            achievements: [
                "Giảm 55% phát thải khí nhà kính vào 2030",
                "Tăng tỷ lệ năng lượng tái tạo lên 40%",
                "Cải thiện hiệu quả năng lượng 32.5%"
            ],
            challenges: [
                "Chi phí chuyển đổi cao",
                "Sự chênh lệch giữa các nước thành viên",
                "Phản đối từ một số ngành công nghiệp"
            ],
            icon: <GlobalOutlined />
        },
        {
            country: "Trung Quốc",
            title: "Cam kết trung hòa carbon 2060",
            description: "Trung Quốc cam kết đạt mức phát thải ròng bằng 0 vào năm 2060, với đỉnh phát thải vào năm 2030.",
            achievements: [
                "Là nước sản xuất năng lượng tái tạo lớn nhất thế giới",
                "Đầu tư 360 tỷ USD vào năng lượng sạch (2016-2020)",
                "Xây dựng hệ thống giao thông công cộng điện khí hóa"
            ],
            challenges: [
                "Vẫn phụ thuộc vào than đá (60% năng lượng)",
                "Tốc độ phát triển kinh tế cao",
                "Cần chuyển đổi cơ cấu kinh tế"
            ],
            icon: <RiseOutlined />
        },
        {
            country: "Costa Rica",
            title: "Mô hình phát triển bền vững",
            description: "Costa Rica đã đạt 99% năng lượng từ nguồn tái tạo và cam kết trung hòa carbon vào năm 2021.",
            achievements: [
                "99% năng lượng từ nguồn tái tạo",
                "Tăng diện tích rừng từ 26% lên 52%",
                "Thuế carbon từ năm 1997"
            ],
            challenges: [
                "Quy mô nhỏ, khó nhân rộng",
                "Phụ thuộc vào du lịch sinh thái",
                "Cần đầu tư lớn cho giao thông điện"
            ],
            icon: <TrophyOutlined />
        },
        {
            country: "Việt Nam",
            title: "Chuyển đổi năng lượng bền vững",
            description: "Việt Nam cam kết đạt mức phát thải ròng bằng 0 vào năm 2050 và tăng cường sử dụng năng lượng tái tạo.",
            achievements: [
                "Đứng đầu Đông Nam Á về năng lượng mặt trời",
                "20GW điện mặt trời được lắp đặt năm 2020",
                "Đầu tư 128.3 nghìn tỷ cho năng lượng tái tạo"
            ],
            challenges: [
                "Cần nâng cấp lưới điện quốc gia",
                "Phụ thuộc vào nhiệt điện than",
                "Thiếu nguồn vốn đầu tư xanh"
            ],
            icon: <CrownOutlined />
        }
    ];

    const marxLeninAnalysis = [
        {
            title: "Phân tích từ góc độ giai cấp",
            description: "Các nước phát triển có khả năng đầu tư lớn vào công nghệ xanh, trong khi các nước nghèo phải gánh chịu hậu quả của biến đổi khí hậu.",
            examples: [
                "EU đầu tư 1.000 tỷ euro cho Green Deal",
                "Châu Phi chỉ nhận được 2% tài chính khí hậu",
                "Các tập đoàn đa quốc gia chuyển gánh nặng môi trường"
            ]
        },
        {
            title: "Phân tích từ góc độ dân tộc",
            description: "Các nước đế quốc cũ vẫn đang khai thác tài nguyên của các nước đang phát triển, gây ra ô nhiễm môi trường.",
            examples: [
                "Trung Quốc đầu tư than đá ở châu Phi",
                "Các nước phát triển xuất khẩu rác thải",
                "Bất công trong chia sẻ công nghệ xanh"
            ]
        },
        {
            title: "Phân tích từ góc độ nhân loại",
            description: "Biến đổi khí hậu đòi hỏi sự hợp tác toàn cầu, nhưng vẫn còn nhiều mâu thuẫn về lợi ích giữa các quốc gia.",
            examples: [
                "Thỏa thuận Paris 2015",
                "Xung đột về trách nhiệm lịch sử",
                "Cần đoàn kết quốc tế mạnh mẽ hơn"
            ]
        }
    ];

    return (
        <div className="international-examples-page">
            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-background">
                    <div className="hero-image">
                        <img
                            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                            alt="International Examples Background"
                        />
                        <div className="hero-overlay"></div>
                    </div>
                    <div className="world-map-container">
                        <div className="world-map">
                            <div className="country-marker marker-1" data-country="EU">
                                <div className="marker-dot"></div>
                                <div className="marker-label">EU</div>
                            </div>
                            <div className="country-marker marker-2" data-country="China">
                                <div className="marker-dot"></div>
                                <div className="marker-label">China</div>
                            </div>
                            <div className="country-marker marker-3" data-country="Costa Rica">
                                <div className="marker-dot"></div>
                                <div className="marker-label">Costa Rica</div>
                            </div>
                            <div className="country-marker marker-4" data-country="Denmark">
                                <div className="marker-dot"></div>
                                <div className="marker-label">Denmark</div>
                            </div>
                            <div className="country-marker marker-5" data-country="Vietnam">
                                <div className="marker-dot"></div>
                                <div className="marker-label">Vietnam</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hero-content" data-aos="fade-up">
                    <Title level={1} className="hero-title">
                        Ví dụ Quốc tế về Ứng phó Biến đổi Khí hậu
                    </Title>
                    <Paragraph className="hero-description">
                        Từ góc độ triết học Mác-Lênin, chúng ta cần phân tích các ví dụ quốc tế về ứng phó
                        biến đổi khí hậu để hiểu rõ mối quan hệ giữa giai cấp, dân tộc và nhân loại trong vấn đề này.
                    </Paragraph>
                </div>
            </div>

            {/* International Examples Section */}
            <div className="examples-section">
                <Title level={2} className="section-title">Các ví dụ tiêu biểu trên thế giới</Title>
                <Paragraph className="section-intro">
                    Mỗi quốc gia có cách tiếp cận khác nhau trong việc ứng phó biến đổi khí hậu,
                    phản ánh điều kiện kinh tế, chính trị và xã hội của họ.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {internationalExamples.map((example, index) => (
                        <Col xs={24} lg={12} key={index}>
                            <Card className="example-card" hoverable>
                                <div className="example-image">
                                    <img
                                        src={getCountryImage(example.country)}
                                        alt={`${example.country} Climate Action`}
                                    />
                                    <div className="image-overlay">
                                    </div>
                                </div>

                                <div className="example-header">
                                    <div className="country-info">
                                        <Title level={2} className="country-name">{example.country}</Title>
                                        <Title level={3}>{example.title}</Title>
                                    </div>
                                </div>

                                <Paragraph className="example-description">
                                    {example.description}
                                </Paragraph>

                                <Divider />

                                <div className="achievements-section">
                                    <Title level={5}>Thành tựu chính:</Title>
                                    <ul className="achievements-list">
                                        {example.achievements.map((achievement, idx) => (
                                            <li key={idx}>
                                                <Text>{achievement}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="challenges-section">
                                    <Title level={5}>Thách thức:</Title>
                                    <ul className="challenges-list">
                                        {example.challenges.map((challenge, idx) => (
                                            <li key={idx}>
                                                <Text>{challenge}</Text>
                                            </li>
                                        ))}
                                    </ul>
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
                    Các ví dụ quốc tế cho thấy rõ sự bất công trong ứng phó biến đổi khí hậu,
                    phản ánh mâu thuẫn giữa các giai cấp, dân tộc và lợi ích nhân loại.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {marxLeninAnalysis.map((analysis, index) => (
                        <Col xs={24} md={8} key={index}>
                            <Card className="analysis-card" hoverable>
                                {/* <div className="analysis-image">
                                    
                                    <div className="analysis-overlay">
                                        <div className="analysis-icon">
                                            {getAnalysisIcon(analysis.title)}
                                        </div>
                                    </div>
                                </div> */}

                                <Title level={3}>{analysis.title}</Title>
                                <Paragraph>{analysis.description}</Paragraph>
                                <Divider />
                                <div className="examples-list">
                                    <Title level={5}>Ví dụ cụ thể:</Title>
                                    <ul>
                                        {analysis.examples.map((example, idx) => (
                                            <li key={idx}>
                                                <Text>{example}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Lessons Learned Section */}
            <div className="lessons-section">
                <Card className="lessons-card">
                    <Title level={2}>Bài học rút ra</Title>
                    <Row gutter={[24, 24]}>
                        <Col xs={24} md={8}>
                            <div className="lesson-item">
                                <div className="lesson-image">
                                    <img
                                        src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                                        alt="International Cooperation"
                                    />
                                    <div className="lesson-overlay">
                                        <GlobalOutlined />
                                    </div>
                                </div>
                                <Title level={4}>Cần đoàn kết quốc tế</Title>
                                <Paragraph>
                                    Biến đổi khí hậu là vấn đề toàn cầu, đòi hỏi sự hợp tác chặt chẽ
                                    giữa tất cả các quốc gia, không phân biệt chế độ chính trị.
                                </Paragraph>
                            </div>
                        </Col>
                        <Col xs={24} md={8}>
                            <div className="lesson-item">
                                <div className="lesson-image">
                                    <img
                                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                                        alt="Fair Burden Sharing"
                                    />
                                    <div className="lesson-overlay">
                                        <TeamOutlined />
                                    </div>
                                </div>
                                <Title level={4}>Công bằng trong chia sẻ gánh nặng</Title>
                                <Paragraph>
                                    Các nước phát triển phải có trách nhiệm lớn hơn trong việc giảm phát thải
                                    và hỗ trợ các nước đang phát triển.
                                </Paragraph>
                            </div>
                        </Col>
                        <Col xs={24} md={8}>
                            <div className="lesson-item">
                                <div className="lesson-image">
                                    <img
                                        src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                                        alt="Development Model Change"
                                    />
                                    <div className="lesson-overlay">
                                        <RiseOutlined />
                                    </div>
                                </div>
                                <Title level={4}>Chuyển đổi mô hình phát triển</Title>
                                <Paragraph>
                                    Cần thay đổi căn bản mô hình phát triển kinh tế, từ khai thác tài nguyên
                                    sang phát triển bền vững.
                                </Paragraph>
                            </div>
                        </Col>
                    </Row>
                </Card>
            </div>
        </div>
    );
};

export default InternationalExamples;
