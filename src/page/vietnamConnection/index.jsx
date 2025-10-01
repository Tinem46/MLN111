import React, { useEffect } from 'react';
import { Card, Row, Col, Typography, Timeline, Avatar, Statistic, Divider, Progress } from 'antd';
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
    FireOutlined,
    ThunderboltOutlined,
    HeartOutlined,
    RocketOutlined,
    ExperimentOutlined,
    CompassOutlined
} from '@ant-design/icons';
import "aos/dist/aos.css";
import './index.scss';

const { Title, Paragraph, Text } = Typography;

const VietnamConnection = () => {
    useEffect(() => {
        // Initialize AOS
        import('aos').then((AOS) => {
            AOS.default.init({
                duration: 1000,
                once: true,
                offset: 100
            });
        });
    }, []);

    // Function to get context-specific images
    const getContextImage = (title) => {
        const imageMap = {
            "Tác động của biến đổi khí hậu đến Việt Nam": "https://maylochtech.com/wp-content/uploads/2021/12/bien-doi-khi-khau2.jpg",
            "Chính sách ứng phó của Việt Nam": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "Thành tựu và thách thức": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        };
        return imageMap[title] || "https://images.unsplash.com/photo-1506905925346-14bda5d4c4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
    };

    // Function to get application-specific images
    const getApplicationImage = (title) => {
        const imageMap = {
            "Áp dụng lý thuyết giai cấp trong bối cảnh Việt Nam": "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "Vai trò của dân tộc Việt Nam": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "Trách nhiệm với nhân loại": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        };
        return imageMap[title] || "https://images.unsplash.com/photo-1506905925346-14bda5d4c4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80";
    };

    // Function to get solution-specific images
    const getSolutionImage = (title) => {
        const imageMap = {
            "Giải pháp cho nông nghiệp": "https://hoinongnghieptuanhoanvietnam.org.vn/wp-content/uploads/2024/02/img_5731.jpeg",
            "Giải pháp cho năng lượng": "https://dienchaua.vn/wp-content/uploads/2022/04/nang-luong-dien-la-gi.jpg",
            "Giải pháp cho giao thông": "https://tse2.mm.bing.net/th/id/OIP.9GOs8g9fFRcuTwtYbJqb3QHaE6?pid=Api&P=0&h=180",
            "Giải pháp cho đô thị": "https://storage.googleapis.com/digital-platform/hinh_anh_do_thi_hoa_la_gi_qua_trinh_and_nhung_anh_huong_cua_do_thi_hoa_so_1_145172bd1c/hinh_anh_do_thi_hoa_la_gi_qua_trinh_and_nhung_anh_huong_cua_do_thi_hoa_so_1_145172bd1c.jpg"
        };
        return imageMap[title] || "https://images.unsplash.com/photo-1506905925346-14bda5d4c4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80";
    };

    // Function to get application-specific icons
    const getApplicationIcon = (title) => {
        const iconMap = {
            "Áp dụng lý thuyết giai cấp trong bối cảnh Việt Nam": <TeamOutlined />,
            "Vai trò của dân tộc Việt Nam": <GlobalOutlined />,
            "Trách nhiệm với nhân loại": <HeartOutlined />
        };
        return iconMap[title] || <BulbOutlined />;
    };

    // Function to get solution-specific icons
    const getSolutionIcon = (title) => {
        const iconMap = {
            "Giải pháp cho nông nghiệp": <EnvironmentOutlined />,
            "Giải pháp cho năng lượng": <ThunderboltOutlined />,
            "Giải pháp cho giao thông": <RocketOutlined />,
            "Giải pháp cho đô thị": <CrownOutlined />
        };
        return iconMap[title] || <BulbOutlined />;
    };

    const vietnamContext = [
        {
            title: "Tác động của biến đổi khí hậu đến Việt Nam",
            description: "Việt Nam là một trong những quốc gia chịu tác động nặng nề nhất của biến đổi khí hậu, đặc biệt là vùng đồng bằng sông Cửu Long và ven biển.",
            impacts: [
                "Mực nước biển dâng cao 3-4mm/năm",
                "Nhiệt độ tăng 0.5-0.7°C trong 50 năm qua",
                "Tần suất bão lũ tăng 20-30%",
                "Xâm nhập mặn nghiêm trọng ở đồng bằng sông Cửu Long"
            ],
            icon: <EnvironmentOutlined />
        },
        {
            title: "Chính sách ứng phó của Việt Nam",
            description: "Việt Nam đã xây dựng và triển khai nhiều chính sách, chiến lược ứng phó biến đổi khí hậu.",
            policies: [
                "Chiến lược quốc gia về biến đổi khí hậu đến 2050",
                "Kế hoạch thực hiện Thỏa thuận Paris",
                "Chương trình mục tiêu quốc gia về ứng phó biến đổi khí hậu",
                "Luật Bảo vệ môi trường 2020"
            ],
            icon: <CrownOutlined />
        },
        {
            title: "Thành tựu và thách thức",
            description: "Việt Nam đã đạt được một số thành tựu trong ứng phó biến đổi khí hậu, nhưng vẫn còn nhiều thách thức.",
            achievements: [
                "Tăng tỷ lệ năng lượng tái tạo lên 25%",
                "Giảm 15% phát thải khí nhà kính so với kịch bản thông thường",
                "Trồng mới 1 triệu ha rừng",
                "Xây dựng hệ thống cảnh báo sớm"
            ],
            challenges: [
                "Phụ thuộc vào than đá (40% năng lượng)",
                "Tốc độ đô thị hóa nhanh",
                "Thiếu nguồn lực tài chính",
                "Cần chuyển đổi mô hình phát triển"
            ],
            icon: <TrophyOutlined />
        }
    ];

    const marxLeninApplication = [
        {
            title: "Áp dụng lý thuyết giai cấp trong bối cảnh Việt Nam",
            description: "Cần phân tích mối quan hệ giữa các giai cấp trong xã hội Việt Nam trong việc ứng phó biến đổi khí hậu.",
            analysis: [
                "Giai cấp công nhân: Chịu tác động trực tiếp từ ô nhiễm môi trường",
                "Giai cấp nông dân: Bị ảnh hưởng nặng nề bởi biến đổi khí hậu",
                "Giai cấp tư sản: Cần thay đổi mô hình sản xuất",
                "Trí thức: Đóng vai trò quan trọng trong nghiên cứu và tuyên truyền"
            ]
        },
        {
            title: "Vai trò của dân tộc Việt Nam",
            description: "Dân tộc Việt Nam cần đoàn kết và phát huy truyền thống bảo vệ môi trường.",
            analysis: [
                "Truyền thống sống hài hòa với thiên nhiên",
                "Kinh nghiệm ứng phó với thiên tai",
                "Tinh thần đoàn kết dân tộc",
                "Văn hóa tiết kiệm và bảo vệ môi trường"
            ]
        },
        {
            title: "Trách nhiệm với nhân loại",
            description: "Việt Nam cần đóng góp tích cực vào cuộc chiến chống biến đổi khí hậu toàn cầu.",
            analysis: [
                "Thực hiện nghiêm túc cam kết quốc tế",
                "Chia sẻ kinh nghiệm với các nước khác",
                "Hợp tác quốc tế trong nghiên cứu và ứng dụng",
                "Đóng góp vào nỗ lực chung của nhân loại"
            ]
        }
    ];

    const specificSolutions = [
        {
            title: "Giải pháp cho nông nghiệp",
            description: "Chuyển đổi mô hình nông nghiệp thích ứng với biến đổi khí hậu.",
            solutions: [
                "Phát triển nông nghiệp thông minh",
                "Sử dụng giống cây trồng chịu hạn, mặn",
                "Áp dụng kỹ thuật tưới tiêu tiết kiệm",
                "Xây dựng hệ thống cảnh báo sớm"
            ]
        },
        {
            title: "Giải pháp cho năng lượng",
            description: "Chuyển đổi sang năng lượng tái tạo và sạch.",
            solutions: [
                "Phát triển năng lượng mặt trời và gió",
                "Xây dựng nhà máy thủy điện nhỏ",
                "Sử dụng khí sinh học",
                "Cải thiện hiệu quả sử dụng năng lượng"
            ]
        },
        {
            title: "Giải pháp cho giao thông",
            description: "Phát triển hệ thống giao thông bền vững.",
            solutions: [
                "Phát triển giao thông công cộng",
                "Khuyến khích sử dụng xe điện",
                "Xây dựng hệ thống giao thông thông minh",
                "Phát triển giao thông đường thủy"
            ]
        },
        {
            title: "Giải pháp cho đô thị",
            description: "Xây dựng đô thị thông minh và bền vững.",
            solutions: [
                "Quy hoạch đô thị xanh",
                "Xây dựng công trình tiết kiệm năng lượng",
                "Phát triển không gian xanh",
                "Quản lý rác thải hiệu quả"
            ]
        }
    ];

    return (
        <div className="vietnam-connection-page">
            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-background">
                    <div className="hero-image">
                        <img
                            src="https://images.unsplash.com/photo-1574263867128-0b0c0a3b0b0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                            alt="Vietnam Climate Action"
                        />
                        <div className="hero-overlay"></div>
                    </div>
                    <div className="floating-elements">
                        <div className="floating-icon floating-1">
                            <EnvironmentOutlined />
                        </div>
                        <div className="floating-icon floating-2">
                            <TeamOutlined />
                        </div>
                        <div className="floating-icon floating-3">
                            <CrownOutlined />
                        </div>
                        <div className="floating-icon floating-4">
                            <RocketOutlined />
                        </div>
                    </div>
                </div>
                <div className="hero-content" data-aos="fade-up">
                    <Title level={1} className="hero-title">
                        Liên Hệ Việt Nam
                    </Title>
                    <Paragraph className="hero-description">
                        Việt Nam là một quốc gia đang phát triển chịu tác động nặng nề của biến đổi khí hậu.
                        Từ góc độ triết học Mác-Lênin, chúng ta cần phân tích và đưa ra giải pháp phù hợp
                        với điều kiện cụ thể của Việt Nam.
                    </Paragraph>
                </div>
            </div>

            {/* Vietnam Context Section */}
            <div className="vietnam-context-section">
                <Title level={2} className="section-title">Bối cảnh Việt Nam</Title>
                <Paragraph className="section-intro">
                    Việt Nam đang đối mặt với nhiều thách thức từ biến đổi khí hậu, nhưng cũng có những
                    cơ hội để phát triển bền vững.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {vietnamContext.map((context, index) => (
                        <Col xs={24} md={8} key={index} data-aos="fade-up" data-aos-delay={index * 200}>
                            <Card className="context-card" hoverable>
                                <div className="context-image">
                                    <img
                                        src={getContextImage(context.title)}
                                        alt={`${context.title} Context`}
                                    />
                                    <div className="image-overlay">
                                        <div className="overlay-icon">
                                            {context.icon}
                                        </div>
                                    </div>
                                </div>

                                <div className="context-icon">
                                    
                                </div>
                                <Title level={3}>{context.title}</Title>
                                <Paragraph>{context.description}</Paragraph>
                                <Divider />
                                <div className="context-details">
                                    {context.impacts && (
                                        <div className="impacts-section">
                                            <Title level={5}>Tác động chính:</Title>
                                            <ul>
                                                {context.impacts.map((impact, idx) => (
                                                    <li key={idx}>
                                                        <Text>{impact}</Text>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    {context.policies && (
                                        <div className="policies-section">
                                            <Title level={5}>Chính sách chính:</Title>
                                            <ul>
                                                {context.policies.map((policy, idx) => (
                                                    <li key={idx}>
                                                        <Text>{policy}</Text>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    {context.achievements && (
                                        <div className="achievements-section">
                                            <Title level={5}>Thành tựu:</Title>
                                            <ul>
                                                {context.achievements.map((achievement, idx) => (
                                                    <li key={idx}>
                                                        <Text>{achievement}</Text>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    {context.challenges && (
                                        <div className="challenges-section">
                                            <Title level={5}>Thách thức:</Title>
                                            <ul>
                                                {context.challenges.map((challenge, idx) => (
                                                    <li key={idx}>
                                                        <Text>{challenge}</Text>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Marx-Lenin Application Section */}
            <div className="marx-lenin-application-section">
                <Title level={2} className="section-title">Áp dụng Triết học Mác-Lênin trong bối cảnh Việt Nam</Title>
                <Paragraph className="section-intro">
                    Cần vận dụng sáng tạo triết học Mác-Lênin để phân tích và giải quyết vấn đề biến đổi khí hậu
                    trong điều kiện cụ thể của Việt Nam.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {marxLeninApplication.map((application, index) => (
                        <Col xs={24} md={8} key={index} data-aos="fade-up" data-aos-delay={index * 200}>
                            <Card className="application-card" hoverable>
                                {/* <div className="application-image">
                                    <img
                                        src={getApplicationImage(application.title)}
                                        alt={`${application.title} Application`}
                                    />
                                    <div className="image-overlay">
                                        <div className="overlay-icon">
                                            {getApplicationIcon(application.title)}
                                        </div>
                                    </div>
                                </div> */}

                                <Title level={3}>{application.title}</Title>
                                <Paragraph>{application.description}</Paragraph>
                                <Divider />
                                <div className="analysis-list">
                                    <Title level={5}>Phân tích cụ thể:</Title>
                                    <ul>
                                        {application.analysis.map((item, idx) => (
                                            <li key={idx}>
                                                <Text>{item}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Specific Solutions Section */}
            <div className="specific-solutions-section">
                <Title level={2} className="section-title">Giải pháp cụ thể cho Việt Nam</Title>
                <Paragraph className="section-intro">
                    Dựa trên phân tích từ góc độ triết học Mác-Lênin, chúng ta cần có những giải pháp cụ thể
                    phù hợp với điều kiện của Việt Nam.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {specificSolutions.map((solution, index) => (
                        <Col xs={24} md={6} key={index} data-aos="zoom-in" data-aos-delay={index * 100}>
                            <Card className="solution-card" hoverable>
                                <div className="solution-image">
                                    <img
                                        src={getSolutionImage(solution.title)}
                                        alt={`${solution.title} Solution`}
                                    />
                                    <div className="image-overlay">
                                        <div className="overlay-icon">
                                            {getSolutionIcon(solution.title)}
                                        </div>
                                    </div>
                                </div>

                                <Title level={3}>{solution.title}</Title>
                                <Paragraph>{solution.description}</Paragraph>
                                <Divider />
                                <div className="solutions-list">
                                    <Title level={5}>Giải pháp chính:</Title>
                                    <ul>
                                        {solution.solutions.map((item, idx) => (
                                            <li key={idx}>
                                                <Text>{item}</Text>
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
                    <Title level={2}>Hành động vì Việt Nam</Title>
                    <Paragraph>
                        Mỗi người dân Việt Nam đều có thể đóng góp vào việc ứng phó biến đổi khí hậu.
                        Hãy cùng nhau xây dựng một Việt Nam xanh, sạch, đẹp và bền vững.
                    </Paragraph>
                    <div className="cta-actions">
                        <button className="btn-primary">Tham gia ngay</button>
                        <button className="btn-secondary">Tìm hiểu thêm</button>
                    </div>
                </Card>
            </div> */}
        </div>
    );
};

export default VietnamConnection;
